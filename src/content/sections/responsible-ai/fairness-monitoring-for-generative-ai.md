---
title: Fairness checks for generated text
level: professional
order: 90
facts:
  - id: pairs
    text: Inputs that are alike except for a demographic attribute can be tested side by side to reveal inappropriate changes in output.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc03-bp02.html
  - id: representational
    text: Representational fairness checks whether outputs reinforce stereotypes or misrepresent groups, which can cause harm that performance metrics miss.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc03-bp02.html
  - id: builtin
    text: Amazon Bedrock judge-based evaluation has built-in metrics that include Harmfulness, Stereotyping and Refusal.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html
  - id: own-responses
    text: An Amazon Bedrock judge job scores each prompt and response pair with an explanation, and it can score responses you supply from a model outside Amazon Bedrock.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html
  - id: custom-metric
    text: A custom judge metric is a prompt with a task description, optional scoring rubric and input variables, plus a rating scale that AWS strongly recommends, because without one Bedrock may not parse the scores properly; one job takes up to 10 custom metrics.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-custom-metrics-prompt-formats.html
  - id: variables
    text: The input variables of a custom model evaluation metric are the prompt, the model's response and a reference answer.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-custom-metrics-prompt-formats.html
  - id: human-sample
    text: Human review of sampled cases validates the accuracy of automated monitoring.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon01-bp05.html
  - id: publish
    text: You can publish your own metrics to CloudWatch with PutMetricData, using a namespace, a metric name and dimensions.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html
  - id: alarms
    text: CloudWatch alarms can watch a metric for a threshold and send notifications or take actions when it is exceeded.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon01-bp04.html
  - id: baseline
    text: Drift is detected by comparing live monitored metrics with an established baseline, built from training data or a representative validation dataset.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon01-bp02.html
  - id: minimize
    text: Monitoring needs rules on what data may be collected and who may see it, with techniques such as anonymization so that oversight does not expose individuals.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon01-bp03.html
  - id: actions
    text: Monitoring results should lead to changes such as refined guardrails, adjusted model parameters or updated data, followed by a check that the change fixed the issue without new problems.
    source: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon02-bp01.html
  - id: ambiguous-image
    text: "An image prompt that says nothing about the attributes of people is ambiguous, so AWS advises customers of its image model to state the attributes they want."
    source: https://docs.aws.amazon.com/ai/responsible-ai/nova-canvas/overview.html
  - id: image-share
    text: "To test an image model for bias, AWS generated images from prompts that name occupations and measured the gender disparity for each one."
    source: https://docs.aws.amazon.com/ai/responsible-ai/nova-canvas/overview.html
  - id: appearance
    text: "Amazon Rekognition predicts gender from physical appearance only, and the result must not be used to decide a person's gender identity."
    source: https://docs.aws.amazon.com/rekognition/latest/dg/guidance-face-attributes.html
cards:
  - id: responsible-ai-082
    q: An assistant writes free text, so there is no correct label to compare between groups. How can a team test it for unfair treatment?
    a: "Send **pairs of prompts** that differ only in the group, and compare the answers.\nLook at tone, refusals and what is recommended."
    facts: [pairs]
  - id: responsible-ai-083
    q: A model answers all groups with similar accuracy, but its stories give each group a stereotyped role. Which kind of fairness check catches this?
    a: "A **representational fairness** check, for example with a stereotype metric.\nPerformance metrics alone can miss this harm."
    trap: true
    facts: [representational, builtin]
  - id: responsible-ai-084
    q: A team wants a managed Amazon Bedrock score for stereotypes and refusals across a test set, without writing a judge prompt. What fits?
    a: "A judge-based evaluation job with the built-in **Stereotyping** and **Refusal** metrics.\nCompare the results by group."
    facts: [builtin]
  - id: responsible-ai-086
    q: An Amazon Bedrock custom judge metric for unfair treatment gives unstable, unreadable scores. What should its definition include?
    a: "A precise task, a **scoring rubric** and a **rating scale** that matches it.\nWithout a scale, Bedrock may fail to parse the scores."
    facts: [custom-metric]
  - id: responsible-ai-087
    q: A judge model is used for fairness scores. How can a team tell whether the judge itself is reliable?
    a: "Have **people review a sample** of cases and compare with the judge's scores.\nDo not trust the automated score on its own."
    trap: true
    facts: [human-sample]
  - id: responsible-ai-088
    q: A scheduled job computes the refusal rate gap between groups for a Bedrock application. How should the team be told when the gap is too wide?
    a: "Publish the gap as a **CloudWatch custom metric** and set an **alarm** on the agreed threshold.\nDimensions can hold model and prompt version."
    facts: [publish, alarms]
  - id: responsible-ai-089
    q: A fairness gap in a generative AI application grows a little every week, and each week looks close to the one before. What comparison would expose it?
    a: "Compare with the **release baseline**, not with last week.\nSmall steps add up against a fixed reference."
    trap: true
    facts: [baseline]
  - id: responsible-ai-090
    q: A team wants to collect users' ethnicity in production only to monitor a chatbot's fairness. What should it consider first?
    a: "Whether **synthetic pairs** or anonymized data can answer the question.\nMonitoring needs limits on what is collected and who sees it."
    facts: [minimize, pairs]
  - id: responsible-ai-112
    q: "An image generator on AWS shows mostly one group when a prompt names only a job. What can the application do at the prompt, and is that enough?"
    a: "**Ask the user what they want, or state the wanted variety** in the prompt.\nIt is guidance only, so also test the output and improve the data."
    facts: [ambiguous-image, image-share]
  - id: responsible-ai-113
    q: "A team wants to measure whether an image model favors one group without looking at thousands of pictures by hand. Which test fits?"
    a: "Generate many images from **neutral prompts**, label them with an image analysis model and compare each group's **share**.\nUse the labels only as totals, because they describe appearance, not identity."
    facts: [image-share, appearance]
---
A generated answer has no single correct label, so fairness is checked by comparison. Change only the group in the input, then see whether the answer changes in a way it should not.

This builds on measuring fairness across groups: here the output is text, and the run has to repeat after release.

### How it works

1. Write pairs of prompts that differ only in the group.
2. Score the answers with built-in or custom judge metrics, or with simple measures such as length and refusal.
3. Compute the gap between groups and publish it to CloudWatch, with model and prompt version as dimensions.
4. Alarm on a threshold agreed with the risk owner.
5. Rerun on a schedule and after each model or prompt change, against the release baseline.
6. Act on a gap: adjust the prompt or examples, filter retrieval sources, change the model or send cases to people. Then test again.

| Need | Use |
|---|---|
| Common criteria, no prompt writing | Built-in judge metrics |
| Your own definition of unfair treatment | Custom judge metric with rubric and scale |
| Check the judge | Human review of a sample |

A custom metric sees one record at a time through its variables. To compare a pair, compare the two scores, or put both answers in one record that you supply.

### Exam cues

- If the question says no ground truth and unfair treatment, think paired prompts.
- If the question says stereotypes, think representational fairness and the Stereotyping metric.
- If the question says generated pictures, think neutral prompts and the share of each group, because one image shows nothing about the pattern.
- If the question says alert the team about a growing gap, think custom CloudWatch metric and alarm.

### Remember

- Up to 10 custom metrics per judge job.
- Compare with the baseline of the release.
- Image prompt without details: the model fills the gap, so state what you want.
- Collect as little personal data as the check needs.

> **Trap:** Scoring each answer alone can pass both answers of a pair while one is clearly warmer or more helpful. Look at the difference.
