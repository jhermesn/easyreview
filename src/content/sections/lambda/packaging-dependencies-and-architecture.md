---
title: "Dependencies, images, architecture and file mounts"
level: associate
order: 35
facts:
  - id: sdk-in-runtime
    text: "The Lambda Node.js, Python and Ruby managed runtimes include a version of the AWS SDK, which Lambda updates periodically; AWS still recommends packaging the SDK modules your code uses with their dependencies."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html
  - id: python-layer-path
    text: "In a Lambda layer for Python, pip packages go in a top-level directory named python/ inside the .zip archive."
    source: https://docs.aws.amazon.com/lambda/latest/dg/python-layers.html
  - id: deleted-layer-version
    text: "A deleted Lambda layer version can't be viewed or added to functions, but Lambda keeps a copy of it until no function refers to it, so existing functions don't break."
    source: https://docs.aws.amazon.com/lambda/latest/api/API_DeleteLayerVersion.html
  - id: arm64-graviton
    text: "A Lambda function on the arm64 architecture runs on AWS Graviton processors and can get significantly better price performance than the same function on x86_64."
    source: https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html
  - id: architecture-match
    text: "Before a Lambda function changes architecture, each of its layers and extensions must be checked for compatibility with the new one, and an incompatible layer version must be replaced."
    source: https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html
  - id: image-tag-digest
    text: "Lambda resolves a container image tag to a digest, so pushing a new image under the same Amazon ECR tag doesn't change the function until update-function-code runs."
    source: https://docs.aws.amazon.com/lambda/latest/dg/python-image.html
  - id: file-mounts
    text: "A Lambda function can mount either an Amazon EFS file system or an Amazon S3 Files file system, but not both."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html
  - id: efs-access-point-mount
    text: "Lambda can mount an Amazon EFS file system to a local directory; the function connects to the file system through an EFS access point."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem-efs.html
  - id: ebs-ec2-only
    text: "An Amazon EBS volume is a block storage device that attaches to an Amazon EC2 instance."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html
  - id: extension-shutdown-event
    text: "Before Lambda removes an execution environment, it sends a Shutdown event to each registered external extension, which can use that time for final cleanup."
    source: https://docs.aws.amazon.com/lambda/latest/dg/runtimes-extensions-api.html
  - id: internal-extension-no-shutdown
    text: "A Lambda internal extension is started and stopped by the runtime process and can't register for the Shutdown event."
    source: https://docs.aws.amazon.com/lambda/latest/dg/runtimes-extensions-api.html
cards:
  - id: lambda-207
    q: "A Python AWS Lambda function works without packaging Boto3. Why does AWS still recommend including the SDK in the deployment package or a layer?"
    a: "To keep control of the version. The runtime includes an AWS SDK, but Lambda updates it over time."
    facts: [sdk-in-runtime]
  - id: lambda-208
    q: "An AWS Lambda layer holds a pip package, but the Python function can't import it. How should the layer .zip archive be laid out?"
    a: "Put the packages under a top-level `python/` directory in the archive."
    facts: [python-layer-path]
  - id: lambda-209
    q: "A team deletes an AWS Lambda layer version that a production function still uses. What happens to the function?"
    a: "It keeps working. Lambda keeps a copy of the version until no function refers to it.\nThe deleted version can't be viewed or added to functions any more."
    trap: true
    facts: [deleted-layer-version]
  - id: lambda-210
    q: "An AWS Lambda function should get better price performance without a rewrite. Which setting should be tried, and what must be checked first?"
    a: "The `arm64` architecture, which runs on AWS Graviton processors.\nCheck that every layer and extension is compatible with arm64 first."
    facts: [arm64-graviton, architecture-match]
  - id: lambda-211
    q: "A new image is pushed to Amazon ECR under the tag that an AWS Lambda function was deployed with, but the function still runs the old code. Why?"
    a: "Lambda resolved the tag to an image digest, and it doesn't follow the tag afterwards.\nRun `update-function-code` to deploy the new image, even when the tag is the same."
    trap: true
    facts: [image-tag-digest]
  - id: lambda-212
    q: "AWS Lambda functions need the same large set of files at a local path. Which two kinds of file system can a function mount?"
    a: "Amazon EFS (through an access point) or Amazon S3 Files, one or the other.\nLambda cannot mount an Amazon EBS volume, which attaches to an EC2 instance."
    facts: [file-mounts, efs-access-point-mount, ebs-ec2-only]
  - id: lambda-213
    q: "A telemetry agent must flush its buffer before an AWS Lambda execution environment ends. Should it be an internal or an external extension?"
    a: "An external extension. Lambda sends it a Shutdown event and gives it time for cleanup.\nAn internal extension can't register for that event."
    facts: [extension-shutdown-event, internal-extension-no-shutdown]
---
A Lambda function needs its libraries, native binaries and large files in a form that its runtime can load. This section covers where dependencies go, what happens when an image or a layer changes, and which storage a function can mount.

Ask three questions: is the library in a path the runtime searches, is it built for the function's architecture, and does the function already point at the new version?

### How it works

1. Package the handler with the libraries it uses, including the AWS SDK modules. The SDK in the runtime is convenient, but Lambda updates it on its own schedule.
2. Put shared libraries in a layer. A Python layer keeps its packages under `python/`. Deleting a layer version blocks new use, but functions that already refer to it keep running.
3. Choose the architecture. `arm64` runs on AWS Graviton processors and can give better price performance, provided that every layer and extension supports it.
4. For a container image, push the new image and then run `update-function-code`. The function is tied to a digest, not to the tag.
5. For shared files, mount Amazon EFS through an access point, or Amazon S3 Files. A function can use one of the two.
6. Use an external extension for work that must finish at shutdown. Lambda sends it a Shutdown event before it removes the environment.

### Exam cues

- If the question says a Python layer is attached but the import fails, think the `python/` directory, because pip packages belong in that top-level folder.
- If the question says better price performance with few changes, think `arm64`, because Graviton-based functions can beat x86_64 on it.
- If the question says a retagged image has no effect, think `update-function-code`, because the function points at the digest.
- If the question says shared files for a function, think Amazon EFS or S3 Files, because EBS volumes attach to EC2 instances.
- If the question says flush data when the environment ends, think an external extension, because it receives the Shutdown event.

### Remember

- Python layer packages: `python/`.
- A deleted layer version stays available to the functions that already use it.
- File mounts: Amazon EFS or Amazon S3 Files, not both, and never EBS.
- Internal extensions can't register for the Shutdown event.

> **Trap:** Moving an image tag in Amazon ECR does not deploy anything to Lambda. The function keeps the digest it was deployed with.
