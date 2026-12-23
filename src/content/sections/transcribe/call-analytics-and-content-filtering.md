---
title: Call Analytics, redacted audio and subtitles
level: associate
order: 30
facts:
  - id: call-analytics
    text: "Amazon Transcribe Call Analytics is made for call center audio and reports sentiment, talk time, interruptions and other data for each call and participant, during or after the call."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics.html
  - id: categories
    text: "Post-call analytics can sort calls into custom categories with rules on keywords and criteria, and can write a generative summary of the call."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics-batch.html
  - id: redacted-audio
    text: "Post-call analytics can redact PII in the transcript and in the audio file, where the spoken information is replaced by silence."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics-batch.html
  - id: redaction-languages
    text: "Post-call PII redaction supports US English and US Spanish."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics-batch.html
  - id: vocabulary-filter
    text: "A custom vocabulary filter is a list of words that Transcribe masks with asterisks, removes or tags in the transcript, such as profanity or a secret product name."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/vocabulary-filtering.html
  - id: subtitles
    text: "A batch job can write WebVTT and SubRip subtitle files next to the normal transcript."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/subtitles.html
  - id: subtitle-audio
    text: "With content redaction, a subtitle job shows PII as a tag in the text and does not change the audio."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/subtitles.html
  - id: connect-original
    text: "Amazon Connect Customer conversational analytics can create redacted recordings, but the original call recording stays in its storage location unredacted."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/sensitive-data-redaction.html
  - id: not-deidentification
    text: "Transcribe redaction is not enough for de-identification under medical privacy laws such as HIPAA, and AWS advises you to review the output."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/pii-redaction.html
cards:
  - id: transcribe-010
    q: "Recorded support calls must be shared without card numbers in the text or in the sound. Which Amazon Transcribe feature covers both?"
    a: "**Call Analytics** post-call redaction.\nIt redacts the transcript and creates an audio file with silence in place of the PII."
    facts: [redacted-audio]
  - id: transcribe-011
    q: "Amazon Connect creates redacted recordings of its calls. Can everyone now be given access to the recordings bucket?"
    a: "No. The **original recording** stays stored without redaction.\nRestrict access to it separately."
    trap: true
    facts: [connect-original]
  - id: transcribe-012
    q: "A supervisor needs sentiment, interruptions and a summary for each customer call, without building a pipeline of several services. What fits?"
    a: "**Amazon Transcribe Call Analytics**. It is made for call center audio and works during or after the call."
    facts: [call-analytics, categories]
  - id: transcribe-013
    q: "Transcripts must hide a list of offensive words but keep the rest. Is PII redaction the right Amazon Transcribe feature?"
    a: "No. Use a **custom vocabulary filter**, which masks, removes or tags the words you list.\nPII redaction looks for personal data."
    trap: true
    facts: [vocabulary-filter]
  - id: transcribe-014
    q: "A video library needs subtitle files made from its audio. What can Amazon Transcribe write?"
    a: "**WebVTT** and **SubRip** files from a batch job, next to the transcript."
    facts: [subtitles]
  - id: transcribe-015
    q: "Calls in French must have PII removed from their audio with Amazon Transcribe Call Analytics. Does it work?"
    a: "No. Post-call redaction supports only US English and US Spanish."
    trap: true
    facts: [redaction-languages]
---
Plain transcription gives text. Call centers and media teams often need more: what happened in the call, clean copies to share, and subtitles. Amazon Transcribe has a feature for each.

### How it works

1. For call audio, start a Call Analytics job on a file in Amazon S3, or stream the call for results in real time.
2. Read the insights: sentiment, talk time, interruptions, categories and a summary.
3. Turn on PII redaction to get a redacted transcript and a redacted audio file.
4. For other audio, add a vocabulary filter for your own word list, or ask for subtitle files.

| Need | Feature |
|---|---|
| Insight about calls | Call Analytics |
| Remove personal data from text and audio | Call Analytics post-call redaction |
| Hide words from your own list | Custom vocabulary filter |
| Subtitles for video | WebVTT or SubRip output |

### Exam cues

- If the question says share recordings without personal data, think redacted audio from Call Analytics, because a redacted transcript leaves the sound unchanged.
- If the question says sentiment of calls, think Call Analytics, because it reports it per participant.
- If the question says hide profanity, think custom vocabulary filter, because you choose the words.

### Remember

- Post-call redaction: US English and US Spanish.
- Vocabulary filter methods: mask, remove, tag.
- Original recordings stay where they were. Limit access to them.

> **Trap:** A redacted copy does not delete the original. Anyone who can read the original recording still hears the personal data.
