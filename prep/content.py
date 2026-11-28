"""File-based content store.

Layout:
    content/<subject>/subject.json
    content/<subject>/<block>/block.json
    content/<subject>/<block>/theory.md            (lesson; may embed drills and quizzes)
    content/<subject>/<block>/tasks/<task>/        practice task (own page with IDE)
    content/<subject>/<block>/drills/<drill>/      mini exercise embedded in the lesson

A code task or drill folder holds:
    metadata.json  description.md  template.c  solution.c (never served)
    tests/<name>.in + <name>.out
    files/<file>                 input files every test gets in its working dir (optional)
    tests/<name>.files/<file>    input files for one test, replacing files/ (optional)

An answer task (math: "type": "answer" in metadata.json) holds instead:
    metadata.json  description.md  answers.json (parts + key, never served; see mathcheck.py)
"level": "A++" in metadata.json puts a task into the block's advanced section.
"exam_minutes": N in metadata.json makes an answer task a timed exam: its statement is shown only after
the student starts, answers are graded once on submit, solution.md is shown only afterwards.
"exam_points": {"1": 8, "2": 6} gives each problem its own points (default: 100 split evenly).
"math": true in subject.json renders $...$ and $$...$$ with KaTeX.

Slovak is the source language. A translation lives next to it: theory.uk.md, description.uk.md and
<subject>/strings.uk.json (titles, summaries, prompts and options: {"Slovak text": "translation"}).
Anything without a translation falls back to Slovak.

Directories are ordered by name, so prefix them (cv01, cv02, 01_hello, ...).
Only folders found by scanning are reachable, so URL slugs never touch the
filesystem directly.

Lesson syntax inside theory.md:
    ::: drill <slug>            embeds drills/<slug>
    ::: quiz                    multiple-choice question, checked in the browser
    Question text (markdown)
    - [ ] wrong option
    - [x] correct option
    > explanation shown after answering
    :::
"""
import json
import re
from dataclasses import dataclass, field
from pathlib import Path

from .mathcheck import public_part

SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9_-]*$")


@dataclass
class TestCase:
    name: str
    input: str
    expected: str
    files: dict = field(default_factory=dict)


@dataclass
class Task:
    slug: str
    path: Path
    title: str
    kind: str = "task"  # task | drill
    difficulty: str = "easy"
    time_limit: float = 2.0  # seconds per test
    memory_limit: int = 65536  # KB
    checker: str = "lines"  # lines | exact | tokens
    public_tests: list = field(default_factory=list)  # test names whose details are shown
    type: str = "code"  # code | answer
    level: str = ""  # "" | "A++"
    exam_minutes: int = 0  # > 0: timed exam
    exam_points: dict = field(default_factory=dict)  # problem number -> points
    lang: str = "sk"
    strings: dict = field(default_factory=dict)

    @property
    def parts(self):
        """Answer tasks: parts with their keys (server side only)."""
        return _meta(self.path / "answers.json").get("parts", [])

    @property
    def public_parts(self):
        """What the page shows: no keys, texts in the current language."""
        out = []
        for part in self.parts:
            shown = public_part(part)
            for name in ("prompt", "hint"):
                if name in shown:
                    shown[name] = self.strings.get(shown[name], shown[name])
            if "options" in shown:
                shown["options"] = [self.strings.get(o, o) for o in shown["options"]]
            out.append(shown)
        return out

    @property
    def description_md(self):
        return _localized(self.path / "description.md", self.lang)

    @property
    def solution_md(self):
        return _localized(self.path / "solution.md", self.lang)

    @property
    def template(self):
        return _read(self.path / "template.c")

    def load_tests(self):
        tests_dir = self.path / "tests"
        shared = _read_files(self.path / "files")
        cases = []
        for inp in sorted(tests_dir.glob("*.in")):
            out = inp.with_suffix(".out")
            if out.exists():
                own = tests_dir / f"{inp.stem}.files"
                files = _read_files(own) if own.is_dir() else shared
                cases.append(TestCase(inp.stem, _read(inp), _read(out), files))
        return cases


@dataclass
class Block:
    slug: str
    path: Path
    title: str
    summary: str = ""
    lecture: str = ""
    tasks: list = field(default_factory=list)
    drills: list = field(default_factory=list)
    lang: str = "sk"

    @property
    def theory_md(self):
        return _localized(self.path / "theory.md", self.lang)

    @property
    def basic_tasks(self):
        return [t for t in self.tasks if t.level != "A++" and not t.exam_minutes]

    @property
    def advanced_tasks(self):
        return [t for t in self.tasks if t.level == "A++" and not t.exam_minutes]

    @property
    def exams(self):
        return [t for t in self.tasks if t.exam_minutes]

    def task(self, slug):
        return next((t for t in self.tasks + self.drills if t.slug == slug), None)


