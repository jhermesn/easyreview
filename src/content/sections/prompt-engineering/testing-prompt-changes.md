---
title: Testing prompt changes
level: foundational
order: 15
facts:
  - id: one-change
    text: In a generative AI experiment the evaluation dataset, model, settings and prompt version are controlled; changing any one of them starts a new experiment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-experimentation-loops.html
  - id: sensitivity
    text: Small prompt changes can strongly affect the quality and consistency of the output.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-experimentation-loops.html
  - id: repeat-runs
    text: LLM responses vary between runs, so several runs are needed to set a meaningful baseline.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-experimentation-loops.html
  - id: representative-set
    text: An evaluation dataset should be diverse and represent how the application is really used.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
  - id: versions
    text: Prompts should be versioned, with each version linked to its evaluation results, so changes can be tracked and rolled back.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-prompt-lifecycle.html
  - id: baseline
    text: When comparing prompts, keep the baseline unchanged and run both variants on the same input, so a difference in output comes from the change.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/omni-prompt-playground.html
  - id: hold-out
    text: A hold-out set of prompts, used only to check the final version, shows whether prompt changes also work on unseen inputs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html
cards:
  - id: prompt-engineering-016
    q: A team rewrites the instructions, adds examples and switches the model at once, and results improve. What can it conclude?
    a: Only that the combination helped. To learn what caused the gain, change one element per test and keep the rest fixed.
    trap: true
    facts: [one-change, baseline]
  - id: prompt-engineering-017
    q: Two versions of a prompt were tested on different customer questions. Is the comparison fair?
    a: No. Run both versions on the same test set and judge them with the same criteria.
    trap: true
    facts: [baseline, representative-set]
  - id: prompt-engineering-018
    q: A new prompt gives one better answer in a quick trial. Is that enough evidence to release it?
    a: No. Responses vary between runs. Test it several times on a set of inputs that represents real use.
    trap: true
    facts: [repeat-runs, representative-set]
  - id: prompt-engineering-019
    q: A prompt was changed to sound friendlier, and it may have lost a required warning. What should the test have checked?
    a: Every required behavior, not only the tone. A small prompt change can affect the rest of the output.
    facts: [sensitivity, representative-set]
  - id: prompt-engineering-020
    q: A new prompt version performs worse in production than the last one. What makes a quick return possible?
    a: Stored prompt versions, each linked to its evaluation results. The team can roll back to a version it knows works.
    facts: [versions]
  - id: prompt-engineering-021
    q: Why keep some test prompts aside while improving a prompt?
    a: They show whether the final version also works on inputs it was not adjusted for.
    facts: [hold-out]
---
A prompt change is an experiment. Without a fair comparison, nobody can say whether the new version is better or why. A baseline is the current version that every change is compared with.

### How it works

1. Build a small test set that represents real use, with common and difficult inputs.
2. Decide the criteria, such as accuracy, format, tone and required statements.
3. Run the current prompt to get the baseline.
4. Change one element, such as the task, the context or the examples.
5. Run the new version on the same test set, several times, and compare every criterion.
6. Store the version with its results, then keep it or go back.

| Keep the same | Change |
|---|---|
| Test inputs | One prompt element per test |
| Model and settings | |
| Scoring criteria | |

### Exam cues

- If the question says several changes were made together, think one change at a time, because the effect cannot be traced to a cause.
- If the question says versions were tested on different inputs, think one fixed test set, because the inputs may explain the difference.
- If the question says a prompt improved in tone, think a check of all required behaviors, because one gain can hide a loss.

### Remember

- Same inputs, same criteria, one change.
- Test on examples that represent real use.
- Keep versions with their results.

> **Trap:** One impressive answer is not proof. Generative AI output varies, so judge a prompt on a whole test set.
