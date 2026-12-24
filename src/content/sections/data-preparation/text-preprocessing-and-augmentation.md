---
title: Text preprocessing and augmentation
level: associate
order: 80
facts:
  - id: formatting
    text: Data Wrangler string transforms can change case, trim edge characters and remove specified symbols, producing new output columns.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: tokenizer
    text: Data Wrangler's standard tokenizer splits text on whitespace and lowercases words; its custom tokenizer allows token-pattern, case and minimum-length settings.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: token-filter
    text: Data Wrangler's minimum token length excludes shorter tokens, and its Count vectorizer can filter terms using term-frequency and document-frequency thresholds.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: count-vector
    text: Data Wrangler Count vectorization represents token occurrences numerically; its binary-output option records presence rather than the number of occurrences.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: tf-idf
    text: Data Wrangler can apply inverse document frequency to term frequencies, giving less frequent words higher weights in its TF-IDF representation.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: reuse
    text: A Data Wrangler Vectorize step defines its count vectorizer and TF-IDF methods from the data available during step creation and reuses those methods in a job.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: embeddings
    text: BlazingText Word2vec represents words as vectors so that semantically similar words lie close together, capturing relationships between words.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/blazingtext.html
  - id: subwords
    text: BlazingText can use character n-gram subword vectors to represent words absent from its vocabulary; without subword training, an unknown word receives a zero vector at inference.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/blazingtext.html
  - id: text-format
    text: BlazingText training expects preprocessed sentences with space-separated tokens, and supervised inference also expects sentences with space-separated tokens or words.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/blazingtext.html
  - id: augmentation
    text: AWS describes data augmentation as synthesizing additional examples from existing data to help regularize models and reduce overfitting.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/data-preprocessing.html
  - id: token-count
    text: Amazon Bedrock input tokens contribute to inference cost and usage quotas; token counts depend on the model's tokenization strategy and can be estimated with supported token-counting interfaces.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/count-tokens.html
  - id: classic-steps
    text: "DataBrew TOKENIZATION can expand contractions, stem words with PORTER or LANCASTER, and remove stop words, including a custom list."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.TOKENIZATION.html
  - id: n-grams
    text: "An n-gram transformation slides a window of n words over the text and returns every run of n words and all shorter ones, so a window of 2 returns word pairs and single words."
    source: https://docs.aws.amazon.com/glossary/latest/reference/glos-chap.html
  - id: word-order
    text: "A bag of words ignores word order; adding word n-grams captures part of the local order, at the cost of more memory."
    source: https://aws.amazon.com/blogs/machine-learning/enhanced-text-classification-and-word-vectors-using-amazon-sagemaker-blazingtext/
  - id: vocabulary
    text: "In Data Wrangler vectorization a document is a row, the vocabulary comes from the terms in all rows, and each token corresponds to one index of the output vector."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html#canvas-transform-featurize-text-vectorize
  - id: generated-text
    text: "A large language model can create labeled text by being given the class label first and writing an input for it; models in Amazon Bedrock can generate such data, which a person can then validate."
    source: https://aws.amazon.com/blogs/machine-learning/an-introduction-to-preparing-your-own-dataset-for-llm-training/
  - id: smote-numeric
    text: "Data Wrangler SMOTE uses only numeric features to find neighbors, and it copies non-numeric values from an existing example instead of writing new ones."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html#canvas-transform-balance-data