@dataclass
class Subject:
    slug: str
    path: Path
    title: str
    summary: str = ""
    blocks: list = field(default_factory=list)
    math: bool = False
    icon: str = "C"

    def block(self, slug):
        return next((b for b in self.blocks if b.slug == slug), None)


def _read(path):
    try:
        return path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return ""


def _localized(path, lang):
    if lang != "sk":
        text = _read(path.with_suffix(f".{lang}.md"))
        if text:
            return text
    return _read(path)


def _read_files(directory):
    if not directory.is_dir():
        return {}
    return {p.name: _read(p) for p in sorted(directory.iterdir()) if p.is_file()}


def _meta(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return {}


def _subdirs(path):
    if not path.is_dir():
        return []
    return [p for p in sorted(path.iterdir()) if p.is_dir() and SLUG_RE.match(p.name)]


def load_task(path, kind="task", lang="sk", strings=None):
    meta = _meta(path / "metadata.json")
    limits = meta.get("limits", {})
    strings = strings or {}
    title = meta.get("title", path.name)
    return Task(
        slug=path.name,
        path=path,
        title=strings.get(title, title),
        kind=kind,
        difficulty=meta.get("difficulty", "easy"),
        time_limit=float(limits.get("time", 2.0)),
        memory_limit=int(limits.get("memory_kb", 65536)),
        checker=meta.get("checker", "lines"),
        public_tests=list(meta.get("public_tests", [])),
        type=meta.get("type", "code"),
        level=meta.get("level", ""),
        exam_minutes=int(meta.get("exam_minutes", 0)),
        exam_points={str(k): float(v) for k, v in meta.get("exam_points", {}).items()},
        lang=lang,
        strings=strings,
    )


def load_subjects(content_dir, lang="sk"):
    subjects = []
    for s_dir in _subdirs(Path(content_dir)):
        s_meta = _meta(s_dir / "subject.json")
        strings = _meta(s_dir / f"strings.{lang}.json") if lang != "sk" else {}

        def tr(text):
            return strings.get(text, text)

        subject = Subject(s_dir.name, s_dir, tr(s_meta.get("title", s_dir.name)), tr(s_meta.get("summary", "")),
                          math=bool(s_meta.get("math", False)), icon=s_meta.get("icon", "C"))
        for b_dir in _subdirs(s_dir):
            b_meta = _meta(b_dir / "block.json")
            block = Block(b_dir.name, b_dir, tr(b_meta.get("title", b_dir.name)), tr(b_meta.get("summary", "")),
                          tr(b_meta.get("lecture", "")), lang=lang)
            block.tasks = [load_task(t, "task", lang, strings) for t in _subdirs(b_dir / "tasks")]
            block.drills = [load_task(t, "drill", lang, strings) for t in _subdirs(b_dir / "drills")]
            subject.blocks.append(block)
        subjects.append(subject)
    return subjects


def find(content_dir, subject_slug, block_slug=None, task_slug=None, lang="sk"):
    """Return (subject, block, task); missing parts are None. task may be a drill."""
    subject = next((s for s in load_subjects(content_dir, lang) if s.slug == subject_slug), None)
    block = subject.block(block_slug) if subject and block_slug else None
    task = block.task(task_slug) if block and task_slug else None
    return subject, block, task


# --- lesson parsing ---------------------------------------------------------

_DRILL_RE = re.compile(r"^:::\s*drill\s+([a-z0-9][a-z0-9_-]*)\s*$")
_OPTION_RE = re.compile(r"^-\s*\[( |x|X)\]\s+(.*)$")


def parse_lesson(text):
    """Split theory.md into segments: ("md", text), ("drill", slug), ("quiz", dict)."""
    segments, buf = [], []
    lines = text.splitlines()
    i = 0

    def flush():
        if any(line.strip() for line in buf):
            segments.append(("md", "\n".join(buf)))
        buf.clear()

    while i < len(lines):
        line = lines[i]
        drill = _DRILL_RE.match(line.strip())
        if drill:
            flush()
            segments.append(("drill", drill.group(1)))
        elif line.strip() == "::: quiz":
            flush()
            quiz = {"question": [], "options": [], "explanation": []}
            i += 1
            while i < len(lines) and lines[i].strip() != ":::":
                body = lines[i].strip()
                opt = _OPTION_RE.match(body)
                if opt:
                    quiz["options"].append((opt.group(2), opt.group(1).lower() == "x"))
                elif body.startswith(">"):
                    quiz["explanation"].append(body[1:].strip())
                else:
                    quiz["question"].append(lines[i])
                i += 1
            segments.append(("quiz", {
                "question": "\n".join(quiz["question"]).strip(),
                "options": quiz["options"],
                "explanation": " ".join(quiz["explanation"]),
            }))
        else:
            buf.append(line)
        i += 1
    flush()
    return segments
