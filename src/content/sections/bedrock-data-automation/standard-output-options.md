---
title: "Standard output options by file type"
level: professional
order: 20
facts:
  - id: granularity
    text: "Document standard output has three levels of granularity: page and element are on by default, and word level, which is optional, gives each word with its location and no wider context."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-output-documents.html#document-granularity
  - id: element
    text: "Element granularity separates a document into parts such as figures, tables and paragraphs and returns them in logical reading order."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-output-documents.html#document-granularity
  - id: text-format
    text: "Document text can come as Markdown (the default), plain text, HTML, or CSV, which applies to tables only; several formats can be chosen together."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-output-documents.html
  - id: json-plus
    text: "The JSON+ setting writes extra files next to the JSON, such as a CSV file for each table and figure crops, and exists only in the asynchronous API."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-output-documents.html
  - id: boxes
    text: "Bounding boxes give the coordinates of the chosen element or word on the page."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-output-documents.html
  - id: generative
    text: "Generative fields add a short and a long document summary and, with element granularity, a caption for each figure."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-output-documents.html
  - id: image
    text: "Image output can hold a summary, detected text, logos, advertising categories (IAB) and content moderation labels; only the summary and text detection are on by default."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-ouput-image.html
  - id: video
    text: "Video output can hold a full summary, chapter summaries with timestamps, a transcript, on-screen text, logos, IAB categories and content moderation; the summaries and text detection are on by default."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-ouput-video.html
  - id: audio
    text: "Audio output can hold a summary, a time-stamped transcript, topic summaries and moderation in seven categories of toxic speech; topic summaries are off by default."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/audio-processing.html
  - id: speakers
    text: "Audio transcripts can label up to 30 speakers and up to two channels when that labeling is turned on."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/audio-processing.html
  - id: always-standard
    text: "Standard output options are stored in a project, one configuration for each data type, and BDA returns standard output even when custom output is used too."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-standard-output.html
cards:
  - id: bedrock-data-automation-010
    q: "Text from Amazon Bedrock Data Automation is chunked for retrieval, and tables and figures must stay separate from paragraphs in reading order. Which granularity fits?"
    a: "**Element** granularity, which is on by default.\nPage level joins everything on a page, and word level loses the context."
    facts: [granularity, element]
  - id: bedrock-data-automation-011
    q: "A review screen must highlight the exact place of each word that Amazon Bedrock Data Automation read. Which document settings does it need?"
    a: "**Word granularity with bounding boxes**.\nWord level is off by default. The boxes hold the coordinates."
    facts: [granularity, boxes]
  - id: bedrock-data-automation-012
    q: "A team selects CSV as the only text format for a mixed report in Amazon Bedrock Data Automation. Will it get the paragraphs?"
    a: "No. CSV covers **tables only**.\nAdd Markdown, plain text or HTML for the rest."
    trap: true
    facts: [text-format]
  - id: bedrock-data-automation-013
    q: "A pipeline wants a separate CSV file for every table in a document processed by Amazon Bedrock Data Automation. What does it set?"
    a: "**JSON+** output with the asynchronous API.\nThe synchronous API returns JSON only."
    facts: [json-plus]
  - id: bedrock-data-automation-014
    q: "Images processed by Amazon Bedrock Data Automation return a caption and text but no logos or moderation labels. Is the service unable to detect them?"
    a: "No, those options are **off by default**.\nTurn them on in the image settings of a project."
    trap: true
    facts: [image, always-standard]
  - id: bedrock-data-automation-015
    q: "An editor must jump to scenes of a long video and read what each one shows. Which Amazon Bedrock Data Automation output helps?"
    a: "**Chapter summaries**, which carry timestamps.\nA full video summary describes the whole file."
    facts: [video]
  - id: bedrock-data-automation-016
    q: "Recorded calls go through Amazon Bedrock Data Automation, and the transcript must say who spoke and list the subjects discussed. What should be enabled?"
    a: "**Speaker labeling** and **topic summaries**.\nTopic summaries are off by default."
    facts: [speakers, audio]
  - id: bedrock-data-automation-017
    q: "A long scanned report needs a summary and a description of each chart, with no blueprint. Which Amazon Bedrock Data Automation option gives both?"
    a: "**Generative fields**, with element granularity for the figure captions.\nWithout element granularity you get only the document summaries."
    facts: [generative]
---
Standard output is what Bedrock Data Automation (BDA) returns without a blueprint. You do not describe fields here. You only switch options on or off, and each file type has its own set.

### How it works

1. Create a project and open the settings of the data type.
2. For documents, choose granularity, text formats, bounding boxes and generative fields.
3. For images, audio and video, turn on the extra detections you need.
4. Run the file with the project. If a blueprint also matches, you get both outputs.

| File type | Also available after you turn it on |
|---|---|
| Document | Word granularity, boxes, generative fields |
| Image | Logos, IAB categories, moderation |
| Audio | Speaker and channel labels, topic summaries |
| Video | Logos and other detections |

| Text format | Use it for |
|---|---|
| Markdown (default) | Prompts and chunking by heading |
| HTML | Tables whose structure must survive |
| Plain text | Simple search or counting |
| CSV | Tables only |

### Exam cues

- If the question says keep layout for chunking, think element granularity with Markdown, because parts arrive in reading order.
- If the question says position of each word, think word granularity with bounding boxes, because the other levels group the text.
- If the question says a file for each table, think JSON+ and the asynchronous API, because the synchronous call returns only JSON.
- If the question says your own field names, think a blueprint, because standard output has fixed fields.

### Remember

- Document defaults: page and element, Markdown.
- Image defaults: summary and text.
- Audio labels: 30 speakers, two channels.

> **Trap:** A missing detection is often a setting. Logos and topic summaries are off until you turn them on.
