---
title: Keeping data current for AI
level: foundational
order: 45
facts:
  - id: point-in-time
    text: A large language model is trained on data up to a point in time and cannot reach fresh data by itself when it answers.
    source: https://aws.amazon.com/blogs/big-data/exploring-real-time-streaming-for-generative-ai-applications/
  - id: retraining
    text: Training a model again each time new data appears is expensive and limiting.
    source: https://aws.amazon.com/blogs/big-data/exploring-real-time-streaming-for-generative-ai-applications/
  - id: batch-stale
    text: When data changes quickly, batch processing can leave a chatbot answering from stale data; stream processing gives it access to real-time data.
    source: https://aws.amazon.com/blogs/big-data/exploring-real-time-streaming-for-generative-ai-applications/
  - id: value-decay
    text: Some information, such as an operational alert, loses much of its value within minutes, so it should arrive within seconds.
    source: https://aws.amazon.com/blogs/big-data/exploring-real-time-streaming-for-generative-ai-applications/
  - id: delivery
    text: A data architecture should be able to deliver data in real time, near real time, in batches or in a mix, depending on the use case.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-caf-platform-perspective/data-arch.html
  - id: timeliness
    text: Timeliness is the data quality dimension that measures how fresh data is and whether it is available within the agreed time.
    source: https://docs.aws.amazon.com/whitepapers/latest/amazon-emr-migration-guide/testing-validation.html
  - id: monitor
    text: Monitoring data updates shows when data has become stale, so downstream systems can be told how fresh it is.
    source: https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/best-practice-6.3---notify-stakeholders-about-analytics-or-etl-job-failures..html
  - id: latest-documents
    text: Retrieval augmented generation can bring new documents into answers within minutes; fine-tuning takes hours to days and suits documents that change often poorly.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/rag-vs-fine-tuning.html
  - id: outdated
    text: AI systems trained on data from several years ago can produce answers that are no longer accurate.
    source: https://aws.amazon.com/what-is/ai-bias/
cards:
  - id: ai-adoption-064
    q: An assistant answers questions about stock levels from a file loaded each night, and its answers are wrong by midday. Would a larger model help?
    a: No. The model only sees what the nightly load gave it. Deliver the stock data as it changes, for example with stream processing.
    trap: true
    facts: [batch-stale, point-in-time]
  - id: ai-adoption-065
    q: How should a business decide how fresh the data behind an AI use must be?
    a: From how fast the facts change and how quickly someone must act on them. Then check that the whole path from the source system meets that time.
    facts: [delivery, value-decay, timeliness]
  - id: ai-adoption-066
    q: A planning report is reviewed once a month and uses sales totals loaded every week. Does it need real-time data?
    a: No. Batch delivery fits, because the decision does not depend on what changed in the last few minutes.
    trap: true
    facts: [delivery]
  - id: ai-adoption-067
    q: A data feed stops updating, but the AI application keeps presenting old figures as current. What did the design miss?
    a: A freshness check. The application should know when its data is stale so it can say so or hand the question to a person.
    facts: [monitor]
  - id: ai-adoption-068
    q: Policy documents change every week, and an assistant must follow the newest version. Should the company fine-tune the model after each change?
    a: No. Use retrieval augmented generation, which can include new documents within minutes. Repeated fine-tuning is slow and costly.
    trap: true
    facts: [latest-documents, retraining]
  - id: ai-adoption-069
    q: A forecast fails because the business changed last year. Will adding ten more years of older history make the data current?
    a: No. More old records do not describe how the business works today. The data must cover the current situation.
    trap: true
    facts: [outdated, timeliness]
---
Data can be correct when it is stored and wrong when it is used. Freshness, also called timeliness, asks whether data reaches the AI use while it still describes the real situation. A faster or larger model does not change what the data says.

### How it works

1. Start from the business decision. Ask how fast the facts change and how soon someone must act.
2. Set a freshness requirement, such as "within one minute" or "by the next morning".
3. Check the whole path from the source system to the answer. One slow step makes the result late.
4. Choose how data is delivered.
5. Watch the age of the data. Decide in advance what the application does when the data is too old.

| How the facts change | Delivery that fits |
|---|---|
| Rarely, or decisions are made weekly or monthly | Batch: data moves in scheduled groups |
| Several times a day | Near real time or small, frequent batches |
| Constantly, and action is needed at once | Streaming: data moves as it is created |
| Documents are updated and must be quoted | Retrieval from the updated documents |

### Exam cues

- If the question says answers were right in the morning and wrong later, think data delivery, because the model repeats what it was given.
- If the question says a decision is made monthly, think batch, because real-time delivery adds cost without improving that decision.
- If the question says documents change often, think retrieval, because fine-tuning cannot keep up.
- If the question says old data was shown as current, think freshness monitoring and a planned fallback, because the application must notice the problem before the user does.

### Remember

- The business response time sets the freshness requirement.
- Models do not know what happened after their training.
- Detect stale data and decide what happens next.

> **Trap:** More history, more computing capacity or a better model does not make stale data current.
