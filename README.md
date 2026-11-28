# Prep — príprava na písomky a skúšky

Flask platform for practising for written tests (písomky) and exams (skúšky).
Subjects: **PRPR** (procedural programming in C), **ADM** (algebra and discrete mathematics) and **MA1**
(calculus: integrals, sequences, series).

**PRPR**

- lessons (theory from lectures P1–P7) with **quizzes** and **mini drills** (fill in a line of code) embedded in the text,
- practice tasks from the exercise sheets CV1–CV7 plus a **final test** block (from the sample test photo),
- accounts (username + password, no e-mail), progress, last submitted code,
- the server never compiles code itself: it sends the code and hidden test inputs to an external
  compiler API (default **onlinecompiler.io**) and compares stdout with the expected `.out` files.

**ADM** (homework sheets 01–04, 06, 07)

- lessons with formulas (KaTeX), quizzes and mini exercises, practice tasks taken from the homework sheets,
- every block has a separate **A++** section with the advanced tasks (`"level": "A++"`),
- block `pisomka` prepares for the written test and ends with a **timed mock exam** (`"exam_minutes": 100` in
  metadata.json; optional `"exam_points": {"1": 8, ...}` per problem, default 100 split evenly): the clock runs on the server, the statement is hidden until start, answers are graded once
  on submit (automatically at 00:00), then points per problem and `solution.md` are shown,
- answers (numbers, matrices, vectors, solution sets of systems, eigenvectors, …) are checked on the
  server by `prep/mathcheck.py`: a small safe expression parser plus numeric comparison, so equivalent
  forms (`1/2`, `0.5`, `sqrt(2)/2`, any parametrization of a solution set) are accepted.

**MA1** (lectures 10–16, exercise sheets 9–12)

- lessons for indefinite integrals (formulas, substitution, per partes, rational, trigonometric and irrational functions),
  definite integrals and applications, sequences and series, with worked solutions in collapsible blocks,
- a final **Písomka 2** block: the four groups A–D of the second test, training sets per task type and two mock tests,
  and four **timed 45-minute exams** (`z-kontrolna-1…4`, 8 + 6 + 6 points via `"exam_points"`, partial credit for
  intermediate steps),
- the whole subject is translated to Ukrainian (`theory.uk.md`, task files and `strings.uk.json` from `tools/ma/uk.py`),
- integral answers use the `antiderivative` kind: any primitive function is accepted (difference must be constant).

## Languages

