---
title: Video ingestion and processing
level: associate
order: 10
facts:
  - id: what
    text: Amazon Kinesis Video Streams is a fully managed service that streams live video from devices to AWS for real-time video processing or batch video analytics.
    source: https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/what-is-kinesis-video.html#what-is-kinesis-video
  - id: sources
    text: Kinesis Video Streams captures video from millions of sources such as phones, security cameras, webcams, car cameras and drones, and also non-video time-serialized data such as audio, thermal imagery, depth and RADAR data.
    source: https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/what-is-kinesis-video.html#what-is-kinesis-video
  - id: storage
    text: A Kinesis video stream can store media for a set retention period, encrypts it at rest, and time-indexes it by producer and ingestion timestamps.
    source: https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/what-is-kinesis-video.html#what-is-kinesis-video
  - id: playback
    text: Kinesis Video Streams lets you watch live streams as they arrive, in the console or in your own application.
    source: https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/what-is-kinesis-video.html#what-is-kinesis-video
  - id: rekognition-stream
    text: "Amazon Rekognition Video analyzes live video from Kinesis Video Streams through a stream processor: face search results go to a Kinesis data stream, and label detection results (people, packages, pets) go out as SNS and S3 notifications."
    source: https://docs.aws.amazon.com/rekognition/latest/dg/streaming-video.html#streaming-video
  - id: rekognition-streaming-availability
    text: "Amazon Rekognition Streaming Video became unavailable to new customers on April 30, 2026."
    source: https://docs.aws.amazon.com/rekognition/latest/dg/rekognition-availability-changes.html
  - id: consumers
    text: Consumer applications read media from a Kinesis video stream through its APIs. GetMedia returns archived fragments and continues with new ones as they arrive.
    source: https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/how-it-works-kinesis-video-api-producer-sdk.html
  - id: parallel-consumers
    text: Several independent applications can consume the same Kinesis video stream in parallel.
    source: https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/how-it-works.html
  - id: playback-methods
    text: Players can show a Kinesis video stream through HLS or MPEG-DASH sessions, and GetClip downloads archived media of a time range as an MP4 file.
    source: https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/how-playback.html
  - id: gstreamer
    text: The GStreamer plugin kvssink, part of the C++ producer SDK, sends video from a webcam or an RTSP camera to Kinesis Video Streams.
    source: https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/examples-gstreamer-plugin.html
  - id: connect-audio
    text: Amazon Connect Customer (formerly Amazon Connect) can send customer audio of a contact to a Kinesis video stream, including what is said to an Amazon Lex bot.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/customer-voice-streams.html
  - id: transcoder-closed
    text: "Amazon Elastic Transcoder was shut down on November 13, 2025."
    source: https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html
  - id: mediaconvert
    text: "AWS Elemental MediaConvert is a file-based video processing service that converts media files for broadcast and multiscreen delivery."
    source: https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html
cards:
  - id: kinesis-video-streams-001
    q: Thousands of security cameras must stream live video to AWS, where it is stored for 30 days and analyzed in real time. Which service ingests the video?
    a: "**Amazon Kinesis Video Streams**, which ingests, stores encrypted and time-indexes the media."
    facts: [what, sources, storage]
  - id: kinesis-video-streams-002
    q: Should a team send camera video frames through Amazon Kinesis Data Streams for storage and playback?
    a: "No. Video belongs in Amazon Kinesis Video Streams, which stores, time-indexes and plays back media."
    trap: true
    facts: [what, storage, playback]
  - id: kinesis-video-streams-003
    q: Besides video, what kinds of data can Amazon Kinesis Video Streams ingest?
    a: "Time-serialized media such as audio, thermal imagery, depth data and RADAR data."
    facts: [sources]
  - id: kinesis-video-streams-004
    q: "Security cameras must stream live video to AWS, and unknown people must trigger an alert. Which services fit?"
    a: "Kinesis Video Streams for ingestion and a Rekognition Video stream processor that searches faces against a collection; its results reach a Kinesis data stream, where a consumer can raise the alert."
    facts: [rekognition-stream]

  - id: kinesis-video-streams-005
    q: Existing IP cameras speak RTSP, and their video must reach AWS for playback and analysis. What sends it to Amazon Kinesis Video Streams?
    a: "A producer built with the Kinesis Video Streams SDK, for example its GStreamer plugin `kvssink` next to the cameras.\nIt reads the RTSP source and sends the media to the stream."
    facts: [gstreamer]
  - id: kinesis-video-streams-006
    q: A team stores camera video in Amazon Kinesis Video Streams and looks for the files in its S3 buckets. How should applications read the video?
    a: "Through the service. Use GetMedia for processing, HLS or MPEG-DASH for players and GetClip for an MP4 file.\nThe stream is the store that applications read from."
    trap: true
    facts: [consumers, playback-methods, storage]
  - id: kinesis-video-streams-007
    q: A contact center on Amazon Connect must run its own real-time analysis on what callers say. How can it get the live audio?
    a: "Enable live media streaming in Amazon Connect, which sends the customer audio to Kinesis Video Streams.\nA consumer application reads the stream while the call is in progress."
    facts: [connect-audio, consumers]
  - id: kinesis-video-streams-008
    q: "Which AWS service converts stored video files now that Amazon Elastic Transcoder is shut down?"
    a: "AWS Elemental MediaConvert.\nIt works on files. Amazon Kinesis Video Streams takes live video from devices."
    facts: [transcoder-closed, mediaconvert, what]
---
Amazon Kinesis Video Streams is the video member of the Kinesis family. Kinesis Data Streams carries records; Kinesis Video Streams carries media from cameras and sensors, keeps it, and lets you play it back or process it.

### How it works

1. Devices run a producer that sends media to a Kinesis video stream. For RTSP cameras, the GStreamer plugin `kvssink` can be that producer. Amazon Connect can also send customer audio.
2. The stream stores media for the retention period, encrypted and time-indexed.
3. Viewers watch live in the console or your app; consumer apps on EC2 or other services process it in real time or in batch.
4. Applications read media with the service APIs, and players use HLS or MPEG-DASH. GetClip returns an MP4 file for a time range.

### Exam cues

- If the question says use Rekognition Streaming Video in a new account, check feature availability, because it became unavailable to new customers on April 30, 2026.
- If the question says stream live video from cameras, drones or phones to AWS, think Amazon Kinesis Video Streams.
- If the question says RTSP or GStreamer, think Kinesis Video Streams, because its producer SDK has a GStreamer plugin.
- If the question says live audio of contact center calls, think Amazon Connect streaming to Kinesis Video Streams, because the service also carries audio.
- If the question says clickstream, logs or IoT records, think Kinesis Data Streams or Amazon Data Firehose instead.

### Remember

- Video plus other time-serialized media (audio, thermal, depth, RADAR).
- Encrypted at rest, time-indexed, retention period you choose.
- Read stored media through the service: GetMedia, HLS, MPEG-DASH or GetClip.

> **Trap:** "Kinesis" alone is not enough. Records go to Kinesis Data Streams; media goes to Kinesis Video Streams.
