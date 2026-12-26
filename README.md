# Interactive Study

**Find the step that trips you up, practice it, then try it again without the hint.** Interactive Study is a Codex skill for learning in conversation or with a hands-on activity. Start with a topic, your notes, or a problem you already tried.

[Download the AP Macro demo](https://github.com/sideicon/interactive-study/raw/refs/heads/main/examples/AP-Macro-Unit-3.html) · [Download the skill](https://github.com/sideicon/interactive-study/raw/refs/heads/main/downloads/interactive-study.zip) · [Install](#install-the-skill) · [Make a lesson](#make-a-lesson) · [Fork and share](#fork-and-share)

[![The AP Macro activity showing the unit map, an aggregate demand graph, and six possible curve shifts](docs/ap-macro.png)](examples/AP-Macro-Unit-3.html)

## Try it in a minute

Save the [AP Macroeconomics Unit 3 activity](examples/AP-Macro-Unit-3.html) using **Download raw file** on GitHub. Open the saved HTML in a browser with JavaScript enabled. It runs offline without Codex, Python, or an account.

1. On **A wave of optimism**, predict which curve moves. Select a shift to preview it before you check your answer.
2. Try **AD left** and check it. Notice how the next question isolates the direction of the shift. Revise your answer, then try the fresh case.
3. Choose **Find my gaps** to sample all nine topics, or explore the graph and multiplier labs.

The demo has 29 core tasks, 29 paired follow-ups, and a written self-check. The nine-question scan is a starting point for review. It can't establish mastery of a whole unit. The practice is original, based on the [College Board course framework](https://apcentral.collegeboard.org/media/pdf/ap-macroeconomics-course-and-exam-description.pdf#page=62), and independent of College Board.

## Install the skill

In Codex, ask the built-in installer to install just the skill folder.

```text
$skill-installer install https://github.com/sideicon/interactive-study/tree/main/skills/interactive-study
```

For manual installation, extract the [skill ZIP](https://github.com/sideicon/interactive-study/raw/refs/heads/main/downloads/interactive-study.zip) and copy the entire `interactive-study` folder into `~/.agents/skills/`. Check that `~/.agents/skills/interactive-study/SKILL.md` exists. Restart Codex if the skill doesn't appear. See the [Codex skills guide](https://developers.openai.com/codex/skills/) for other locations.

Pick a prompt and change the subject to suit you. You can switch modes mid-task.

| Mode | Prompt to try |
| --- | --- |
| **Mixed** (default) | `$interactive-study I keep mixing up tax and spending multipliers. Give me one prediction, then help me work out why.` |
| **Hands-on** | `$interactive-study Build a clickable Python loop exercise using game scores. Let me fix a mistake before you show the answer.` |
| **Talk it through** | `$interactive-study Play a customer ordering in Spanish. Wait for my reply, then help me recover if I miss a detail.` |

In chat, the tutor can respond to your explanation. An offline activity uses prepared feedback and self-checks. In **My attempts**, choose **Copy for chat** and paste the note into a conversation to get live coaching.

## Make a lesson

With Python 3.8 or newer, run these commands from the repository root. The builder uses the standard library and only writes new files.

```sh
python skills/interactive-study/scripts/build_activity.py examples/tracing-a-loop.json practice.html
python skills/interactive-study/scripts/build_activity.py --ap-macro macro.html
```

Open `practice.html` and try a score of 12, then reload and try 10. One answer suggests the starting value was missed. The other suggests the loop stopped early. The lesson gives different help for each.

Copy [the loop lesson](examples/tracing-a-loop.json) and change the prompts, feedback, and follow-up task. The [activity guide](skills/interactive-study/references/activities.md) covers choices, numbers, tiles, ordering, and written responses. The [coaching guide](skills/interactive-study/references/coaching.md) shows how to work through mistakes in conversation.

## Privacy

Offline activities keep attempts in the current tab and send nothing automatically. **My attempts → Save progress** downloads a file you can reopen with **Load progress** in the same activity. Saved progress and chat notes can contain answers and personal writing. Review them before sharing. Opening a source link visits an external site.

The HTML includes the lesson and its solutions. Use fictional data in public examples and keep private notes, progress files, and screenshots with learner details out of contributions.

## Fork and share

You can modify, publish, and sell your version under the [Apache License 2.0](LICENSE). When distributing a fork, include the license, keep applicable notices and the attribution in [NOTICE](NOTICE), and prominently mark files you changed. Section 4 of the license gives the full redistribution terms.

> Based on [Interactive Study](https://github.com/sideicon/interactive-study) by the Interactive Study contributors.

Edit the [skill source](skills/interactive-study) and run `python tools/package_release.py` to rebuild the ZIP and AP Macro demo. If you publish a fork, update the download links and installer example to point to your copy.

Before opening a pull request, run `python -m unittest discover -s tests` and try both a correct answer and a likely mistake in the browser. For a new activity, explain which decision the learner is practicing and how the follow-up checks it independently.
