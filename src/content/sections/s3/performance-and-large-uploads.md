---
title: Performance and large uploads
level: associate
order: 150
facts:
  - id: prefix-rate
    text: Amazon S3 supports at least 3,500 PUT/COPY/POST/DELETE or 11,000 GET/HEAD requests per second per partitioned prefix, and scales gradually to higher rates as traffic grows, returning temporary 503 Slow Down errors while it scales.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html#optimizing-performance
  - id: prefix-parallel
    text: A prefix is the leading characters of an object key and the forward slash has no special meaning, so folder-like paths alone do not raise the request rate; to spread load, add entropy such as a hash character at the start of key names.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance-design-patterns.html
  - id: rate-change
    text: In November 2026 the Amazon S3 documentation raised the per-prefix GET/HEAD baseline from 5,500 to 11,000 requests per second; the write baseline stays 3,500.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html#optimizing-performance
  - id: slow-down
    text: HTTP 503 Slow Down responses show which prefixes, keys or buckets are being throttled, and the AWS SDKs retry them automatically.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance-guidelines.html#optimizing-performance-guidelines-measure-503
  - id: single-put
    text: A single PUT uploads an object of up to 5 GB; multipart upload handles objects from 5 MB up to 50 TB.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html
  - id: multipart
    text: "Multipart upload sends independent parts in any order or in parallel and lets clients retry interrupted parts; a failed single-request upload requires retrying the whole object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html#mpuoverview
  - id: part-numbers
    text: A multipart upload has three steps (initiate, upload parts, complete), part numbers run from 1 to 10,000, and an unfinished upload never expires until you complete or stop it.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html#mpu-process
  - id: byte-range
    text: A GET with the Range header fetches only part of an object, and concurrent range requests on one object raise aggregate throughput.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance-guidelines.html#optimizing-performance-guidelines-get-range
  - id: ta-what
    text: "S3 Transfer Acceleration routes long-distance transfers through CloudFront edge locations, then sends the data to the S3 bucket over an optimized network path."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html#transfer-acceleration
  - id: ta-when
    text: Transfer Acceleration suits customers uploading to a central bucket from around the world, regular cross-continent transfers of gigabytes to terabytes, and uploads that can't use the available internet bandwidth.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html#transfer-acceleration-why-use
  - id: ta-cost
    text: Transfer Acceleration can add data transfer charges on top of standard S3 pricing.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html#transfer-acceleration
  - id: same-region
    text: Keeping the EC2 instances that use a bucket in the same Region as the bucket reduces latency and data transfer costs.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance-guidelines.html#optimizing-performance-guidelines-combine
  - id: ta-not-accelerated
    text: "When Transfer Acceleration would not speed up a transfer, AWS does not charge the acceleration fee for it."
    source: https://aws.amazon.com/s3/transfer-acceleration/
  - id: cli-sync
    text: "The AWS CLI aws s3 sync command recursively copies new and updated files between a local directory and an S3 prefix, or between two S3 prefixes, including buckets in different Regions."
    source: https://docs.aws.amazon.com/cli/latest/reference/s3/sync.html#description
  - id: select-closed
    text: "S3 Select is no longer available to new customers; existing customers can keep using it."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/selecting-content-from-objects.html
  - id: multipart-guidance
    text: "AWS suggests multipart upload once an object reaches about 100 MB; an upload can have up to 10,000 parts, each 5 MiB to 5 GiB, except that the last part has no minimum size."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html#qfacts
  - id: same-region-free
    text: "S3 data transfer to an EC2 instance in the same AWS Region has no S3 data transfer charge."
    source: https://aws.amazon.com/s3/pricing/
  - id: single-range
    text: "A single S3 GET request cannot retrieve multiple byte ranges."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html
  - id: batch-lambda
    text: "S3 Batch Operations can invoke a Lambda function to perform custom actions on objects in a job manifest."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/batch-ops-invoke-lambda.html
  - id: retry-backoff
    text: "AWS SDKs retry S3 503 errors with exponential backoff; applications without an SDK should implement retries with backoff."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance-design-patterns.html
  - id: select-query
    text: "S3 Select retrieves selected data from an individual object; it is unavailable to new customers."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/selecting-content-from-objects.html
  - id: missing-object-status
    text: "For a missing S3 object in a general purpose bucket, GetObject returns 404 when the caller has s3:ListBucket and 403 when the caller lacks it."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html
  - id: acceleration-name
    text: "An S3 Transfer Acceleration bucket name must be DNS compliant and contain no periods."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html#transfer-acceleration-requirements
  - id: cli-auto-multipart
    text: "The high-level aws s3 commands automatically use multipart upload for large objects."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-services-s3-commands.html#using-s3-commands-before-large
  - id: integrity-algorithms
    text: "Amazon S3 supports checksum algorithms including MD5, SHA and CRC variants to validate transferred object data; a stored checksum can also be requested to check a download."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity-upload.html#using-additional-checksums
