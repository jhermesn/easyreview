---
title: Setting up Bedrock evaluation jobs
level: associate
order: 30
facts:
  - id: task-types
    text: A programmatic model evaluation job has one task type (general text generation, summarization, question and answer, or classification); accuracy and robustness apply to all four, and toxicity to all except classification.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks.html
  - id: toxicity-score
    text: Programmatic jobs compute toxicity with the detoxify algorithm, where a low value means little toxic content.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-report-programmatic.html
  - id: judge-pair
    text: A judge-based evaluation job uses two models, a generator that answers the prompts and an evaluator that scores each answer and explains the score.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/evaluation-judge.html
  - id: judge-metrics
    text: Built-in judge metrics include correctness, completeness, faithfulness, helpfulness, relevance, coherence, following instructions, harmfulness, stereotyping and refusal, and you can define custom metrics.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html
  - id: dataset
    text: A custom prompt dataset is a JSON Lines file in Amazon S3 with up to 1,000 prompts per job; each line has a prompt and optionally a reference response and a category, and scores are reported per category.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-prompt-datasets-judge.html
  - id: byo
    text: If the dataset already holds your own model responses, Bedrock skips the model invocation and evaluates them; a judge job accepts one response per prompt and one model identifier per job.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-prompt-datasets-judge.html
  - id: work-team
    text: A human evaluation job can use your own employees or experts as a work team, or a team managed by AWS that hires evaluators and runs the workflow.
    source: https://aws.amazon.com/bedrock/evaluations/
  - id: rating-methods
    text: Human rating methods are comparison Likert scale, choice buttons and ordinal rank to compare two responses, and thumbs up or down and individual Likert scale to rate a response.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-report-human-customer.html
  - id: cors
    text: A human evaluation job created in the console needs a CORS configuration on the S3 output bucket, so the worker portal can show prompts and responses; automated jobs do not.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-security-cors.html
  - id: role
    text: A judge job needs a service role that Amazon Bedrock can assume, with permission to invoke the models, read the prompt dataset, write the results to S3 and use a customer managed KMS key where one protects a model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/judge-service-roles.html
  - id: clarify-closed
    text: Amazon SageMaker Clarify, which includes its foundation model evaluations, stopped accepting new customers on July 30, 2026; existing customers can continue to use it.
    source: https://aws.amazon.com/about-aws/whats-new/2026/06/aws-service-availability/
  - id: fmeval
    text: The open source fmeval library, the engine behind Clarify foundation model evaluation, can be used on its own in your code, without Clarify processing jobs.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html
  - id: human-metrics
    text: In a human evaluation job the metric names are the ones you define, while the Builtin names belong to programmatic and judge jobs.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_EvaluationDatasetMetricConfig.html
  - id: trust
    text: The trust policy of an evaluation service role lets bedrock.amazonaws.com call sts:AssumeRole, with conditions on aws:SourceAccount and aws:SourceArn, separately from the permissions that the role grants.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/automatic-service-roles.html
  - id: accuracy-metric
    text: For general text generation, the accuracy metric of a programmatic job is the real world knowledge (RWK) score.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks-general-text.html
  - id: accuracy-summary
    text: For text summarization, the accuracy metric of a programmatic job is BERTScore.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-tasks-text-summary.html
