---
title: "Topic models and text algorithm details"
level: associate
order: 75
facts:
  - id: topic-names
    text: "NTM fixes only the number of topics; what a topic means is usually inferred by a person from its top-ranking words."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ntm.html
  - id: topic-input
    text: "NTM trains on recordIO-protobuf or CSV; in CSV each row is a document with a count for every word in the vocabulary, including zeros."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ntm.html
  - id: lda-input
    text: "LDA trains on recordIO-protobuf or CSV; CSV data must be dense, with one row per document and one column per vocabulary word."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lda.html
  - id: vocab
    text: "The optional NTM auxiliary channel takes a vocab.txt file, so the logs show the top words of each topic instead of integer IDs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ntm.html
  - id: hardware
    text: "NTM runs on CPU or GPU and can use several GPU instances, while LDA trains only on a single CPU instance."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lda.html
  - id: tradeoff
    text: "AWS cites research where NTM is promising for topic coherence while LDA reaches better perplexity."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lda.html
  - id: different-topics
    text: "NTM and LDA are distinct algorithms, so they can give different topics for the same documents."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ntm.html
  - id: pwll
    text: "LDA tuning uses one metric, test:pwll, the per-word log-likelihood on the test data, and higher is better."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/lda-tuning.html
  - id: s2s-objective
    text: "A Sequence-to-Sequence tuning job can maximize validation accuracy, maximize BLEU or minimize perplexity."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/seq-2-seq-tuning.html
  - id: w2v-modes
    text: "BlazingText Word2vec has cbow and skipgram modes, for one CPU or one GPU instance, and batch_skipgram, for one or more CPU instances; supervised classification has no mode for several CPU instances."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/blazingtext.html
  - id: o2v-input
    text: "Object2Vec does not read raw text: each side of a pair must be preprocessed into one integer ID or a list of integer IDs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/object2vec.html
  - id: ntm-loss
    text: "NTM tuning uses one metric, validation:total_loss, and lower is better."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ntm-tuning.html
cards:
  - id: ai-ml-fundamentals-080
    q: "A SageMaker AI NTM job returns 20 topics without names. Is something wrong with the job?"
    a: "No. Topic models return groups of words.\nA person reads the top words of each topic and gives it a meaning."
    trap: true
    facts: [topic-names]
  - id: ai-ml-fundamentals-081
    q: "Topic modeling on SageMaker AI must spread training over several GPU instances. NTM or LDA?"
    a: "**NTM**. LDA trains only on a single CPU instance."
    facts: [hardware]
  - id: ai-ml-fundamentals-082
    q: "Raw documents must become CSV training data for SageMaker AI LDA or NTM. What does each row hold?"
    a: "The count of **every vocabulary word** in that document, zeros included.\nSo tokenize and count the words first."
    facts: [topic-input, lda-input]
  - id: ai-ml-fundamentals-083
    q: "Which objective metric should an automatic tuning job for SageMaker AI LDA use, and in which direction?"
    a: "`test:pwll`, per-word log-likelihood, **maximized**.\nIt needs a test channel."
    facts: [pwll]
  - id: ai-ml-fundamentals-084
    q: "A translation model uses SageMaker AI Sequence-to-Sequence. If a tuning job uses perplexity in place of BLEU, what must change?"
    a: "The direction. **Minimize perplexity**, but maximize BLEU or accuracy."
    trap: true
    facts: [s2s-objective]
  - id: ai-ml-fundamentals-085
    q: "A SageMaker AI BlazingText Word2vec job in skipgram mode is given four CPU instances. Is that supported?"
    a: "No. `cbow`, `skipgram` and supervised classification use a single instance.\nOnly `batch_skipgram` spreads over several CPU instances."
    trap: true
    facts: [w2v-modes]
  - id: ai-ml-fundamentals-086
    q: "Pairs of sentences are ready for SageMaker AI Object2Vec. Can they be sent as plain text?"
    a: "No. Turn each sentence into a list of integer token IDs first."
    facts: [o2v-input]
---
Text algorithms differ less in purpose than in their input, their hardware and the metric that says they work. Those three details separate otherwise similar options.

### How it works

1. Tokenize the text and build a vocabulary.
2. Convert it to what the algorithm reads: word counts, integer IDs or plain lines.
3. Pick hardware that the algorithm can use.
4. Tune on the metric of that algorithm, in the right direction.

| Algorithm | Training input | Training instances |
|---|---|---|
| NTM | Word counts | CPU or GPU, several GPU instances |
| LDA | Word counts | One CPU instance |
| BlazingText `cbow`, `skipgram` | Lines of tokens | One CPU or one GPU instance |
| BlazingText `batch_skipgram` | Lines of tokens | One or more CPU instances |

| Algorithm | Tuning objective |
|---|---|
| NTM | Total loss on validation data, minimize |
| LDA | Per-word log-likelihood on test data, maximize |
| Sequence-to-Sequence | Accuracy or BLEU, maximize; perplexity, minimize |

### Exam cues

- If the question says topic modeling at scale on GPUs, think NTM, because LDA stays on one CPU instance.
- If the question says name the topics, think human review of the top words, because the model has no labels.
- If the question says translation quality as the tuning objective, think BLEU, maximized, because it is one of the objectives of Sequence-to-Sequence.

### Remember

- NTM and LDA can give different topics for the same documents, so compare both.
- `vocab.txt` in the auxiliary channel makes NTM logs readable.
- Perplexity goes down, BLEU and per-word log-likelihood go up.

> **Trap:** More instances do not help every algorithm. Check first whether it can spread training over them.