cards:
  - id: s3-132
    q: An application writes 20,000 objects per second into a single S3 prefix and gets HTTP 503 Slow Down errors. What design change fixes it?
    a: "Spread the keys across more prefixes, for example with a hash character at the start of each key name.\nEach prefix supports at least 3,500 writes and 11,000 reads per second, and S3 scales per prefix."
    facts: [prefix-rate, prefix-parallel, slow-down]
  - id: s3-133
    q: Users on several continents upload multi-gigabyte files to one S3 bucket in us-east-1 and complain about slow uploads. Which two S3 features help most?
    a: "- **S3 Transfer Acceleration** (edge locations shorten the long-distance path).\n- **Multipart upload** (parallel parts, retry only failed parts)."
    facts: [ta-what, ta-when, multipart]
  - id: s3-134
    q: What is the largest object you can upload to Amazon S3 with one PUT, and with multipart upload?
    a: "5 GB with a single PUT; up to 50 TB with multipart upload."
    facts: [single-put]
  - id: s3-135
    q: An analytics job needs only the first 250 bytes (a header) of millions of large S3 objects. How should it read them?
    a: "Use byte-range GETs (the `Range` header) to fetch only those bytes."
    facts: [byte-range]
  - id: s3-137
    q: "Can S3 Transfer Acceleration add to the bill beyond standard Amazon S3 pricing?"
    a: "Yes. It can add data transfer charges on top of standard S3 pricing."
    facts: [ta-cost]
  - id: s3-138
    q: Does an incomplete S3 multipart upload expire on its own?
    a: "No. Its parts stay until you complete or stop the upload; a lifecycle rule (AbortIncompleteMultipartUpload) can clean them up."
    trap: true
    facts: [part-numbers]
  - id: s3-149
    q: "An S3 Transfer Acceleration upload is no faster than a standard upload. What acceleration fee applies?"
    a: "Nothing for the transfer. Data coming in from the internet has no S3 transfer charge, and the acceleration fee is not charged when the transfer was not accelerated."
    trap: true
    facts: [ta-not-accelerated]
  - id: s3-150
    q: "What is a simple one-time way to copy all objects from one bucket to a bucket in another Region?"
    a: "Run aws s3 sync between the two bucket prefixes. S3 Batch Replication also works when a replication rule is set up."
    facts: [cli-sync]
  - id: s3-164
    q: "From what object size does AWS suggest multipart upload, and how many parts can one upload have?"
    a: "Around 100 MB, with up to 10,000 parts."
    facts: [multipart-guidance]
  - id: s3-224
    q: "Is Amazon S3 data transfer to an EC2 instance in the same Region charged by S3?"
    a: "No S3 data transfer charge applies."
    facts: [same-region-free]
  - id: s3-230
    q: "How can Amazon S3 Batch Operations run custom code for objects in a manifest?"
    a: "Use its Lambda invocation operation."
    facts: [batch-lambda]
  - id: s3-284
    q: "How should an S3 client respond to transient HTTP 503 errors?"
    a: "Retry with exponential backoff. AWS SDKs implement this retry behavior."
    facts: [retry-backoff]
  - id: s3-283
    q: "An S3 client gets a 403 for a missing object in a general purpose bucket. Why might it not get 404?"
    a: "A missing object returns 403 when the caller lacks s3:ListBucket; with that permission it returns 404."
    facts: [missing-object-status]
  - id: s3-324
    q: "Which bucket naming constraint applies to S3 Transfer Acceleration?"
    a: "The bucket name must be DNS compliant and contain no periods."
    facts: [acceleration-name]
  - id: s3-325
    q: "How do high-level AWS CLI s3 commands upload large objects?"
    a: "They automatically use multipart upload."
    facts: [cli-auto-multipart]
  - id: s3-350
    q: "An Amazon S3 client must detect changes to object data during transfer. Which integrity mechanism should it use for uploads and downloads?"
    a: "Object checksums, using a supported algorithm such as MD5, SHA or CRC. Request the stored checksum when validating a download."
    facts: [integrity-algorithms]
  - id: s3-351
    q: "What part sizes can an Amazon S3 multipart upload use, and which part has a different minimum?"
    a: "5 MiB to 5 GiB per part. The final part has no minimum size."
    facts: [multipart-guidance]
  - id: s3-352
    q: "An Amazon S3 upload is interrupted by a network error. How does the retry scope differ between a single PUT and multipart upload?"
    a: "Retry the whole object for a single PUT. With multipart upload, retry only interrupted parts."
    facts: [multipart]
  - id: s3-353
    q: "How does Amazon S3 Transfer Acceleration route data after it reaches a CloudFront edge location?"
    a: "Through an optimized network path to the S3 bucket."
    facts: [ta-what]
