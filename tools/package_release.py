"""Rebuild the skill ZIP, AP Macro example and standalone ChatGPT starter."""
from html import escape
from io import BytesIO
from pathlib import Path
import re
import sys
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "interactive-study"
sys.path.insert(0, str(SKILL / "scripts"))
from build_activity import render

# Use an explicit list so local lessons, attempts and working files stay private.
FILES = (
    "SKILL.md",
    "agents/openai.yaml",
    "references/activities.md",
    "references/coaching.md",
    "assets/activity.html",
    "assets/ap-macro-unit-3.js",
    "scripts/build_activity.py",
    "LICENSE",
    "NOTICE",
)


def starter():
    """Use the same copyable prompts in the starter and GitHub documentation."""
    def prompt(path):
        doc = (ROOT / path).read_text(encoding="utf-8")
        match = re.search(r"^```text\n(.+?)\n```$", doc, re.M | re.S)
        if not match:
            raise ValueError(f"Missing starter prompt in {path}")
        return match.group(1)

    page = (ROOT / "tools/chatgpt-starter.html").read_text(encoding="utf-8")
    credit = "\n\n".join((ROOT / name).read_text(encoding="utf-8").strip("\n")
                         for name in ("NOTICE", "LICENSE"))
    for marker, value in (
        ("<!--QUICK_START-->", prompt("README.md")),
        ("<!--PROJECT_START-->", prompt("docs/ChatGPT.md")),
        ("<!--PROJECT_CREDIT-->", credit),
        ("<!--OFFLINE_DEMO-->", render()),
    ):
        if page.count(marker) != 1:
            raise ValueError(f"Expected one {marker} in the starter template")
        page = page.replace(marker, escape(value, quote=False))
    return page


def compressed(files):
    data = BytesIO()
    with ZipFile(data, "w") as archive:
        for name, content in files.items():
            entry = ZipInfo(name)
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, content, compress_type=ZIP_DEFLATED)
    return data.getvalue()


def package():
    for name in ("NOTICE", "LICENSE"):
        if (SKILL / name).read_bytes() != (ROOT / name).read_bytes():
            raise ValueError(f"Keep the root and skill copies of {name} in sync.")
    skill = {f"interactive-study/{name}": (SKILL / name).read_bytes() for name in FILES}
    demo = render().encode("utf-8")
    page = starter().encode("utf-8")
    for path, content in (
        ("downloads/interactive-study.zip", compressed(skill)),
        ("examples/AP-Macro-Unit-3.html", demo),
        ("downloads/Start-Here.html", page),
        ("downloads/Start-Here.zip", compressed({"Start-Here.html": page})),
    ):
        target = ROOT / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(content)
        print(f"Built {path}")


if __name__ == "__main__":
    package()
