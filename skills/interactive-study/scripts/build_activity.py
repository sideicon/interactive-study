"""Build a portable offline practice activity from a small JSON lesson. Python 3.8+."""
import argparse
import html
import json
import math
from pathlib import Path


def require(ok, message):
    if not ok:
        raise ValueError(message)


def words(value):
    return isinstance(value, str) and bool(value.strip())


def number(value):
    return type(value) in (float, int) and abs(value) <= 2**53 - 1 and math.isfinite(value)


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, f"Duplicate key {key!r}")
        result[key] = value
    return result


def fields(item, required, optional, where):
    require(isinstance(item, dict), f"{where} must be an object")
    missing = required - item.keys()
    extra = item.keys() - required - optional
    require(not missing, f"{where} needs {', '.join(sorted(missing))}")
    require(not extra, f"{where} has unknown fields {', '.join(sorted(extra))}")


def validate(lesson):
    fields(lesson, {"title", "start", "steps"}, set(), "Lesson")
    steps = lesson["steps"]
    require(words(lesson["title"]), "Give the lesson a title")
    require(isinstance(steps, dict) and steps and all(map(words, steps)), "Name each step")
    require(words(lesson["start"]) and lesson["start"] in steps, "Unknown start step")
    graph = {key: set() for key in steps}
    kinds = {"choice": {"options"}, "number": set(), "tiles": {"parts"},
             "order": {"options"}, "response": {"criteria"}}
    reviews = {}
    regular_targets = {lesson["start"]}

    def check_coach(coach, name):
        require(isinstance(coach, list) and len(coach) == 4 and all(map(words, coach))
                and coach[1].strip() != coach[2].strip(),
                f"{name}.coach needs [question, correct option, distractor, explanation]")

    for key, step in steps.items():
        require(isinstance(step, dict), f"{key} must be an object")
        kind = step.get("type")
        require(words(kind) and kind in kinds, f"{key} needs type choice, number, tiles, order or response")
        texts = {"label", "prompt", "hint", "why", "type"}
        optional = {"scene", "target", "next", "coach", "retest", "example"}
        if kind == "number":
            optional.add("unit")
        optional.add("alternatives" if kind == "response" else "misses")
        fields(step, texts | {"answer"} | kinds[kind], optional, key)
        for field in texts | ({"scene", "unit", "target", "example"} & step.keys()):
            require(words(step[field]), f"{key}.{field} needs nonempty text")
        if "coach" in step:
            check_coach(step["coach"], key)
        if kind == "response":
            for prop in ("criteria", "alternatives"):
                if prop in step:
                    items = step[prop]
                    require(isinstance(items, list) and items and all(map(words, items))
                            and len(items) == len(set(items)), f"{key}.{prop} needs distinct strings")
        options = step.get("options")
        if kind in ("choice", "order"):
            require(isinstance(options, list) and len(options) >= 2 and all(map(words, options)),
                    f"{key} needs at least two text options")
            require(len(options) == len({o.strip() for o in options}), f"{key} repeats an option")
        if kind == "tiles":
            require(type(step["parts"]) is int and 2 <= step["parts"] <= 24,
                    f"{key}.parts must be an integer between 2 and 24")

        def valid(value):
            if kind == "response":
                return words(value)
            if kind == "choice":
                return value in options
            if kind == "number":
                return number(value)
            if kind == "tiles":
                return type(value) is int and 0 <= value <= step["parts"]
            return (isinstance(value, list) and all(map(words, value))
                    and sorted(value) == sorted(options))

        require(valid(step["answer"]), f"{key} has an invalid answer")
        misses = step.get("misses", [])
        require(isinstance(misses, list), f"{key}.misses must be an array")
        seen = [step["answer"]]
        for i, miss in enumerate(misses):
            name = f"{key}.misses[{i}]"
            fields(miss, {"feedback"}, {"answer", "next", "coach"}, name)
            require(words(miss["feedback"]), f"{name} needs feedback")
            if "coach" in miss:
                check_coach(miss["coach"], name)
                require("next" not in miss, f"{name} must choose a coach or a next step")
            if "answer" in miss:
                value = miss["answer"]
                require(valid(value) and value not in seen, f"{name} has an invalid or repeated answer")
                seen.append(value)
            else:
                require(i == len(misses) - 1, f"{name} is a catch-all and must be last")
        for target in [step] + misses:
            if "next" in target:
                dest = target["next"]
                require(words(dest) and dest in steps, f"{key} has an unknown next step {dest!r}")
                graph[key].add(dest)
                regular_targets.add(dest)
        if "retest" in step:
            retest = step["retest"]
            require(words(retest) and retest in steps, f"{key} has an unknown retest")
            require(retest not in reviews, f"Give {key} its own retest")
            reviews[retest] = key
            graph[key].add(retest)
    for dest in reviews:
        review = steps[dest]
        require(dest not in regular_targets and "retest" not in review and "next" not in review
                and not any("next" in m for m in review.get("misses", [])),
                f"Reserve {dest} for its retest only. It returns automatically.")

    reached, active = set(), set()

    def visit(key):
        require(key not in active, f"Cycle at {key}. Omit the miss's next field to retry in place.")
        if key in reached:
            return
        active.add(key)
        for dest in graph[key]:
            visit(dest)
        active.remove(key)
        reached.add(key)

    visit(lesson["start"])
    require(len(reached) == len(steps), f"Unreachable steps {', '.join(sorted(steps.keys() - reached))}")


def render(lesson=None):
    root = Path(__file__).resolve().parents[1]
    assets = root / "assets"
    page = (assets / "activity.html").read_text(encoding="utf-8")
    # Keep license and attribution available even when only the offline file is shared.
    credit = "\n\n".join((root / name).read_text(encoding="utf-8").strip("\n")
                         for name in ("NOTICE", "LICENSE"))
    require(page.count("<!--PROJECT_CREDIT-->") == 1, "Missing project credit placeholder")
    page = page.replace("<!--PROJECT_CREDIT-->", html.escape(credit, quote=False))
    if lesson is None:
        # Only the bundled, authored course includes JavaScript for a custom graph.
        require(page.count("/*COURSE*/") == 1, "Missing course placeholder")
        course = (assets / "ap-macro-unit-3.js").read_text(encoding="utf-8")
        page = page.replace("/*COURSE*/", course)
    else:
        validate(lesson)
    marker = "<!--LESSON_DATA-->"
    require(page.count(marker) == 1, "Invalid activity template")
    # Keep lesson text inert, including markup or code samples containing a script end tag.
    data = json.dumps(lesson, ensure_ascii=True, allow_nan=False).replace("<", r"\u003c")
    return page.replace(marker, data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ap-macro", action="store_true", help="Build the included AP Macro Unit 3 course")
    parser.add_argument("lesson", nargs="?", type=Path, help="Lesson JSON file")
    parser.add_argument("output", type=Path, help="New .html file")
    args = parser.parse_args()
    try:
        require(args.output.suffix.lower() == ".html", "Choose an .html output")
        require(args.ap_macro != bool(args.lesson), "Use a lesson file or --ap-macro")
        data = None
        if args.lesson:
            data = json.loads(args.lesson.read_text(encoding="utf-8-sig"), object_pairs_hook=unique_object)
            require(isinstance(data, dict), "Lesson must be a JSON object")
        page = render(data)
        with args.output.open("x", encoding="utf-8", newline="\n") as handle:
            handle.write(page)
    except (OSError, ValueError) as error:
        parser.error(str(error))
    print(f"Built {args.output.resolve()}")


if __name__ == "__main__":
    main()
