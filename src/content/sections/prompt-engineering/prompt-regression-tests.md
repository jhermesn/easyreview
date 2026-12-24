---
title: Regression testing prompts
level: associate
order: 70
facts:
  - id: rt-risk
    text: Both prompt edits and model version changes can cause silent regressions, and small prompt changes can break output format or meaning.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/testing-and-validation.html
  - id: rt-dataset
    text: AWS advises a version-controlled evaluation dataset with common use cases, known edge cases and adversarial inputs, extended with user-reported failures.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-hardening.html
  - id: rt-schema
    text: Schema validation and contract tests check that model output has the structure that downstream consumers expect.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-serverless/testing-and-validation.html
  - id: rt-judge
    text: An LLM judge receives the prompt, the response and a scoring rubric, and returns a score with a rationale.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-hardening.html
  - id: rt-job
    text: A Bedrock model evaluation job with a judge model takes a JSON Lines prompt dataset of up to 1,000 prompts, with an optional reference response.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-prompt-datasets-judge.html
  - id: rt-gate
    text: A CI/CD pipeline should run the new version against the evaluation dataset and fail the build when scores drop below a set threshold.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-hardening.html
  - id: rt-runs
    text: LLM responses vary between runs, so several runs are needed to set a meaningful baseline.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-experimentation-loops.html
  - id: rt-temp
    text: A lower temperature leads to more deterministic responses.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html
  - id: rt-guardrail
    text: You can test a guardrail's working draft or a version with different prompts to check that the configuration meets the use case.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-test.html
  - id: rt-holdout
    text: A hold-out set of prompts, used only to check the final version, shows whether prompt changes also work on unseen inputs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html
  - id: rt-variables
    text: A managed Bedrock prompt defines its variables, and the caller supplies their values in the promptVariables field of the request.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-test.html
cards:
  - id: prompt-engineering-056
    q: The prompt did not change, but an application is moving to a newer model version. Is the prompt test run still needed?
    a: "Yes. A model version change can cause silent regressions.\nRun the same dataset and compare with the current results."
    trap: true
    facts: [rt-risk, rt-dataset]
  - id: prompt-engineering-057
    q: A prompt must return JSON with fixed fields. Which check should run first in its tests?
    a: "**Schema validation** in code.\nIt is exact and cheap. Use a judge for what code cannot measure."
    facts: [rt-schema]
  - id: prompt-engineering-058
    q: A prompt writes free-text replies, and a release pipeline must score tone and helpfulness without people. What can score them?
    a: "An **LLM judge** with a scoring rubric, for example a Bedrock model evaluation job.\nIt returns a score and a reason."
    facts: [rt-judge, rt-job]
  - id: prompt-engineering-059
    q: A new prompt scores above the fixed quality threshold but lower than the current one. Should the pipeline pass it on the threshold alone?
    a: "Not safely. Also compare it with the **current version** on the same dataset.\nA fixed threshold misses a drop that stays above it."
    trap: true
    facts: [rt-gate, rt-runs]
  - id: prompt-engineering-060
    q: A prompt test passes and fails at random with no change to the prompt. What two adjustments help?
    a: "Lower the **temperature** and run each case several times, judging the pass rate.\nModel answers vary between runs."
    facts: [rt-temp, rt-runs]
  - id: prompt-engineering-061
    q: A Bedrock guardrail is made stricter. Its tests show that attacks are blocked. What else must they show?
    a: "That **normal questions still pass**.\nA guardrail that blocks everything also blocks the attacks."
    trap: true
    facts: [rt-guardrail, rt-dataset]
  - id: prompt-engineering-062
    q: A user reports a bad answer that the prompt tests did not catch. What should happen to the input after the fix?
    a: "Add it to the **versioned dataset**.\nLater changes are then tested against that failure."
    facts: [rt-dataset]
  - id: prompt-engineering-063
    q: A team copies its test inputs into the prompt as few-shot examples and the score rises. Why is the score unreliable?
    a: "The test now contains answers the model was shown.\nKeep a hold-out set that the prompt never sees."
    trap: true
    facts: [rt-holdout]
  - id: prompt-engineering-082
    q: "A reply from Amazon Bedrock passes JSON schema validation but contains the text `{{customer}}`. Why did the schema check miss it, and what test is needed?"
    a: "The placeholder is a valid string, so the **structure is correct**.\n- Check that every required variable has a value before the call, and look for leftover braces in the rendered prompt and the answer."
    trap: true
    facts: [rt-schema, rt-variables]
---
A prompt edit can fix one case and break ten others, and nothing fails loudly. A regression test runs the same inputs against every new version and compares the results with the current one.

### How it works

1. Collect inputs with the expected facts or labels: common, edge, empty, very long, other languages and hostile.
2. Run exact checks: every variable filled, no braces left over, valid JSON, required fields, forbidden words, length.
3. Score free text with similarity or a judge model.
4. Run the candidate and the current version on the same set, more than once.
5. Stop the release on a drop.
6. Run again when the model version changes.

| Check | Good for |
|---|---|
| Code assertion | Format, fields, length, banned words |
| Judge model or similarity | Meaning, tone, helpfulness |
| Human review | High stakes and subjective cases |
| Guardrail test | Attacks blocked, normal questions allowed |

The pipeline step can be a Lambda function, a Step Functions workflow or a Bedrock evaluation job that reads the set and returns scores.

### Exam cues

- If the question says catch quality loss before release, think a dataset run as a pipeline gate.
- If the question says output varies between test runs, think tolerance, repeated runs and low temperature.
- If the question says new model version, think rerun the same set.

### Remember

- Compare with the current version, not only with a threshold.
- Bedrock judge jobs: JSON Lines, up to 1,000 prompts.
- Production failures become test cases.

> **Trap:** Comparing the exact wording of free text is a bad test. Check structure with code and meaning with a score.
