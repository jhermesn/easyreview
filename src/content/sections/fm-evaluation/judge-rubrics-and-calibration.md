---
title: Judge rubrics and calibration
level: associate
order: 50
facts:
  - id: custom-parts
    text: "A custom judge metric in Bedrock is a prompt with an optional role, a task description, an optional rubric and, last of all, input variables such as {{prompt}} and {{prediction}}; {{ground_truth}} can supply a reference answer."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-custom-metrics-prompt-formats.html
  - id: scale
    text: A custom metric can define a rating scale of numbers or strings, not mixed, whose definitions match the rubric; without one Bedrock may be unable to parse the judge output and compute averages.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-custom-metrics-prompt-formats.html
  - id: ten
    text: A Bedrock model-as-a-judge job can have up to 10 custom metrics.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-custom-metrics-prompt-formats.html
  - id: categories
    text: AWS recommends clear rubrics for a judge, with required explanations and defined categories such as yes or no, or correct, partly correct and incorrect.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
  - id: position
    text: In pairwise judging, evaluating each pair twice with the order of the two answers swapped controls for position bias.
    source: https://aws.amazon.com/blogs/machine-learning/benchmarking-amazon-nova-a-comprehensive-analysis-through-mt-bench-and-arena-hard-auto/
  - id: style
    text: Style features such as response length and markdown formatting can be controlled separately, so they are not scored as content quality.
    source: https://aws.amazon.com/blogs/machine-learning/benchmarking-amazon-nova-a-comprehensive-analysis-through-mt-bench-and-arena-hard-auto/
  - id: pairwise
    text: A judge can score a single output, with or without a reference, or compare two outputs pairwise.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
  - id: agreement
    text: Cohen's kappa measures how far two raters agree beyond chance, so judge scores can be compared with human ratings.
    source: https://aws.amazon.com/blogs/machine-learning/ai-judging-ai-scaling-unstructured-text-analysis-with-amazon-nova/
  - id: revalidate
    text: Judge prompts should be versioned like other software, and the judge checked again from time to time against examples rated by human experts.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
  - id: vote
    text: Majority votes over repeated evaluations, or combining several judge models, reduce judge bias and unreliability.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
  - id: instructions
    text: Good instructions, with a description of each rating method, improve the accuracy of human evaluation workers.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/human-worker-evaluations.html
  - id: judge-cost
    text: Judge models are billed for their calls, and monitoring charges grow with the number of evaluators.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/genai-model-monitoring-enable.html
cards:
  - id: fm-evaluation-031
    q: A custom metric in an Amazon Bedrock judge job gives text verdicts that the console cannot chart or average. What is likely missing?
    a: "A **rating scale** defined for the metric.\nWithout it, Bedrock may not parse the judge output."
    facts: [scale]
  - id: fm-evaluation-032
    q: A custom Amazon Bedrock judge prompt adds more instructions after the input variables, and the scores look wrong. What should change?
    a: "Move the **input variables to the end**.\nInstructions placed after them can lead to incorrect evaluation."
    facts: [custom-parts]
  - id: fm-evaluation-033
    q: A judge compares answers A and B and picks the first one unusually often. What should the evaluation do?
    a: "Judge each pair **twice with the order swapped**.\nThis controls for position bias."
    facts: [position]
  - id: fm-evaluation-034
    q: A judge gives higher quality scores to long, heavily formatted answers that add nothing. What should the team suspect?
    a: "**Style** is being scored as quality.\nControl length and formatting separately from content."
    trap: true
    facts: [style]
  - id: fm-evaluation-035
    q: A new LLM judge agrees with human raters on 90% of a sample where almost all answers pass. Is that enough?
    a: "Not yet. Raw agreement includes chance.\nA measure such as **Cohen's kappa** corrects for it."
    trap: true
    facts: [agreement]
  - id: fm-evaluation-036
    q: An LLM judge gives different verdicts on repeated runs of the same answers. Which changes reduce this?
    a: "A clearer rubric with defined categories, and a **majority vote** over several runs or judges."
    facts: [categories, vote]
  - id: fm-evaluation-037
    q: Judge scores dropped this month after someone edited the judge prompt, although the application did not change. What practice was missing?
    a: "**Versioning the judge prompt** and checking it against human-rated examples.\nScores from different rubrics are not comparable."
    facts: [revalidate]
  - id: fm-evaluation-038
    q: Human reviewers in an evaluation rate the same answers very differently. What should be improved first?
    a: "The **instructions**: describe each rating method and what counts as good.\nClear guidance improves worker accuracy."
    facts: [instructions]
---
A judge model is only as good as its instructions. A rubric says what one score means, and calibration shows whether the judge applies it as people would.

### How it works

1. Write one metric per quality, with a short rubric and a matching rating scale.
2. Ask people to rate a sample with the same rubric.
3. Run the judge on that sample and measure agreement, not only the average.
4. Read the disagreements, correct the rubric and repeat.
5. Store the judge model and prompt version with every result.

| Scorer | Use for | Limit |
|---|---|---|
| Exact rules | Every answer: format, required text | Cannot judge meaning |
| Judge model | Many open-ended answers | Has its own biases and cost |
| People | A sample, disputes, high-risk cases | Slow and expensive |

Pairwise judging asks which of two answers is better. Single scoring asks how good one answer is.

In production, judge a sample instead of every call when cost matters.

### Exam cues

- If the question says a company rule or brand style must be scored, think a custom judge metric, because built-in metrics do not know it.
- If the question says the judge favors the first answer, think swapping the order.
- If the question says can the judge be trusted, think agreement with human ratings.

### Remember

- Input variables go last in a custom prompt.
- Up to 10 custom metrics per job.
- Calibrate, then recheck.

> **Trap:** High percentage agreement can be mostly luck when nearly every item gets the same rating.