The site is available in **Slovak** and **Ukrainian** (switch in the top bar, stored in the `lang` cookie;
the default follows the browser's `Accept-Language`). Slovak is the source language.

- interface: `prep/i18n.py` (a Slovak string is its own key; `_()` in templates, `t()` in Python and JS),
- content: `theory.uk.md`, `description.uk.md` next to the Slovak files and `<subject>/strings.uk.json`
  for titles, prompts and options; anything missing falls back to Slovak,
- code stays as it is: `template.c`, expected program output and names in code are the same in both languages.

After changing Slovak content, update the translations (local tooling, not committed):

```bash
.venv/Scripts/python -X utf8 tools/i18n/units.py extract   # numbered units, math and code masked as @0@
.venv/Scripts/python -X utf8 tools/i18n/units.py apply     # rebuild *.uk.md and strings.uk.json
```

## Run locally

```bash
python -m venv .venv
.venv/Scripts/pip install -r requirements.txt     # Linux/macOS: .venv/bin/pip
copy config.example.json config.local.json         # then put your API key in it
.venv/Scripts/python run.py                        # http://127.0.0.1:5000
.venv/Scripts/python -m pytest -q
```

Only the files the host needs are committed (see `.gitignore`): `prep/`, `content/` (without `solution.c`),
`wsgi.py`, `requirements.txt`. Tests, `tools/`, `run.py`, the course PDFs and reference solutions stay local.

## Configuration

Priority: environment variable `PREP_<NAME>` > `config.local.json` > default. `config.local.json`
holds secrets and is git-ignored.

| Name | Default | Notes |
|---|---|---|
| `SECRET_KEY` | dev value | **required in production**, long random string (signs session cookies) |
| `COMPILER_BACKEND` | `onlinecompiler` | `onlinecompiler`, `judge0`, `piston`, `local` |
| `ONLINECOMPILER_KEY` | – | API key from api.onlinecompiler.io |
| `ONLINECOMPILER_COMPILER` | `gcc-15` | compiler id at onlinecompiler.io |
| `USER_RUNS_PER_MINUTE` | `6` | per-user limit; the free API allows 30 runs/min for the whole site |
| `STOP_ON_FIRST_FAIL` | `true` | stop judging at the first failed test (saves quota) |
| `ALLOW_REGISTRATION` | `true` | set `false` to close sign-ups |
| `DATABASE` | `instance/prep.sqlite` | SQLite file, created automatically |
| `CONTENT_DIR` | `content/` | |

Quota math: every test of a submission is one API run. Free plan = 100 000 runs/month,
30 runs/minute, 2 at once; the runner retries briefly on HTTP 429.

### Compiling locally (no API)

`COMPILER_BACKEND=local` uses the `gcc` on your PATH (`gcc -O2 code.c -o code -lm`, the same flags as
onlinecompiler.io) in a temporary folder. It is **not a sandbox** — only for development.
Note that onlinecompiler.io uses GCC 15 (default standard C23, implicit function declarations are
errors), while an old local gcc may be more permissive.

## Content

```
content/<subject>/subject.json                 {"title", "summary"}
content/<subject>/<block>/block.json           {"title", "summary", "lecture"}
content/<subject>/<block>/theory.md            lesson, may embed drills and quizzes
content/<subject>/<block>/tasks/<task>/        practice task (own page with editor)
content/<subject>/<block>/drills/<drill>/      mini exercise shown inside the lesson
  metadata.json   {"title", "difficulty", "limits": {"time"}, "checker": "lines|exact|tokens", "public_tests": ["01"]}
  description.md  template.c  solution.c (never served)
  tests/01.in, 01.out, ...
  files/<name>             input files every test gets in its working directory (optional)
  tests/01.files/<name>    input files for one test (optional, replaces files/)
```

Lesson syntax in `theory.md`:

```
::: drill d1-scanf          ← embeds drills/d1-scanf

::: quiz
Question text (markdown)
- [ ] wrong
- [x] right
> explanation shown after answering
:::
```

**Never write `.out` files by hand** — write `solution.c` and `.in` files, then:

```bash
.venv/Scripts/python tools/build_outputs.py                                   # create missing .out (local gcc)
.venv/Scripts/python tools/build_outputs.py --check --backend onlinecompiler  # verify on the production compiler
```

The test suite also checks that every reference solution passes, every unchanged drill template
fails, every drill is embedded in its lesson and every quiz has exactly one right answer.

### Math (answer) tasks

```
content/<subject>/subject.json      {"title", "summary", "math": true, "icon": "∑"}
content/<subject>/<block>/tasks/<task>/
  metadata.json   {"title", "difficulty", "type": "answer", "level": "A++" (optional)}
  description.md  statement, $inline$ and $$display$$ TeX
  answers.json    {"parts": [{"id", "prompt", "kind", "answer", "example", ...}]}  (never served)
```

Part kinds: `number`, `matrix`, `vector`, `dims`, `choice`, `multi`, `set`, `multiset`, `system`,
`eigbasis`, `diagonalize`, `elem_product`, `row_equiv`, `power_identity`, `pair_not_diff_squares`, `antiderivative`
(fields are documented in `prep/mathcheck.py`). ADM content is generated from the homework data with sympy
(dev only, not needed on the host):

```bash
.venv/Scripts/pip install sympy
cd tools/adm && ../../.venv/Scripts/python hw02.py      # rewrites content/adm/hw02/tasks and drills
```

MA1 tasks are generated and verified (F' = f numerically, definite integrals by quadrature) by
`tools/ma/build.py` (same sympy requirement). Lessons (`theory.md`) are written by hand. The tests feed every part's `example` back into the checker
(must be accepted) together with a wrong answer (must be rejected).

## PythonAnywhere

1. Upload the project, create a virtualenv, `pip install -r requirements.txt`.
2. Create `config.local.json` next to `wsgi.py` (`SECRET_KEY`, `ONLINECOMPILER_KEY`).
3. Web tab → Manual configuration → WSGI file:
   ```python
   import sys; sys.path.insert(0, "/home/<user>/FX-Get-Ready")
   from wsgi import application
   ```
4. Static files: URL `/static/` → `/home/<user>/FX-Get-Ready/prep/static`.
5. Force HTTPS in the Web tab (login sends passwords).
6. **Free accounts can only reach allow-listed hosts.** Check that `api.onlinecompiler.io` is on the
   PythonAnywhere allowlist (or request it); otherwise every run returns *IE*.