cards:
  - id: data-preparation-057
    q: A SageMaker Data Wrangler text column needs the standard tokenizer. What happens to spaces and uppercase words?
    a: Whitespace separates tokens, and words are lowercased.
    facts: [tokenizer]
  - id: data-preparation-058
    q: A SageMaker Data Wrangler text workflow must retain a short code. Which tokenizer setting could remove it accidentally?
    a: Minimum token length. Tokens shorter than the configured length are excluded.
    facts: [token-filter]
  - id: data-preparation-059
    q: A SageMaker Data Wrangler feature must distinguish a repeated term from a single occurrence. Should Count vectorization use binary outputs?
    a: No. Binary outputs record presence, so they discard occurrence counts.
    trap: true
    facts: [count-vector]
  - id: data-preparation-060
    q: A SageMaker Data Wrangler text workflow needs to reduce the weight of broadly common terms. Which Vectorize option fits?
    a: Apply IDF. It combines term frequency with inverse document frequency for TF-IDF weights.
    facts: [tf-idf]
  - id: data-preparation-061
    q: Does each SageMaker Data Wrangler job redefine its text vectorizer from the new input automatically?
    a: No. It reuses the count-vectorizer and TF-IDF methods defined when the Vectorize step was created.
    trap: true
    facts: [reuse]
  - id: data-preparation-062
    q: A SageMaker BlazingText Word2vec model must produce useful vectors for words absent from its vocabulary. Which training option helps?
    a: Enable subwords. Character n-gram vectors allow representations for unknown words.
    facts: [subwords]
  - id: data-preparation-063
    q: A SageMaker BlazingText classifier receives raw sentences at inference. Can its preprocessing ignore the token format used during training?
    a: No. Training uses space-separated tokens, and supervised inference expects that token or word separation too.
    trap: true
    facts: [text-format]
  - id: data-preparation-095
    q: "A text column in AWS Glue DataBrew needs words cut to stems and common words removed. Which recipe step fits?"
    a: "TOKENIZATION, with a stemming mode and stop word removal."
    facts: ["classic-steps"]
  - id: data-preparation-107
    q: "A text model on Amazon SageMaker AI uses single-word counts and treats \"not good\" like \"good\". Which feature change helps?"
    a: "Add **bigrams**, pairs of neighboring words. They keep local word order that single words lose.\nThe price is more features."
    facts: [n-grams, word-order]
  - id: data-preparation-108
    q: "In a TF-IDF matrix built with SageMaker Data Wrangler, what do the rows and columns stand for, and what do bigrams add?"
    a: "A **row is a document** and a **column is a distinct term**, however often the term repeats.\nBigrams add one column for each distinct word pair, so the matrix gets wider."
    facts: [vocabulary, n-grams]
  - id: data-preparation-109
    q: "A text classifier has very few examples of one class. Which gives new sentences for it: SMOTE in SageMaker Data Wrangler or a model in Amazon Bedrock?"
    a: "A **model in Amazon Bedrock**, prompted with the class label; check a sample by hand.\nSMOTE interpolates numbers and only copies text."
    trap: true
    facts: [generated-text, smote-numeric]
---
Text preprocessing turns strings into model inputs. Tokenization separates text into units, vectorization gives those units numeric representations, and augmentation creates additional examples from existing data.

### How it works

1. Choose string formatting and tokenizer settings. Inspect case changes, symbol removal and minimum token length against the text that must be preserved.
2. In DataBrew, one tokenization step can also stem words and remove stop words. Check that words that carry meaning survive the list.
3. Add n-grams when neighboring words matter together.
4. Use Count vectorization when occurrences matter, binary outputs when presence is enough, or TF-IDF when document frequency should affect weights.
5. For semantic word relationships, use learned embeddings such as BlazingText Word2vec. Subword training can represent vocabulary gaps through character n-grams.
6. Keep the input format consistent with the model's requirements. Data Wrangler jobs reuse the vectorization methods defined during step creation.
7. Use augmentation to synthesize additional examples. For Bedrock requests, estimate tokens for the chosen model when planning inference usage.

| Representation | What it records |
|---|---|
| Count vector | Token occurrences |
| Binary count output | Token presence |
| TF-IDF | Term frequency weighted by inverse document frequency |
| Word n-grams | Runs of neighboring words, so part of the word order |
| Word embedding | A learned vector representing word relationships |

### Exam cues

- If the question says a short domain code vanished, think tokenizer filters, because a minimum-length setting excludes short tokens.
- If the question says common terms should receive less weight, think TF-IDF, because inverse document frequency changes term weights.
- If the question says a rare class of text, think generated examples from a foundation model, because SMOTE does not write text.
- If the question says an unknown BlazingText word needs a vector, think subword training, because character n-grams can represent vocabulary gaps.

### Remember

- Data Wrangler's standard tokenizer splits on whitespace and lowercases words.
- A document-term matrix has a row per document and a column per distinct term.
- Binary output records presence rather than repetition.
- Bedrock token counts depend on the selected model.

> **Trap:** The same text need not produce the same number of tokens across models. A word count alone does not establish model-specific token usage.