revised:
  - date: 2026-12-18
    note: "Upload notes now include multipart part sizes, retry scope, checksum validation and the optimized Transfer Acceleration path."
    cards: []
  - date: 2026-11-21
    note: Amazon S3 now supports at least 11,000 GET/HEAD requests per second per prefix, up from 5,500, and recommends a hash character at the start of key names to spread load.
    cards: [s3-132]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: []
---
Amazon S3 scales per prefix, so performance problems are usually design problems: one hot prefix, single-stream uploads, or long-distance transfers.

### How it works

1. Each partitioned prefix gets its own request capacity; spreading keys across more prefixes lets S3 partition more of them in parallel. The `/` is not special, so add entropy (a hash character) at the start of key names.
2. Large objects go up with multipart upload: initiate, upload parts in parallel, complete. Retry interrupted parts independently; a failed single PUT requires retrying the whole object.
3. Large reads use concurrent byte-range GETs.
4. Distant clients use Transfer Acceleration through CloudFront edge locations, followed by an optimized network path to the bucket.
5. Use object checksums to detect changes during transfers. S3 supports algorithms such as MD5, SHA and CRC; request the stored checksum when checking a download.

| Problem | Fix |
|---|---|
| 503 Slow Down on one prefix | Spread keys across more prefixes |
| Large object, slow or unreliable upload | Multipart upload |
| Need part of an object, or faster reads | Byte-range GETs |
| Clients far from the bucket's Region | S3 Transfer Acceleration |
| Repeated reads from many users | Amazon CloudFront in front of S3 |

### Exam cues

- If the question says retrying a large upload wastes bandwidth, think multipart upload, because only interrupted parts need to be sent again.
- If the question says detect changed object data during transfer, think checksums, because S3 supports integrity validation on upload and download.
- If the question says Transfer Acceleration fails for a dotted bucket name, think a name without periods, because accelerated buckets cannot contain them.
- If the question says a high-level AWS CLI upload is large, think automatic multipart upload, because the CLI selects it for large objects.
- If the question says an S3 GET for a missing key returns 403, think missing `s3:ListBucket`, because that permission affects the response.
- If the question says S3 returns 503, think exponential backoff, because retries allow time for transient errors to clear.
- If the question says query selected data inside one S3 object, think S3 Select for an existing customer, because it does not list the bucket.
- If the question says run custom processing for many S3 objects, think S3 Batch Operations invoking Lambda, because it invokes the function for objects in a manifest.
- If the question says fetch several byte ranges from one S3 object, think separate GET requests, because one GET cannot return multiple ranges.
- If the question says transfer S3 data to EC2 in the same Region, think no S3 data transfer charge, because that transfer is free.
- If the question says high request rate and 503 errors, think more prefixes. Questions written before November 2026 use 5,500 reads per second per prefix.
- If the question says large files from around the world, think Transfer Acceleration plus multipart upload.
- If the question says read only part of each object, think byte-range fetches.

### Remember

- At least 3,500 writes and 11,000 reads per second per prefix (5,500 reads until November 2026).
- Single PUT up to 5 GB; multipart up to 50 TB, parts 1 to 10,000.
- Multipart part sizes: 5 MiB to 5 GiB; the last part has no minimum.
- Stored checksums can be requested to validate downloads.
- Transfer Acceleration can add data transfer charges.

> **Trap:** Abandoned multipart uploads keep their parts until completed or stopped. Add a lifecycle rule that aborts incomplete multipart uploads.
