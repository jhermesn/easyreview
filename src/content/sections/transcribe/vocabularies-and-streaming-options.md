---
title: Vocabularies, language models and streaming options
level: associate
order: 30
facts:
  - id: vocabulary
    text: A custom vocabulary table has Phrase and DisplayAs columns to fix specific words; its SoundsLike and IPA pronunciation columns are no longer supported.
    source: https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary-create-table.html
  - id: clm
    text: A custom language model is trained on your own domain text, up to 2 GB of training data, and learns the context in which words are used.
    source: https://docs.aws.amazon.com/transcribe/latest/dg/custom-language-models.html
  - id: filter
    text: A vocabulary filter masks, removes or tags the listed words in the transcript.
    source: https://docs.aws.amazon.com/transcribe/latest/dg/vocabulary-filtering.html
  - id: partial
    text: Streaming transcription returns partial results, marked IsPartial, that can change until the segment is complete.
    source: https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html
  - id: stabilization
    text: Partial-result stabilization lets only the last few words change, which returns text sooner for live captions but can lower accuracy.
    source: https://docs.aws.amazon.com/transcribe/latest/dg/streaming-partial-results.html
  - id: diarization
    text: Speaker diarization labels the text of each speaker and can tell apart up to 30 speakers.
    source: https://docs.aws.amazon.com/transcribe/latest/dg/diarization.html
  - id: channels
    text: Channel identification transcribes each of two audio channels separately; more than two channels are not supported.
    source: https://docs.aws.amazon.com/transcribe/latest/dg/channel-id.html
  - id: redaction
    text: PII redaction works in batch and streaming, may miss some sensitive data, and does not meet HIPAA de-identification requirements.
    source: https://docs.aws.amazon.com/transcribe/latest/dg/pii-redaction.html
  - id: analytics
    text: Transcribe Call Analytics is built for call center audio and gives insight into customer and agent interactions, after the call or in real time.
    source: https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics.html
  - id: medical
    text: Amazon Transcribe Medical handles clinical dictation and conversations in US English, in streaming or batch.
    source: https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-medical.html
  - id: terminology
    text: Amazon Translate custom terminology steers how brand and product names are translated, but does not guarantee the target term every time.
    source: https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html
  - id: parallel
    text: Parallel data adapts Amazon Translate style and word choice in batch translation jobs, which are priced higher.
    source: https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-parallel-data.html
cards:
  - id: transcribe-020
    q: Amazon Transcribe misspells a handful of product names but handles the rest of the audio well. What is the smallest fix?
    a: "A **custom vocabulary** with each term and how it should be displayed."
    facts: [vocabulary]
  - id: transcribe-021
    q: Amazon Transcribe struggles with whole technical lectures where the right word depends on context, and years of related text are available. What fits?
    a: "A **custom language model** trained on that domain text."
    facts: [clm]
  - id: transcribe-022
    q: A team wants to add SoundsLike spellings to an Amazon Transcribe custom vocabulary to fix pronunciation. Will it help?
    a: "**No.** SoundsLike and IPA are no longer supported and are ignored or left empty.\nUse Phrase and DisplayAs."
    trap: true
    facts: [vocabulary]
  - id: transcribe-023
    q: Live captions from Amazon Transcribe streaming keep rewriting earlier words. Which setting reduces this, and at what cost?
    a: "**Partial-result stabilization**.\nText settles sooner, but accuracy can drop."
    facts: [partial, stabilization]
  - id: transcribe-024
    q: A call recording has the agent on one audio channel and the customer on the other. Which Amazon Transcribe option separates them best?
    a: "**Channel identification**, which transcribes each channel separately.\nDiarization is for several voices on shared audio."
    facts: [channels, diarization]
  - id: transcribe-025
    q: A transcript from Amazon Transcribe must have a secret code name hidden before it is shared. Which feature fits?
    a: "A **vocabulary filter** set to mask or remove the word.\nPII redaction targets personal data, not your own terms."
    facts: [filter]
  - id: transcribe-016
    q: Is Amazon Transcribe PII redaction enough to de-identify clinical transcripts under HIPAA?
    a: "**No.** It does not meet de-identification requirements and can miss data. Review the output."
    trap: true
    facts: [redaction]
  - id: transcribe-017
    q: A contact center wants per-call insight into how agents and customers interact, from audio, without building it from raw transcripts. What fits?
    a: "**Amazon Transcribe Call Analytics**, post-call or real time."
    facts: [analytics]
  - id: transcribe-018
    q: After Amazon Transcribe produces text, brand names keep being translated by Amazon Translate. What helps, and is it guaranteed?
    a: "**Custom terminology**.\nIt steers the translation but does not guarantee the term every time."
    facts: [terminology]
  - id: transcribe-019
    q: Translated transcripts from Amazon Translate must follow a company's tone, not only fixed terms, and can run as batch jobs. What fits?
    a: "**Parallel data** (Active Custom Translation).\nThose jobs cost more."
    facts: [parallel]
---
Accuracy and usability of a transcript depend on options you choose: vocabulary, language model, how speakers are told apart and what gets hidden. The mental model is to fix recognition first, then clean the text, then hand it on.

### How it works

| Problem | Option |
|---|---|
| A few names or acronyms are wrong | Custom vocabulary |
| Specialized speech, context matters | Custom language model |
| Unwanted words | Vocabulary filter |
| Personal data | PII redaction |
| Who spoke, on shared audio | Speaker diarization |
| Agent and customer on separate channels | Channel identification |
| Clinical speech | Transcribe Medical |

1. Transcribe: batch from S3, or streaming with partial results.
2. Correct terms with a vocabulary or language model.
3. Redact or filter.
4. Translate or summarize the clean text.

### Exam cues

- If the question says a short list of words, think custom vocabulary; if it says domain text and context, think custom language model.
- If the question says captions change too much, think partial-result stabilization.
- If the question says two-channel call audio, think channel identification.
- If the question says keep product names in translation, think custom terminology.

### Remember

- Diarization: up to 30 speakers. Channel identification: two channels.
- Custom language model: up to 2 GB of training text.
- Parallel data: batch translation only.

> **Trap:** Pronunciation hints in custom vocabularies (SoundsLike, IPA) are no longer supported.
