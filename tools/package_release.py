"""Rebuild the public skill ZIP and offline AP Macro example from their source files."""
from io import BytesIO
from pathlib import Path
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


def package():
    for name in ("NOTICE", "LICENSE"):
        if (SKILL / name).read_bytes() != (ROOT / name).read_bytes():
            raise ValueError(f"Keep the root and skill copies of {name} in sync.")
    data = BytesIO()
    with ZipFile(data, "w") as archive:
        for name in FILES:
            entry = ZipInfo(f"interactive-study/{name}")
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, (SKILL / name).read_bytes(), compress_type=ZIP_DEFLATED)
    demo = render().encode("utf-8")
    for path, content in (
        ("downloads/interactive-study.zip", data.getvalue()),
        ("examples/AP-Macro-Unit-3.html", demo),
    ):
        target = ROOT / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(content)
        print(f"Built {path}")


if __name__ == "__main__":
    package()
