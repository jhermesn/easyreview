---
title: Text metrics for generated output
level: associate
order: 40
facts:
  - id: meteor
    text: METEOR is similar to ROUGE-1 but also matches word stems and synonyms.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-accuracy-evaluation.html
  - id: overlap-limit
    text: ROUGE and METEOR may be unreliable for abstractive summarization, where the model writes new sentences, because they depend on matching words.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-accuracy-evaluation.html
  - id: bert-limit
    text: BERTScore allows more varied wording than ROUGE and METEOR, but may be unreliable on short texts when a single important word changes.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-accuracy-evaluation.html
  - id: rouge-l
    text: ROUGE-L measures the longest common subsequence of the generated and reference texts, so it takes word order into account.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-llms-finetuning-metrics.html
  - id: exact
    text: For question answering, exact match gives 1 only for an identical answer, and quasi-exact match first removes punctuation and articles.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-foundation-model-evaluate-overview.html
  - id: f1
    text: F1 over words is the harmonic mean of the word-level precision and recall of the normalized answer against the reference.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-foundation-model-evaluate-overview.html
  - id: cosine
    text: Cosine similarity of text representations is used to judge semantic similarity between texts.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-enterprise-ready-gen-ai-platform/model.html
  - id: qualities
    text: Fluency, coherence, toxicity, accuracy, consistency and relevance are separate dimensions on which generated text can be evaluated.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-foundation-model-evaluate-overview.html
  - id: robustness
    text: Semantic robustness measures how much output changes after small changes to the input that keep its meaning, such as typos or different letter case.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-foundation-model-evaluate-overview.html
  - id: expected-facts
    text: Instead of one reference text, an evaluation can list the facts a correct answer must contain and check for them however they are phrased.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
  - id: validate
    text: Automated and model-based evaluations should be calibrated and checked against human judgment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
  - id: rouge-n
    text: "ROUGE-N measures the overlap of sequences of n words between generated and reference text: ROUGE-1 compares single words and ROUGE-2 compares word pairs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-llms-finetuning-metrics.html
cards:
  - id: fm-evaluation-023
    q: A summary metric must give credit when a model writes "buy" and the reference says "purchase". It should still be based on word matching. Which metric fits?
    a: "**METEOR**.\nIt matches stems and synonyms, which ROUGE n-gram matching does not."
    facts: [meteor]
  - id: fm-evaluation-024
    q: Short answers differ only in the word "not", and BERTScore rates them as close. Can the team rely on it here?
    a: "No. BERTScore may be unreliable on short texts where one important word changes.\nCheck such facts with an exact rule or a judge."
    trap: true
    facts: [bert-limit]
  - id: fm-evaluation-025
    q: A model extracts an order code from an email, and any different character is wrong. Which metric fits?
    a: "**Exact match**.\nIt scores 1 only for an identical answer, so no near miss gets credit."
    facts: [exact]
  - id: fm-evaluation-026
    q: A question answering model often returns the right words plus a few extra ones. Which metric gives partial credit and also penalizes the extras?
    a: "**F1 over words**.\nIt combines precision, lowered by extra words, with recall of the reference words."
    facts: [f1, exact]
  - id: fm-evaluation-027
    q: An abstractive summarizer writes good summaries in new words, but ROUGE scores are low. Does that show poor quality?
    a: "Not by itself. ROUGE depends on matching words.\nAdd a meaning-based metric or a judge, and check against people."
    trap: true
    facts: [overlap-limit, validate]
  - id: fm-evaluation-028
    q: A model's answers change a lot when users make typos or type in capitals. Which quality should the evaluation measure?
    a: "**Semantic robustness**.\nIt measures output change under input changes that keep the meaning."
    facts: [robustness]
  - id: fm-evaluation-029
    q: A team reports one combined score for a chatbot, and users complain about off-topic answers that read well. What should change?
    a: "Measure each quality **separately**, such as relevance and fluency.\nA total can hide one failing quality behind another."
    facts: [qualities]
  - id: fm-evaluation-030
    q: Correct answers can be worded in many ways, but each must state the price and the deadline. How should ground truth be written?
    a: "As a list of **expected facts**, not one reference sentence.\nThe check then accepts any phrasing that contains them."
    facts: [expected-facts]
  - id: fm-evaluation-064
    q: "The reference is \"the red car stopped\" and an Amazon Bedrock model writes \"the blue car stopped\". Which drops more, ROUGE-1 or ROUGE-2?"
    a: "**ROUGE-2**. Three of four words match, but only one of three word pairs does.\nOne changed word breaks two pairs."
    facts: [rouge-n]
---
A text metric turns "is this a good answer?" into a number. Each one looks at a different thing, so the right choice depends on which mistake would hurt the task most.

### How it works

| Metric | Compares | Good for | Weak at |
|---|---|---|---|
| Exact and quasi-exact match | The whole answer | Codes, labels, short facts | Any rewording |
| F1 over words | Shared words | Short answers with partial credit | Meaning |
| ROUGE-1, ROUGE-2 | Single words, word pairs | Word overlap, and local order with pairs | New wording |
| ROUGE-L | Longest shared word sequence | Summaries close to the reference | New wording |
| METEOR | Words, stems and synonyms | Some rewording | Fully rewritten text |
| BERTScore, cosine similarity | Meaning | Paraphrases | One changed word in short text |

1. Name the costly error: a wrong value, a missed point, an off-topic answer or unstable output.
2. Pick one measure for that error, with a reference answer or expected facts if it needs them.
3. Compare the scores with human ratings on a sample before trusting them.

A consistency check asks a related question: run the same input several times and compare the answers.

Perplexity is a different kind of measure. It reflects how well a model predicts a text, not whether the text is true.

### Exam cues

- If the question says synonyms should count, think METEOR or a meaning-based metric, because n-gram overlap misses them.
- If the question says only the identical value is acceptable, think exact match, because similarity scores reward near misses.
- If the question says output varies with small input changes, think semantic robustness.

### Remember

- ROUGE-1: words. ROUGE-2: word pairs. ROUGE-L: longest common sequence.
- Word overlap punishes good answers in other words.
- Meaning metrics can miss one decisive word.
- One measure per quality.
- Check metrics against human judgment.

> **Trap:** A high similarity score does not prove a correct answer. A wrong number or a missing "not" can leave two texts looking alike.
