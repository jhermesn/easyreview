---
title: "Multimodal and document pipelines"
level: professional
order: 30
facts:
  - id: s3-eventbridge
    text: "After EventBridge is turned on for a bucket, S3 sends it the bucket events, and EventBridge rules route them to targets."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html#EventBridge
  - id: textract-async
    text: "Textract asynchronous operations process multipage PDF and TIFF files in S3 and publish completion to an SNS topic."
    source: https://docs.aws.amazon.com/textract/latest/dg/api-async.html#api-async
  - id: textract-confidence
    text: "Textract returns confidence scores; AWS advises a minimum threshold for sensitive uses, discarding or flagging results below it for more human scrutiny."
    source: https://docs.aws.amazon.com/textract/latest/dg/textract-best-practices.html#textract-best-practices
  - id: transcribe
    text: "Amazon Transcribe converts speech to text, from a live stream or from media files in S3."
    source: https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html#what-is
  - id: rekognition
    text: "Amazon Rekognition analyzes images and videos to detect objects, text and unsafe content and to compare faces."
    source: https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html#what-is
  - id: bda-async
    text: "Bedrock Data Automation processes files from S3 with InvokeDataAutomationAsync and writes the results to S3."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-using-api.html#bda-using-api
  - id: images-s3
    text: "In the Converse API, Amazon Nova models accept an S3 URI for media; other models accept only bytes and reject a URI."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html#conversation-inference
  - id: converse-limits
    text: "A Converse message can include up to 20 images of at most 3.75 MB and 8,000 pixels per side, and up to five documents of at most 4.5 MB; a document block needs a text block too."
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Message.html#API_runtime_Message
  - id: video-tokens
    text: "Video length is the main driver of video tokens in Amazon Nova, which samples frames from the video."
    source: https://docs.aws.amazon.com/nova/latest/userguide/modalities-video.html#modalities-video
  - id: image-tokens
    text: "Image token estimates for Amazon Nova grow with image resolution."
    source: https://docs.aws.amazon.com/nova/latest/userguide/modalities-image.html#modalities-image
  - id: map-concurrency
    text: "A Distributed Map state processes large S3 datasets as child workflow executions, and MaxConcurrency limits how many run in parallel."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-map-distributed.html#state-map-distributed
cards:
  - id: genai-application-integration-021
    q: "Files uploaded to S3 must start a Step Functions workflow that branches by file type. How is the upload connected to the workflow?"
    a: "Turn on EventBridge for the bucket and add a rule with the state machine as target."
    facts:
      - s3-eventbridge
  - id: genai-application-integration-022
    q: "A workflow extracts text and tables from long scanned PDFs with Textract. How should it call Textract without a function that polls in a loop?"
    a: "Use the asynchronous operations and react to the completion notice on SNS.\nThe synchronous call is for single pages."
    facts:
      - textract-async
  - id: genai-application-integration-023
    q: "A pipeline must turn call recordings and product photos into input for a model. Which services give a transcript and detected labels?"
    a: "Amazon Transcribe for the speech and Amazon Rekognition for the labels."
    facts:
      - transcribe
      - rekognition
  - id: genai-application-integration-025
    q: "A Converse API request passes a large video as an S3 URI and gets a validation error on a non-Nova model. What is wrong?"
    a: "That model accepts only bytes. In the Converse API an S3 URI works with Amazon Nova."
    trap: true
    facts:
      - images-s3
  - id: genai-application-integration-026
    q: "An application sends many product photos in one Amazon Bedrock Converse message, and the request is rejected. Which limits apply?"
    a: "Up to 20 images per message, each at most 3.75 MB and 8,000 pixels per side.\nSplit the work or resize."
    facts:
      - converse-limits
  - id: genai-application-integration-027
    q: "A multimodal pipeline on Amazon Nova has high token cost for images and video. What should be reduced first?"
    a: "Image resolution and video length, for example by cropping or selecting the needed segment.\nBoth drive the token count."
    facts:
      - image-tokens
      - video-tokens
  - id: genai-application-integration-028
    q: "A summary of a scanned contract must not be based on badly read values. What should the pipeline do after Textract?"
    a: "Compare confidence with a threshold and send low values to human review before the summary step."
    facts:
      - textract-confidence
  - id: genai-application-integration-029
    q: "Thousands of files in S3 go through a model workflow, and the run must not exceed model quotas. What fits?"
    a: "A Step Functions Distributed Map with `MaxConcurrency` set to what the quota allows."
    facts:
      - map-concurrency
---

A document pipeline turns mixed files into structured results. A workflow sends each file type to the service that reads it best, and a model adds meaning where needed.

### How it works

1. An upload to S3 raises an event, and EventBridge starts a Step Functions workflow.
2. A Choice state branches by file type.
3. Each branch extracts content, waiting for asynchronous jobs through a callback or a `.sync` integration instead of polling code.
4. Low-confidence values go to review.
5. A model summarizes or classifies. Results go to S3, and the status to DynamoDB.

| Need | Choose |
| --- | --- |
| Exact text, forms and tables from documents | Textract |
| Speech to text | Transcribe |
| Labels, faces, unsafe content | Rekognition |
| Meaning, description, questions about a picture | Multimodal model |
| Many modalities in one managed call | Bedrock Data Automation |

Small tables can go into the prompt as Markdown or CSV with headings. Query large tables and send only the rows needed.

### Exam cues

- If the question says many files with controlled parallelism, think Distributed Map.
- If the question says multipage scans, think Textract asynchronous operations.
- If the question says one managed service for all media types, think Bedrock Data Automation.
- If the question says uncertain extraction, think a confidence threshold and review.

### Remember

- Converse: 20 images, five documents per message.
- Image: 3.75 MB and 8,000 pixels per side. Document: 4.5 MB.
- A document block needs a text block beside it.

> **Trap:** An S3 URI in Converse is not accepted by every model. Outside Amazon Nova, send the bytes.
