---
title: "Media formats, upload links and time codes"
level: professional
order: 35
facts:
  - id: image-formats
    text: "A Converse image block accepts png, jpeg, gif and webp."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ImageBlock.html
  - id: document-formats
    text: "A Converse document block accepts pdf, csv, doc, docx, xls, xlsx, html, txt and md."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_DocumentBlock.html
  - id: sdk-bytes
    text: "In Converse image and document blocks, raw bytes must be base64 encoded in the HTTP request, but an AWS SDK does that for you."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: word-times
    text: "Amazon Transcribe gives a timestamp and a confidence score for each word of a transcript."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/how-it-works.html
  - id: text-times
    text: "Amazon Rekognition returns text found in a video sorted by time, in milliseconds from the start of the video."
    source: https://docs.aws.amazon.com/rekognition/latest/dg/text-detecting-video-procedure.html
  - id: chapters
    text: "Bedrock Data Automation splits a video into chapters with a start and end timestamp and a summary for each one."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-ouput-video.html
  - id: presigned
    text: "An S3 presigned URL gives time-limited access to an object without a change to the bucket policy, and it can be used again until it expires."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
  - id: presigned-role
    text: "A presigned URL signed with IAM role credentials stops working when the role session ends, even if a longer expiry was set."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
cards:
  - id: genai-application-integration-063
    q: "Phone photos in HEIC format fail when an application sends them to a model through the Amazon Bedrock Converse API. What is missing?"
    a: "A **conversion** to png, jpeg, gif or webp.\nHEIC and TIFF are not accepted image formats."
    facts: [image-formats]
  - id: genai-application-integration-064
    q: "Must an application turn a Word file or a spreadsheet into images before it sends it through the Amazon Bedrock Converse API?"
    a: "No. Send it as a **document block**, which accepts doc, docx, xls, xlsx, pdf and others.\nConversion is for formats outside that list."
    trap: true
    facts: [document-formats]
  - id: genai-application-integration-065
    q: "A developer base64-encodes an image and passes the string to the Amazon Bedrock Converse API through an AWS SDK, and the model cannot read it. Why?"
    a: "The SDK already encodes the data, so it was **encoded twice**.\nPass raw bytes. Encode only when you build the HTTP request yourself."
    trap: true
    facts: [sdk-bytes]
  - id: genai-application-integration-066
    q: "Speech, on-screen text and scenes of a video must be searchable together. What lets results from Amazon Transcribe and Amazon Rekognition be joined?"
    a: "Their **timestamps**.\nWords and text detections both carry a time, so they can be placed on one time line."
    facts: [word-times, text-times]
  - id: genai-application-integration-067
    q: "A video is cut into clips before transcription, and search results open the player at the wrong moment. What was stored incorrectly?"
    a: "The time **within the clip**.\nStore the video ID and add the clip's start, so each segment has its offset in the original file."
    trap: true
    facts: [word-times]
  - id: genai-application-integration-068
    q: "Users must upload or view private media in S3 from a chat page, without AWS credentials and without a public bucket. What should the backend return?"
    a: "A **presigned URL** with a short expiry.\nThe object stays private, and large files do not pass through the API."
    facts: [presigned]
  - id: genai-application-integration-069
    q: "A backend signs an S3 presigned URL for 12 hours with its IAM role, and users report that it fails sooner. Why?"
    a: "The URL ends with the **role session** that signed it.\nCreate URLs when they are needed instead of long in advance."
    trap: true
    facts: [presigned-role]
---
Many multimodal failures happen before the model reads anything: a wrong format, data encoded twice, or a time that no longer matches the source. This section covers the details around the model call.

### How it works

1. The browser uploads the file to S3 through a presigned URL.
2. The pipeline checks the type and converts what the model does not accept.
3. The request carries raw bytes when an SDK sends it.
4. For audio and video, each segment is stored with the media ID and its start and end in the original file.
5. Search returns the segment, and the player opens at that time.

| Input | Send as |
|---|---|
| png, jpeg, gif, webp | Image block |
| pdf, Office files, csv, html, txt, md | Document block |
| HEIC, TIFF | Convert first |

### Exam cues

- If the question says a photo format is rejected, think conversion, because Converse takes four image formats.
- If the question says give a user temporary access to one object, think presigned URL, because the bucket policy does not change.
- If the question says open the video at the right moment, think offset in the original file, because clip times start again at zero.
- If the question says combine speech and on-screen text, think a shared time line, because both services return times.

### Remember

- Image blocks: png, jpeg, gif, webp.
- SDK: raw bytes. Your own HTTP request: base64.
- A presigned URL cannot outlive the credentials that signed it.

> **Trap:** Anyone who has a presigned URL can use it until it expires. Keep the time short.
