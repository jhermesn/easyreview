---
title: Language translation
level: foundational
order: 10
facts:
  - id: purpose
    text: Amazon Translate is a text translation service that uses machine learning to provide high-quality translation on demand.
    source: https://docs.aws.amazon.com/translate/latest/dg/what-is.html#what-is
  - id: uses
    text: Amazon Translate is used to translate company content and communications such as email, in-game chat and customer service chat, and to build multilingual applications.
    source: https://docs.aws.amazon.com/translate/latest/dg/what-is.html#what-is-use-cases
  - id: custom-terminology
    text: "Amazon Translate custom terminology files make brand names, character names, model names and other unique terms translate the way you specify."
    source: https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html#how-custom-terminology
  - id: parallel-data
    text: "Parallel data gives Amazon Translate example translations so a batch job (Active Custom Translation) adapts to your style, tone and word choices; these jobs cost more."
    source: https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-parallel-data.html#customizing-translations-parallel-data
  - id: batch-translation
    text: "Asynchronous batch translation translates large document collections, up to 5 GB, from an Amazon S3 input folder to an S3 output location."
    source: https://docs.aws.amazon.com/translate/latest/dg/async.html#async
  - id: auto-detect
    text: "With the source language set to `auto`, Amazon Translate detects the language of the text by calling Amazon Comprehend."
    source: https://docs.aws.amazon.com/translate/latest/dg/how-it-works.html#how-to-auto
  - id: pipelines
    text: "Amazon Translate works with other services to process content in many languages: Amazon Transcribe for subtitles and live captions, Amazon Comprehend for sentiment, entities and key phrases, and Amazon Polly to speak the translated text."
    source: https://docs.aws.amazon.com/translate/latest/dg/what-is.html#what-is-use-cases
cards:
  - id: translate-001
    q: An online store wants product reviews shown in each customer's language. Which AWS service fits?
    a: Amazon Translate, which translates text on demand with machine learning.
    facts: [purpose, uses]
  - id: translate-002
    q: A game wants players who speak different languages to chat with each other. Which AWS service helps?
    a: Amazon Translate, which can translate in-game chat.
    facts: [uses]
  - id: translate-003
    q: Can Amazon Translate translate a spoken phone call directly from audio?
    a: Not by itself. Translate works on text; first convert speech to text with Amazon Transcribe.
    trap: true
    facts: [purpose]
  - id: translate-004
    q: "A company wants to translate customer service chat for a multilingual application. Which AWS service fits?"
    a: "Amazon Translate can translate communications such as customer service chat and help build multilingual applications."
    facts: [uses]
  - id: translate-005
    q: "Which AWS service uses machine learning to translate text on demand?"
    a: "Amazon Translate provides text translation on demand using machine learning."
    facts: [purpose]
  - id: translate-006
    q: "An application gets messages in unknown languages and must show them in English. Does it need its own language detection step before Amazon Translate?"
    a: "**No.** Set the source language to `auto`.\nAmazon Translate calls Amazon Comprehend to detect the language."
    trap: true
    facts: [auto-detect]
  - id: translate-007
    q: "A company wants its recorded English training talks as spoken audio in Spanish. Which AWS AI services does it chain?"
    a: "**Amazon Transcribe, Amazon Translate and Amazon Polly.**\nThey turn speech into text, translate the text and speak the result."
    facts: [pipelines, purpose]
---
Amazon Translate translates text between languages on demand. Applications use it to serve customers in their own language and to process content written in other languages.

### How it works

1. Send text and choose the source and target languages.
2. Translate returns the translated text in real time, or processes documents in batches.
3. Combine with Transcribe for speech and Polly to speak the result.

### Exam cues

- If the question says translate text, chat or documents between languages, think Amazon Translate.
- If the question says keep brand names as is, think custom terminology; match a house style in batch jobs, think parallel data.
- If the question says the input language is unknown, think Amazon Translate with the source language `auto`, because it detects the language through Comprehend.

### Remember

- Text in, text out; for speech, pair it with Transcribe and Polly.
- Speech to speech in another language: Transcribe, then Translate, then Polly.

> **Trap:** Detecting which language a text is in is also a Comprehend feature, but translating it is Amazon Translate.
