"""Run from the repository root with python -m unittest discover -s tests."""
import html
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "interactive-study"
EXAMPLES = ROOT / "examples"
LOOP = EXAMPLES / "tracing-a-loop.json"
BUILDER = SKILL / "scripts" / "build_activity.py"

sys.path.insert(0, str(BUILDER.parent))
from build_activity import render, unique_object, validate
sys.path.insert(0, str(ROOT / "tools"))
from package_release import starter


class BuilderTests(unittest.TestCase):
    def setUp(self):
        self.lesson = json.loads(LOOP.read_text(encoding="utf-8"), object_pairs_hook=unique_object)

    def test_full_demo_matches_source(self):
        page = render()
        self.assertEqual(page, (EXAMPLES / "AP-Macro-Unit-3.html").read_text(encoding="utf-8"))
        self.assertNotIn("/*COURSE*/", page)
        self.assertIn("Find my gaps", page)

    def test_distribution_credit_is_included_offline(self):
        for name in ("LICENSE", "NOTICE"):
            data = (ROOT / name).read_bytes()
            self.assertEqual(data, (SKILL / name).read_bytes())
            for page in (render(), render(self.lesson), starter()):
                self.assertIn(data.decode().strip(), html.unescape(page))

    def test_chatgpt_starter_includes_the_published_prompts(self):
        page = (ROOT / "downloads/Start-Here.html").read_text(encoding="utf-8")
        self.assertEqual(starter(), page)
        for path in ("README.md", "docs/ChatGPT.md"):
            block = (ROOT / path).read_text(encoding="utf-8").split("```text\n", 1)[1].split("\n```", 1)[0]
            self.assertIn(block, html.unescape(page))
            self.assertNotIn("$interactive-study", block)

    def test_starter_download_contains_only_the_complete_offline_page(self):
        with zipfile.ZipFile(ROOT / "downloads/Start-Here.zip") as archive:
            self.assertEqual(archive.namelist(), ["Start-Here.html"])
            page = archive.read("Start-Here.html").decode("utf-8")
            self.assertEqual(page, starter())
            self.assertIn(html.escape(render(), quote=False), page)

    def test_chatgpt_chat_notes_do_not_need_a_skill_or_send_data_in_links(self):
        for page in (render(), render(self.lesson), starter()):
            self.assertNotIn("$interactive-study", page)
            self.assertIn("https://chatgpt.com/", page)
            self.assertNotIn("https://chatgpt.com/?", page)
            self.assertNotIn("navigator.clipboard.read", page)

    def test_skill_download_matches_source(self):
        with zipfile.ZipFile(ROOT / "downloads" / "interactive-study.zip") as archive:
            expected = {"interactive-study/" + name for name in (
                "SKILL.md", "agents/openai.yaml", "references/activities.md",
                "references/coaching.md", "assets/activity.html", "assets/ap-macro-unit-3.js",
                "scripts/build_activity.py", "LICENSE", "NOTICE",
            )}
            self.assertCountEqual(archive.namelist(), expected)
            for name in expected:
                self.assertEqual(archive.read(name), (SKILL.parent / name).read_bytes())

    def test_lesson_text_stays_text(self):
        self.lesson["title"] = "2 < 5 and </script> in a coding lesson"
        page = render(self.lesson)
        self.assertNotIn(self.lesson["title"], page)
        match = re.search(r'<script id="lesson" type="application/json">(.*?)</script>', page, re.S)
        self.assertEqual(json.loads(match.group(1)), self.lesson)

    def test_malformed_routes(self):
        for step, field, value in (
            ("predict", "next", "missing"),
            ("count", "next", "predict"),
            ("predict", "next", "newScore"),
            ("fresh", "retest", "newScore"),
            ("newScore", "next", "fresh"),
            ("count", "options", ["same", "same"]),
            ("predict", "answer", True),
        ):
            with self.subTest(step=step, field=field, value=value):
                lesson = json.loads(LOOP.read_text(encoding="utf-8"))
                lesson["steps"][step][field] = value
                with self.assertRaises(ValueError):
                    validate(lesson)

    def test_duplicate_keys(self):
        with self.assertRaises(ValueError):
            json.loads('{"answer": 1, "answer": 2}', object_pairs_hook=unique_object)

    def test_cli_preserves_existing_files(self):
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / "lesson.html"
            command = [sys.executable, str(BUILDER), str(LOOP), str(output)]
            subprocess.run(command, capture_output=True, check=True)
            self.assertEqual(output.read_bytes(), render(self.lesson).encode())
            output.write_text("Keep this", encoding="utf-8")
            result = subprocess.run(command, capture_output=True)
            self.assertNotEqual(0, result.returncode)
            self.assertEqual("Keep this", output.read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
