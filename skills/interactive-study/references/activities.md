# Making a hands-on activity

Choose the smallest surface that makes the learner's decision visible. An interactive diagram in the conversation works well for continuous changes. For example, let a learner predict where a line will cross an axis, move its slope, and inspect what stayed fixed. For a short branching exercise, use the bundled offline builder below. For a conversation, simply keep the current state visible in text and change it in response to the learner.

## AP Macroeconomics Unit 3

In Mixed or Hands-on, run `python <skill-dir>/scripts/build_activity.py --ap-macro ap-macro-unit-3.html` in the output directory, using a fresh filename if needed. Link the single HTML file. It contains original practice for topics 3.1–3.9, aligned to the [College Board framework, Unit 3](https://apcentral.collegeboard.org/media/pdf/ap-macroeconomics-course-and-exam-description.pdf#page=62).

For the whole unit, suggest **Find my gaps**. It samples one decision per topic and reuses answers already given. The recap distinguishes a sample from a completed topic. For a named difficulty, direct the learner to its topic or lab instead. Each core task has a paired fresh case that tests the same decision. The written problem is self-checked. Review the learner's submitted reasoning directly if they share it.

Use the graph lab to compare how wage adjustment and a demand increase can both close a recessionary gap but affect prices differently. In the multiplier lab, predict what happens before switching from purchases to taxes or transfers. For partners, have each predict independently, then have one explain the mechanism and the other change one assumption. Each can save a separate progress file.

In Talk it through, start in chat. For a whole-unit request, an opening like “Households across the country feel less secure about their jobs and postpone spending. At the same price level, what changes first on an AD–AS graph?” is enough. Use the answer to separate curve selection, direction and equilibrium effects. Continue through demand, multipliers, short- and long-run supply, equilibrium, shocks, self-adjustment, fiscal policy and automatic stabilizers. Let the learner draw, explain or calculate as appropriate. Use the offline course only if wanted. Its Talk it through mode offers guided prompts and a handoff to live chat.

## Design the path

1. Choose one thing the learner should be able to do afterward. Begin with a realistic attempt that can reveal it. Give enough information to solve it. Keep the answer out of the title, step label and prompt.
2. Use the kind of evidence that matters. For speaking, explaining or performing, start with a **response** before showing choices. Use live chat to evaluate open-ended reasoning, or a self-check when offline. For choices, make distractors represent different decisions.
3. Anticipate the most useful wrong turn. Give different mistakes different cues, a targeted coaching question or a smaller task. Pair the vulnerable decision with a fresh `retest` testing that decision without the cue. Keep the same skill and change one constraint or context.
4. Verify all answers, units, alternative interpretations and branch destinations. Walk through an easy path and an error path. If possible, try them in the rendered activity. Offer the activity with one concrete starting action. Keep a chat route available.

## Offline builder

Create a UTF-8 JSON lesson in a working directory. Run `python <skill-dir>/scripts/build_activity.py lesson.json practice.html` using the installed skill directory and a fresh output filename. The script uses only the Python 3.8+ standard library. Link the resulting HTML file. It opens locally, needs no server and contains the lesson and solutions. Include only the necessary study material. Do not use it as a secure exam.

Use this small lesson as a format example. Replace the content with the learner's actual topic.

```json
{
  "title": "Tracing a loop",
  "start": "predict",
  "steps": {
    "predict": {
      "type": "number",
      "label": "Predict the final value",
      "scene": "score = 2\nfor i in range(3):\n    score += 4",
      "prompt": "What is score after the loop finishes?",
      "answer": 14,
      "target": "counting iterations without losing the starting value",
      "retest": "newScore",
      "hint": "Make one mark for each time the indented line runs.",
      "why": "Start at 2 and add 4 three times. The values are 6, 10 and 14.",
      "misses": [
        {"answer": 12, "feedback": "Three additions do give 12. Check what score held before the first one."},
        {"answer": 10, "feedback": "That is the value after two additions. Check how many times the loop runs.", "next": "count"}
      ],
      "next": "fresh"
    },
    "newScore": {
      "type": "number",
      "label": "A different starting score",
      "scene": "score = 5\nfor i in range(4):\n    score += 2",
      "prompt": "What is the final score?",
      "answer": 13,
      "hint": "Separate the initial assignment from the changes.",
      "why": "Four additions of 2 add 8 to the initial 5. The final value is 13."
    },
    "count": {
      "type": "choice",
      "label": "Look inside the loop",
      "prompt": "In Python, which values does i take in range(3)?",
      "options": ["1, 2, 3", "0, 1", "0, 1, 2"],
      "answer": "0, 1, 2",
      "hint": "Start at zero and stop just before 3.",
      "why": "The loop visits 0, 1 and 2. The three additions take score from 2 to 6 to 10 to 14.",
      "next": "fresh"
    },
    "fresh": {
      "type": "number",
      "label": "Try a different loop",
      "scene": "coins = 19\nfor turn in range(4):\n    coins -= 3",
      "prompt": "How many coins are left?",
      "answer": 7,
      "hint": "Write the starting balance separately from the four turns.",
      "why": "The balance starts at 19, then goes to 16, 13, 10 and 7."
    }
  }
}
```

Each step needs `type`, `label`, `prompt`, `answer`, one useful `hint` and a worked explanation in `why`. The optional `scene` preserves line breaks and indentation. Text is displayed literally. Use plain text instead of Markdown or HTML. Add a `target` that reads naturally after “Practice …” and, when useful, an `example` showing the process for a parallel case. The example can be opened after a hint.

For guided practice, add `"coach": ["Which line sets the starting value?", "score = 2", "score += 4", "The first assignment happens before any repetition."]` or an equivalent four-string array for that step. Use a smaller question, its correct choice, a plausible alternative and an explanation. The page varies the display order. Give the learner a chance to reason about a prerequisite without disclosing the main answer. Without this field the page can still offer a hint and a live-chat handoff.

| Type | Extra fields | Answer |
| --- | --- | --- |
| `choice` | `options` array of distinct strings | Exact option text |
| `number` | Optional `unit` shown next to the input | One finite JSON number. Use small numbers with an exact answer and specify any rounding. |
| `tiles` | `parts` from 2 to 24. Say what the whole represents and which parts to mark. | Integer count of tiles to mark, from 0 to parts. Position is ignored. |
| `order` | `options` in scrambled order, each string unique | Array of the same strings in the one correct order |
| `response` | `criteria` array of distinct observable checks. Optional `alternatives` array of other acceptable responses | A model response shown only when the learner asks or compares their work |

`next` names another step after success or reveal. Omit it to end. For objective tasks, optional `misses` is a list of objects with `answer`, `feedback` and optionally either a targeted `coach` array or `next`. A final entry without `answer` catches any other error. A miss without `next` allows revision in place. A routed miss offers a smaller step. Rejoin the main path on a new question. Keep the graph acyclic.

`retest` names an optional fresh case dedicated to exactly one step. It is offered after support, a revision or a correct answer marked unsure. It can also be opened from My attempts. Give it a unique ID and no outgoing links. It returns automatically. A retry of the same question keeps earlier evidence and is labeled separately.

For example, this is one `response` step. Follow it with another guest or situation. Avoid revealing a phrase the learner needs to produce before they try.

```json
{
  "type": "response",
  "label": "A noisy order",
  "scene": "A guest says ‘Quisiera un…’ and the blender drowns out the drink.",
  "prompt": "Say or type what you would ask the guest in Spanish.",
  "target": "asking politely for a missed detail",
  "answer": "¿Puede repetir, por favor?",
  "alternatives": ["¿Otra vez, por favor?", "Disculpe, ¿qué bebida quería?"],
  "criteria": ["I asked to hear the missing information again.", "I used a polite tone or expression."],
  "hint": "Ask the guest to repeat the part you missed.",
  "why": "The guest knows what you need before you enter the order. Different phrases can do that."
}
```

## Resume in conversation

An offline activity cannot tell you what happened by itself. In **My attempts**, the learner can edit a note before choosing **Copy for chat**. It includes enough instructions to continue in a regular ChatGPT conversation. They can also save a local progress JSON and reload it in the same activity. No automatic upload or storage is required. In chat, accept a pasted note, a progress file, a screenshot or the learner's account. Saved files include individual answers and writing. Use the relevant evidence only. Distinguish an independent attempt, an uncertain guess, a retry, scaffolding and a self-check. If no record is available, a quick new attempt is enough.
