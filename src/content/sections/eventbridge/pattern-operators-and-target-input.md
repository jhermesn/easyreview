---
title: Pattern operators and target input
level: associate
order: 15
facts:
  - id: op-suffix
    text: "The suffix operator matches the end of a string, such as a file name that ends in .png, and prefix matches the start."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-pattern-operators.html
  - id: op-ignore-case
    text: "The equals-ignore-case operator matches a string in any mix of upper and lower case."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-pattern-operators.html
  - id: op-not-ignore-case
    text: "anything-but can contain equals-ignore-case, prefix, suffix or wildcard. With equals-ignore-case, it excludes a value in every casing."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-pattern-operators.html
  - id: input-fixed
    text: "With Input on a target, EventBridge sends that JSON text and nothing from the event."
    source: https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_Target.html#eventbridge-Type-Target-Input
  - id: input-transformer
    text: "With an input transformer, you take values from the event through JSON paths and place them in a template that goes to the target."
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-transform-target-input.html
  - id: pipeline-levels
    text: "CodePipeline sends execution state change events at three levels, pipeline, stage and action, each with its own detail-type."
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/detect-state-changes-cloudwatch-events.html#detect-state-events-types
cards:
  - id: eventbridge-092
    q: "An EventBridge rule must match only object keys that end in `.csv`. Which operator fits?"
    a: "`{\"suffix\": \".csv\"}` on the key field.\n`prefix` looks at the start of the string."
    facts: [op-suffix]
  - id: eventbridge-093
    q: "Events carry the status as `test`, `Test` or `TEST`. How does an EventBridge pattern exclude all three with one condition?"
    a: "`{\"anything-but\": {\"equals-ignore-case\": \"test\"}}`.\nPlain `anything-but` with `test` excludes only the lower-case value."
    trap: true
    facts: [op-not-ignore-case, op-ignore-case]
  - id: eventbridge-095
    q: "A team wants an EventBridge notification only when an approval action in CodePipeline changes state, not for the whole pipeline. What does the pattern select?"
    a: "The detail-type `CodePipeline Action Execution State Change`, then the stage and action in `detail`.\nPipeline-level events do not describe a single action."
    facts: [pipeline-levels]
  - id: eventbridge-096
    q: "An EventBridge target with a fixed `Input` receives no event details. Is this a delivery error?"
    a: "No. `Input` replaces the whole event.\nRemove it to send the original event, or use an input transformer to copy chosen values into a template."
    trap: true
    facts: [input-fixed, input-transformer]
  - id: eventbridge-097
    q: "Which EventBridge pattern operator matches a service name in any casing?"
    a: "`equals-ignore-case`.\nUse it alone to include the name, or inside `anything-but` to exclude it."
    facts: [op-ignore-case]
---

A rule makes two choices: which events it takes and what it sends on. Operators in the event pattern make the first choice, and the input settings of the target make the second.

### How it works

1. Write the pattern with the fields that must match.
2. Use an operator where an exact value is not enough.
3. Choose what the target receives: the whole event, a fixed text or a template with values from the event.

| Need | Setting |
| --- | --- |
| Value ends with a text | `suffix` |
| Value in any casing | `equals-ignore-case` |
| Exclude a value in any casing | `anything-but` with `equals-ignore-case` |
| Same message each time | `Input` |
| Message with values from the event | Input transformer |

### Exam cues

- If the question says file type or ending, think `suffix`, because it reads the end of the string.
- If the question says the target needs a readable message with details, think an input transformer, because `Input` holds only fixed text.
- If the question says react to one stage or action of a pipeline, think the detail-type of that level.

### Remember

- Operators can be nested inside `anything-but`.
- `Input` drops the event. An input transformer reads it.

> **Trap:** `anything-but` alone does not exclude other casings of a value. Combine it with `equals-ignore-case`.
