---
title: Video jobs, face collections and moderation confidence
level: associate
order: 20
facts:
  - id: video-async
    text: Rekognition Video analyzes videos stored in Amazon S3 asynchronously; a Start operation such as StartLabelDetection or StartFaceSearch returns a JobId instead of results.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html
  - id: video-sns
    text: When a video job finishes, Rekognition Video publishes its completion status to the Amazon SNS topic named in the request's NotificationChannel, using an IAM service role allowed to publish there.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html#api-video-start
  - id: video-same-region
    text: The SNS topic for Rekognition Video notifications must be in the same AWS Region as the Rekognition Video endpoint being called.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html#api-video-start
  - id: video-consumers
    text: A Lambda function or an SQS queue subscribed to the SNS topic can receive the completion status; AWS advises against polling the Get operation, which Rekognition throttles.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html#api-video-get-status
  - id: video-get
    text: After a SUCCEEDED status, a Get operation such as GetLabelDetection or GetFaceSearch takes the JobId and returns paginated results, which Rekognition keeps for 7 days.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html#api-video-get
  - id: video-token
    text: Repeating a Start call with the same ClientRequestToken and inputs within 7 days returns the same JobId without running the job again.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/api-video.html#api-video-start
  - id: collection-vectors
    text: A Rekognition face collection stores face vectors, mathematical representations of faces, and does not store the face images themselves.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/collections.html
  - id: index-faces
    text: IndexFaces detects faces in an image and stores their vectors in a collection created with CreateCollection.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/collections.html
  - id: face-search-video
    text: StartFaceSearch compares people detected in a stored video with faces already indexed into a collection; streaming video uses a stream processor instead.
    source: https://docs.aws.amazon.com/rekognition/latest/dg/procedure-person-search-videos.html
  - id: moderation-confidence
    text: "In a Rekognition DetectModerationLabels request, MinConfidence sets the lowest confidence a label must have to be returned; each returned label carries its confidence, from 0 to 100."
    source: https://docs.aws.amazon.com/rekognition/latest/dg/procedure-moderate-images.html
  - id: face-attributes
    text: "DetectFaces returns the location, pose and quality of each face by default; attributes such as Emotions, EyesOpen and EyeDirection (pitch and yaw of the gaze) must be requested."
    source: https://docs.aws.amazon.com/rekognition/latest/APIReference/API_DetectFaces.html
  - id: detect-versus-match
    text: "Face detection tells whether and where there is a face; face comparison tells whether a face matches another face."
    source: https://docs.aws.amazon.com/rekognition/latest/dg/face-feature-differences.html
  - id: search-by-image
    text: "SearchFacesByImage finds the faces in a collection that match the largest face in a supplied image."
    source: https://docs.aws.amazon.com/rekognition/latest/dg/search-face-with-image-procedure.html
cards:
  - id: rekognition-012
    q: An application starts Rekognition Video label detection on an S3 video. How does it learn that results are ready?
    a: Rekognition Video publishes the job's completion status to the SNS topic in NotificationChannel; a subscribed Lambda function or SQS queue picks it up.
    facts: [video-async, video-sns, video-consumers]
  - id: rekognition-013
    q: A developer polls GetLabelDetection in a loop to see when a video job ends. What does AWS recommend instead?
    a: Subscribe a Lambda function or an SQS queue to the job's SNS topic. Rekognition throttles frequent Get calls.
    trap: true
    facts: [video-consumers]
  - id: rekognition-014
    q: "How does Rekognition Video find people from a face collection in a video stored in S3?"
    a: "Index their faces with IndexFaces first, then start StartFaceSearch on the video and call GetFaceSearch after the SNS completion message."
    facts: [index-faces, face-search-video, video-sns]
  - id: rekognition-015
    q: After indexing employee photos into a Rekognition collection, can the team retrieve the original images from the collection?
    a: No. A collection keeps face vectors, not images, so the photos must be stored elsewhere, such as in S3.
    trap: true
    facts: [collection-vectors]
  - id: rekognition-016
    q: Rekognition Video never publishes to the team's SNS topic. The topic is in another Region from the Rekognition endpoint. What is wrong?
    a: The SNS topic must be in the same Region as the Rekognition Video endpoint, and the role in NotificationChannel must be allowed to publish to it.
    facts: [video-same-region, video-sns]
  - id: rekognition-017
    q: A retry sends StartLabelDetection again with the same ClientRequestToken and inputs. Does the video get analyzed twice?
    a: No. Within 7 days the call returns the same JobId and the job does not run again.
    facts: [video-token]
  - id: rekognition-018
    q: "Amazon Rekognition moderation returns too many doubtful labels for harmless photos. Which request setting reduces them?"
    a: "Raise `MinConfidence`.\nRekognition then returns only labels at or above that confidence."
    facts: [moderation-confidence]
  - id: rekognition-019
    q: "An application must check in photos whether a person looks at the camera. Which Amazon Rekognition call and attribute help?"
    a: "`DetectFaces` with the **EyeDirection** attribute, which gives pitch and yaw of the gaze.\nIt is not in the default response, so request it."
    facts: [face-attributes]
  - id: rekognition-020
    q: "An access gate takes one photo and must find out which registered employee it shows. Is Amazon Rekognition DetectFaces enough?"
    a: "No. DetectFaces finds a face but does not say **who** it is.\nUse `SearchFacesByImage` on a collection of indexed employee faces."
    trap: true
    facts: [detect-versus-match, search-by-image, index-faces]
  - id: rekognition-021
    q: "A photo sent to Amazon Rekognition SearchFacesByImage shows three people. Whose face is searched?"
    a: "Only the **largest face** in the image.\nTo search for the others, send a cropped image of each face."
    trap: true
    facts: [search-by-image]
---
Rekognition Video works on stored videos as background jobs: you start a job, wait for an SNS event, then fetch the results. Face collections add search for known people. For still images, detection describes a face and a collection search tells whose it is. A moderation request can set the lowest confidence it accepts.

### How it works

1. Call a Start operation (for example `StartLabelDetection` or `StartFaceSearch`) with the S3 video and a `NotificationChannel` (SNS topic plus a role that can publish to it). It returns a `JobId`.
2. When the job ends, Rekognition Video publishes the status to that SNS topic, which must be in the same Region.
3. A Lambda function or SQS queue subscribed to the topic receives the status.
4. On `SUCCEEDED`, call the matching Get operation with the `JobId` and page through the results, kept for 7 days.
5. For face search, first create a collection and run `IndexFaces` on photos of the known people. The collection keeps face vectors only.

### Exam cues

- If the question says process a stored video and react when analysis finishes, think a Start operation with SNS notification, because Rekognition Video is asynchronous.
- If the question says find known people in recorded video, think `IndexFaces` into a collection then `StartFaceSearch`, because the search compares video faces with indexed ones.
- If the question says keep the original face photos, think S3 or another store, because collections hold vectors only.
- If the question says ignore doubtful moderation labels, think `MinConfidence` in `DetectModerationLabels`, because labels below it are not returned.
- If the question says emotions, open eyes or gaze, think `DetectFaces` with those attributes, because the default response leaves them out.
- If the question says who is in the photo, think `SearchFacesByImage` on a collection, because detection alone does not identify anyone.

### Remember

- Results stay available for 7 days after the job.
- A repeated `ClientRequestToken` within 7 days returns the same `JobId`.
- Polling Get operations gets throttled; use the SNS completion event.
- Each moderation label carries a confidence from 0 to 100.
- `SearchFacesByImage` uses the largest face only.

> **Trap:** A face collection is not a photo store. It keeps mathematical face vectors, not images.