cards:
  - id: fm-evaluation-014
    q: A team wants an Amazon Bedrock programmatic evaluation of a text classification model to report toxicity. Can the job do that?
    a: "No. For classification the job offers accuracy and robustness.\nToxicity is offered for generation, summarization, and question and answer."
    trap: true
    facts: [task-types]
  - id: fm-evaluation-015
    q: In an Amazon Bedrock programmatic evaluation, model A has a lower toxicity value than model B. Which one did better on toxicity?
    a: "**Model A**.\nThe value comes from the detoxify algorithm, and lower means less toxic content."
    facts: [toxicity-score]
  - id: fm-evaluation-016
    q: A company must evaluate answers of a model hosted outside AWS with an Amazon Bedrock judge job. What does it provide?
    a: "A dataset with each prompt and the model's **own response**.\nBedrock skips the invocation and the judge scores the supplied text."
    facts: [byo, judge-pair]
  - id: fm-evaluation-017
    q: An Amazon Bedrock judge job must report separate scores for billing questions and for technical questions. What should the dataset contain?
    a: "A **category** on each JSON line.\nThe job then reports scores for each category."
    facts: [dataset]
  - id: fm-evaluation-018
    q: A team has 3,000 test prompts for one Amazon Bedrock model evaluation job. What is the problem?
    a: "A custom dataset holds at most **1,000 prompts** per job.\nSplit the set or select a sample."
    facts: [dataset]
  - id: fm-evaluation-019
    q: A company wants people to judge model answers in Amazon Bedrock but has no reviewers of its own. What can it use?
    a: "A **work team managed by AWS**.\nAWS hires the evaluators and runs the workflow."
    facts: [work-team]
  - id: fm-evaluation-020
    q: Reviewers in a console-created Amazon Bedrock human evaluation job cannot see prompts and responses in the worker portal. What is a likely cause?
    a: "The S3 output bucket has no **CORS** configuration.\nIAM access for the job does not replace it."
    trap: true
    facts: [cors]
  - id: fm-evaluation-021
    q: Experts must say which of two model responses they prefer in an Amazon Bedrock human evaluation. Which rating methods fit?
    a: "Choice buttons, comparison Likert scale or ordinal rank.\nThumbs up or down rates each response on its own."
    facts: [rating-methods]
  - id: fm-evaluation-022
    q: A new AWS customer wants managed foundation model evaluation and reads about SageMaker Clarify evaluations. What should it use?
    a: "**Amazon Bedrock evaluations**, or the open source fmeval library in its own code.\nClarify stopped accepting new customers on July 30, 2026."
    facts: [clarify-closed, fmeval]
  - id: fm-evaluation-081
    q: "The role of an Amazon Bedrock evaluation job has every S3 and model permission, yet Bedrock cannot assume it. What do you check?"
    a: "The **trust policy**: it must allow `bedrock.amazonaws.com` to call `sts:AssumeRole`.\n- Conditions on the account and the evaluation job ARN must match."
    trap: true
    facts: [trust]
  - id: fm-evaluation-082
    q: "A team puts `Builtin.Helpfulness` in an Amazon Bedrock evaluation job where people rate the answers. Why is that wrong?"
    a: "Human jobs use **metrics that you define**.\n- The Builtin names are for programmatic and judge jobs."
    trap: true
    facts: [human-metrics]
  - id: fm-evaluation-083
    q: "Which score does an Amazon Bedrock programmatic evaluation use for accuracy in text summarization, and which in general text generation?"
    a: "**BERTScore** for summarization and the **real world knowledge (RWK) score** for general text generation."
    facts: [accuracy-metric, accuracy-summary]
---
An evaluation job needs four things: a task or a set of metrics, a dataset, something that scores, and a role that may touch all of it. Most setup questions are about which of these is wrong or missing.

### How it works

1. Choose who scores: computed metrics, a judge model or people.
2. Upload the prompt dataset to S3, with responses included if the model runs elsewhere.
3. Give the job a service role and an S3 output location.
4. Run the job and read the results in the console or as JSON Lines files in S3.

| Job type | Fits | Does not fit |
|---|---|---|
| Programmatic | A defined task with computed scores | Tone, helpfulness or your own rubric |
| Judge model | Open-ended quality and safety at scale | A final decision that needs a person |
| Human workers | Subjective or expert judgment | Frequent, fast runs |

**Robustness** means how much the output changes when the input changes slightly, such as typos or different letter case.

The fmeval library suits evaluation inside notebooks and your own pipelines. It is code that you run, not a managed Bedrock job.

### Exam cues

- If the question says scores with explanations and no human raters, think judge model job, because the evaluator model explains each score.
- If the question says the model runs outside Bedrock, think supplying your own responses, because the job then skips invocation.
- If the question says the worker page shows no data, think CORS on the output bucket, because the browser loads the data from it.

### Remember

- One task type per programmatic job.
- Accuracy: RWK score for general text, BERTScore for summarization.
- Human jobs: your own metrics.
- Classification has no toxicity metric.
- Custom datasets: JSON Lines in S3, up to 1,000 prompts.
- Clarify is closed to new customers since July 30, 2026; fmeval remains a library.

> **Trap:** CORS is needed for console-created human jobs, not for programmatic or judge jobs. Do not add it to fix a permission error in an automated job.
