---
title: Video on demand delivery
level: associate
order: 170
facts:
  - id: video-chain
    text: "A video on demand setup keeps the source and transcoded files in Amazon S3, uses an encoder such as AWS Elemental MediaConvert to create streaming formats, and delivers them with CloudFront."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/on-demand-video.html
  - id: video-packaging
    text: "An encoder must package video before CloudFront can distribute it for streaming. Packaging creates the segments and the manifest files, in formats such as HLS, MPEG DASH, Smooth Streaming and CMAF."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/on-demand-streaming-video.html
  - id: video-segments
    text: "Converting to HLS splits a video into short segments and creates a manifest file, and players open the manifest URL through CloudFront."
    source: https://aws.amazon.com/cloudfront/streaming/
  - id: video-streaming
    text: "Segmented streaming starts sooner and seeks faster than downloading a whole file, and only what the viewer watches is transferred."
    source: https://aws.amazon.com/cloudfront/streaming/
  - id: video-abr
    text: "A MediaConvert job can produce the same video in several resolutions and bitrates, and adaptive bitrate streaming then follows the bandwidth of each viewer."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/on-demand-video.html
  - id: video-queues
    text: "MediaConvert jobs run in queues, by default in an on-demand queue that needs no setup and charges by the features used."
    source: https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html
  - id: video-reserved
    text: "A reserved MediaConvert queue is paid for in full whether used or not, has a 12-month commitment and does not scale automatically."
    source: https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html
  - id: video-events
    text: "MediaConvert sends job status events to EventBridge, so a rule can start a Lambda function when a job completes; each event is delivered at least once."
    source: https://docs.aws.amazon.com/mediaconvert/latest/ug/eventbridge_events.html
  - id: video-live
    text: "For live video, AWS Elemental MediaLive encodes the stream in real time, AWS Elemental MediaPackage can package it for different device types, and CloudFront delivers it."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/live-streaming.html
cards:
  - id: cloudfront-160
    q: "Viewers wait for a large MP4 on S3 to download before playback, and skipping ahead is slow. What do you change?"
    a: "Convert it to a segmented format such as **HLS** with MediaConvert and serve it through CloudFront.\nPlayers fetch short segments listed in a manifest."
    facts: [video-chain, video-segments, video-streaming]
  - id: cloudfront-161
    q: "A Lambda function must publish a video as soon as its AWS Elemental MediaConvert job ends. How is it started without polling?"
    a: "With an **EventBridge** rule for the job status event, with the Lambda function as target.\nMake it idempotent, because the event can arrive more than once."
    facts: [video-events]
  - id: cloudfront-162
    q: "A company converts a few videos in unpredictable bursts with AWS Elemental MediaConvert. Does a reserved queue save money?"
    a: "Not likely. A reserved queue is paid for in full for 12 months, even when idle, and does not scale automatically.\nAn **on-demand** queue charges for what the jobs use."
    trap: true
    facts: [video-reserved, video-queues]
  - id: cloudfront-163
    q: "Viewers on slow mobile networks see a video stop to buffer. What should its MediaConvert job produce?"
    a: "Several resolutions and bitrates for **adaptive bitrate** streaming.\nThe quality then follows the bandwidth of each viewer."
    facts: [video-abr]
  - id: cloudfront-164
    q: "A team puts Amazon CloudFront in front of an S3 bucket of MP4 files and expects viewers to receive HLS segments. What is missing?"
    a: "An **encoder**, such as AWS Elemental MediaConvert.\nIt must create the segments and the manifest first. CloudFront then distributes them."
    trap: true
    facts: [video-packaging, video-chain]
  - id: cloudfront-165
    q: "A company will stream a live event through Amazon CloudFront to several device types. Which AWS media services prepare the stream, and why not MediaConvert?"
    a: "**MediaLive** encodes the stream in real time and **MediaPackage** packages it for the devices.\nMediaConvert transcodes stored files, so it fits video on demand."
    facts: [video-live, video-chain]
---
Video on demand means that viewers can play a stored video at any time. CloudFront caches and delivers the files, but another service must first turn the source video into a streaming format.

### How it works

1. Store the source video in Amazon S3.
2. Run an AWS Elemental MediaConvert job. It writes short segments, a manifest that lists them, and, if you ask for it, several resolutions and bitrates.
3. An EventBridge rule on the job status starts the next step, such as a Lambda function that publishes the video.
4. Serve the output bucket through a CloudFront distribution and give the player the URL of the manifest.

| Need | Choice |
|---|---|
| Convert stored video files | MediaConvert |
| Encode a live stream in real time | MediaLive |
| Package a live stream for several device types | MediaPackage |
| Deliver to viewers | CloudFront |

### Exam cues

- If the question says video must start faster and seek quickly, think HLS segments with a manifest behind CloudFront, because the player does not download the whole file.
- If the question says viewers have different network speeds, think adaptive bitrate outputs from MediaConvert, because the quality follows the bandwidth of each viewer.
- If the question says act when video conversion finishes, think an EventBridge rule on the MediaConvert job status, because no polling is needed.
- If the question says a live event, think MediaLive, because it encodes in real time.

### Remember

- Packaging formats: HLS, MPEG DASH, Smooth Streaming and CMAF.
- MediaConvert uses an on-demand queue by default. A reserved queue has a 12-month commitment and does not scale automatically.
- MediaConvert events reach EventBridge at least once.

> **Trap:** CloudFront does not turn an MP4 file into a stream of segments. An encoder must package the video first.
