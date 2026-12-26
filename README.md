# Interactive Study

Practice one step at a time. When an answer goes wrong, the tutor tries a smaller question to find out why, then gives you a fresh problem to try on your own.

## Start in ChatGPT

**Copy the message below** with the copy button in the corner. Paste it into a [new ChatGPT chat](https://chatgpt.com/) and send. This works on the free plan and in the mobile app. No installation or file upload is needed.

```text
Be my interactive tutor. Ask what I want to practice if I
haven't said yet. Then give me one small, real task and wait.
Use examples I care about. Start with a mix of practice and
short coaching. Let me switch to hands-on or talk it through.

If I get stuck, ask a smaller question to find the exact step
I'm missing. Give one hint at a time and let me try again.
If I guess correctly, check my thinking. After helping, give
me a new problem on the same skill without hints. At the end,
tell me what I did on my own and what to practice next.
```

When ChatGPT asks, try *“AP Macro Unit 3. I have ten minutes and I keep mixing up which curve shifts.”* A photo of your work or a rough attempt can help too. Share only what you want in the chat.

- **[Download the starter page (ZIP)](https://github.com/sideicon/interactive-study/raw/refs/heads/main/downloads/Start-Here.zip)** · Extract `Start-Here.html` and open it in a browser. Choose a topic, mode, examples, and time limit. It also includes the AP Macro activity. On phones that only preview HTML files, use the prompt above.
- **[Save a tutor for later](docs/ChatGPT.md)** · Put the instructions in your own ChatGPT Project once. Start new chats with just a topic.
- **[Use Codex](#install-the-codex-skill)** · Install the full skill to generate your own clickable activities.

The message above guides a conversation. For an interactive graph, feedback buttons, and practice labs, try the standalone activity below.

## Try a hands-on example

[![The AP Macro activity showing the unit map, an aggregate demand graph, and six possible curve shifts](docs/ap-macro.png)](https://github.com/sideicon/interactive-study/raw/refs/heads/main/downloads/Start-Here.zip)

In the [starter page](https://github.com/sideicon/interactive-study/raw/refs/heads/main/downloads/Start-Here.zip), choose **Open the activity** beside **AP Macro Unit 3**. You can also open the [standalone activity file](examples/AP-Macro-Unit-3.html) on GitHub and select **Download raw file**. Open it in a browser with JavaScript enabled. It runs offline without an account.

1. On **A wave of optimism**, predict which curve moves. Select a shift to preview it before you check your answer.
2. Try **AD left** and check it. Notice how the next question isolates the direction of the shift. Revise your answer, then try the fresh case.
3. Choose **Find my gaps** to sample all nine topics, or explore the graph and multiplier labs.

To continue in regular ChatGPT, open **My attempts**. Review or edit the note, select **Copy for chat**, then paste it into a [new chat](https://chatgpt.com/). It includes the tutoring instructions, your work, and the next step to check.

The demo has 29 core tasks, 29 paired follow-ups, and a written self-check. The nine-question scan is a starting point for review. It can't establish mastery of a whole unit. The practice is original, based on the [College Board course framework](https://apcentral.collegeboard.org/media/pdf/ap-macroeconomics-course-and-exam-description.pdf#page=62), and independent of College Board.

## Install the Codex skill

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

## Make a lesson

With Python 3.8 or newer, run these commands from the repository root. The builder uses the standard library and only writes new files.

```sh
python skills/interactive-study/scripts/build_activity.py examples/tracing-a-loop.json practice.html
python skills/interactive-study/scripts/build_activity.py --ap-macro macro.html
```

Open `practice.html` and try a score of 12, then reload and try 10. One answer suggests the starting value was missed. The other suggests the loop stopped early. The lesson gives different help for each.

Copy [the loop lesson](examples/tracing-a-loop.json) and change the prompts, feedback, and follow-up task. The [activity guide](skills/interactive-study/references/activities.md) covers choices, numbers, tiles, ordering, and written responses. The [coaching guide](skills/interactive-study/references/coaching.md) shows how to work through mistakes in conversation.

## Privacy

The starter builds your prompt locally. **Copy & open ChatGPT** copies the message and opens ChatGPT with no topic or answers in the URL. Paste and send when you are ready.

Offline activities keep attempts in the current tab and send nothing automatically. **My attempts → Save progress** downloads a file you can reopen with **Load progress** in the same activity. Saved progress and chat notes can contain answers and personal writing. Review them before sharing. Opening a source link visits an external site.

The HTML includes the lesson and its solutions. Use fictional data in public examples and keep private notes, progress files, and screenshots with learner details out of contributions.

## Fork and share

You can modify, publish, and sell your version under the [Apache License 2.0](LICENSE). When distributing a fork, include the license, keep applicable notices and the attribution in [NOTICE](NOTICE), and prominently mark files you changed. Section 4 of the license gives the full redistribution terms.

> Based on [Interactive Study](https://github.com/sideicon/interactive-study) by the Interactive Study contributors.

Edit the [skill source](skills/interactive-study) or [starter template](tools/chatgpt-starter.html). Run `python tools/package_release.py` to rebuild the ZIP, AP Macro demo, and starter page. The page uses the first text block in this README and in [the ChatGPT guide](docs/ChatGPT.md). If you publish a fork, update the download links and installer example to point to your copy.

Before opening a pull request, run `python -m unittest discover -s tests` and try both a correct answer and a likely mistake in the browser. For a new activity, explain which decision the learner is practicing and how the follow-up checks it independently.
