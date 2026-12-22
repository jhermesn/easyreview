---
title: Packages, layers and extensions
level: associate
order: 15
revised:
  - date: 2026-12-17
    note: "Clarified the runtime interface client requirement for Go and Rust executables."
    cards: []
  - date: 2026-12-17
    note: The console code editor works for .zip functions under 50 MB unzipped, not 3 MB.
    cards: []
  - date: 2026-12-22
    note: A Lambda layer is a parent resource for layer versions, and must be created before publishing new versions.
    cards: []
facts:
  - id: package-types
    text: A Lambda function's code ships either as a .zip file archive or as a container image, and the package type of an existing function can't be changed; a new function is needed.
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-package.html
  - id: zip-upload
    text: A .zip archive up to 50 MB can be uploaded directly through the console, API or SDKs; a larger archive is uploaded from Amazon S3.
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html#function-configuration-deployment-and-execution
  - id: zip-unzipped
    text: The unzipped contents of a .zip deployment, including all layers and custom runtimes, can't exceed 250 MB.
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html#function-configuration-deployment-and-execution
  - id: image-size
    text: A container image function can be up to 10 GB uncompressed, counting all image layers, and the images are stored in Amazon ECR.
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html#function-configuration-deployment-and-execution
  - id: editor-limit
    text: The Lambda console editor supports ZIP functions using Python, Node.js, or Ruby when the unzipped package is smaller than 50 MB.
    source: https://docs.aws.amazon.com/lambda/latest/dg/nodejs-package.html
  - id: cfn-code
    text: In CloudFormation, a .zip function points its Code property at an S3 bucket and key; Node.js and Python functions can also use inline code.
    source: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-package.html#configuration-function-cloudformation
  - id: layer-what
    text: A Lambda layer is a parent resource for versions packaged as .zip archives of extra code or data, such as libraries, a custom runtime or configuration files. Create the layer before publishing versions.
    source: https://docs.aws.amazon.com/lambda/latest/dg/chapter-layers.html
  - id: layer-why
    text: Layers keep deployment packages small, let dependencies be updated apart from function code, share the same dependencies across functions and can pin an SDK version.
    source: https://docs.aws.amazon.com/lambda/latest/dg/chapter-layers.html
  - id: layer-opt
    text: Lambda extracts layer contents into /opt in the execution environment, where each native runtime looks for libraries in known paths.
    source: https://docs.aws.amazon.com/lambda/latest/dg/chapter-layers.html
  - id: layer-limits
    text: A function can use up to five layers, and only .zip functions can use them; a container image function bundles its dependencies in the image.
    source: https://docs.aws.amazon.com/lambda/latest/dg/chapter-layers.html
  - id: layer-versions
    text: Each layer version is an immutable snapshot with its own ARN, and a function references one exact layer version.
    source: https://docs.aws.amazon.com/lambda/latest/dg/chapter-layers.html#lambda-layer-versions
  - id: layer-go
    text: AWS advises against layers for Go and Rust functions, whose single executable should include its dependencies to avoid slower cold starts.
    source: https://docs.aws.amazon.com/lambda/latest/dg/chapter-layers.html
  - id: ext-what
    text: Lambda extensions connect functions to monitoring, observability, security and governance tools; external extensions run as separate processes that can keep running after the invocation, and internal extensions run inside the runtime process.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-extensions.html
  - id: ext-layer
    text: Extensions are usually added as layers; Lambda starts each executable it finds in /opt/extensions/ during the Init phase.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-extensions.html#using-extensions-env
  - id: ext-impact
    text: Extensions count toward the 250 MB unzipped limit, share the function's CPU, memory and permissions, are billed for their run time, and a slow extension init adds invocation latency.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-extensions.html#using-extensions-reg
  - id: node-dependencies
    text: "Node.js dependencies absent from the runtime can be packaged with the handler or supplied in a Lambda layer."
    source: https://docs.aws.amazon.com/lambda/latest/dg/nodejs-package.html
  - id: rust-runtime
    text: "Go and Rust Lambda functions can run as native executables on an OS-only runtime; the executable must include a runtime interface client to retrieve invocations and call the handler."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtimes-provided-native
  - id: custom-runtime-loop
    text: "A Lambda custom runtime initializes, gets events through the Runtime API, calls the handler, and posts the result or error."
    source: https://docs.aws.amazon.com/lambda/latest/dg/runtimes-custom.html
  - id: custom-bootstrap
    text: "For an OS-only Lambda runtime, an executable named bootstrap starts the custom runtime from the deployment package or a layer."
    source: https://docs.aws.amazon.com/lambda/latest/dg/runtimes-custom.html
  - id: ruby-runtime
    text: "Lambda offers managed runtimes for Ruby functions."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-ruby.html
  - id: minimal-package
    text: "AWS recommends keeping a Lambda deployment package to runtime necessities to reduce download and unpacking time."
    source: https://docs.aws.amazon.com/lambda/latest/dg/nodejs-handler.html
  - id: cfn-zipfile-inline
    text: "CloudFormation Code.ZipFile holds inline Node.js or Python source code; S3Bucket and S3Key identify an S3 deployment package."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-lambda-function-code.html
cards:
  - id: lambda-114
    q: A Python function's .zip archive is 120 MB because of its libraries. How can the developer deploy it?
    a: Upload the archive from Amazon S3, since direct uploads stop at 50 MB. Moving libraries into a layer can also shrink the package.
    facts: [zip-upload, layer-why]
  - id: lambda-115
    q: A function needs a 3 GB machine learning library set, beyond the .zip limit. What packaging fits?
    a: A container image, which can be up to 10 GB uncompressed. A .zip with layers stops at 250 MB unzipped.
    facts: [image-size, zip-unzipped]
  - id: lambda-116
    q: Ten functions use the same internal library. How can the team update it once without repackaging every function?
    a: Put the library in a Lambda layer and add it to the functions, then publish a new layer version and point the functions at it.
    facts: [layer-why, layer-versions]
  - id: lambda-117
    q: Can a Lambda function packaged as a container image add Lambda layers?
    a: No. Layers work only with .zip functions; a container image includes its dependencies in the image.
    trap: true
    facts: [layer-limits]
  - id: lambda-118
    q: What is the most layers one function can use, and where does Lambda put their contents?
    a: Five layers, extracted into /opt.
    facts: [layer-limits, layer-opt]
  - id: lambda-119
    q: A team wants to switch an existing .zip function to a container image. Can they change its package type?
    a: No. Create a new function with the container image package type.
    trap: true
    facts: [package-types]
  - id: lambda-120
    q: A team wants a monitoring agent to collect telemetry from its Lambda functions as a separate process. What should they add?
    a: An external Lambda extension, usually delivered as a layer.
    facts: [ext-what, ext-layer]
  - id: lambda-121
    q: After adding an extension, invocations got slower and duration rose. Why?
    a: Extensions share the function's resources and are billed for their run time, and Lambda waits for each extension to finish init.
    facts: [ext-impact]
  - id: lambda-125
    q: "How can a Node.js Lambda ZIP deployment supply a library missing from the runtime?"
    a: "Include the installed library with the handler in the ZIP, or provide it in a layer."
    facts: [node-dependencies]
  - id: lambda-126
    q: "How can AWS Lambda run a Rust function?"
    a: "Use an OS-only runtime and the Rust runtime client."
    facts: [rust-runtime]
  - id: lambda-127
    q: "What does a Lambda custom runtime do with an event?"
    a: "It retrieves the event through the Runtime API, invokes the handler, and posts the result or error."
    facts: [custom-runtime-loop]
  - id: lambda-128
    q: "What executable starts a custom runtime on a Lambda OS-only runtime?"
    a: "An executable named bootstrap in the package or a layer."
    facts: [custom-bootstrap]
  - id: lambda-129
    q: "Can an AWS Lambda function use a managed Ruby runtime?"
    a: "Yes. Lambda provides managed Ruby runtimes."
    facts: [ruby-runtime]
  - id: lambda-130
    q: "How can a Node.js Lambda deployment package reduce initialization work?"
    a: "Keep only the runtime necessities in the package, reducing download and unpacking."
    facts: [minimal-package]
  - id: lambda-131
    q: "What does Code.ZipFile contain in an AWS CloudFormation Lambda function?"
    a: "Inline Node.js or Python source. Use S3Bucket and S3Key for a package in S3."
    facts: [cfn-zipfile-inline]
  - id: lambda-157
    q: "What must a Go or Rust executable include when deployed to an AWS Lambda OS-only runtime?"
    a: "A runtime interface client. It retrieves invocations through the Lambda Runtime API and calls the handler."
    facts: [rust-runtime]
---
Lambda code ships as a .zip archive or as a container image. Layers and extensions add shared libraries and tools to .zip functions without copying them into every package.

| | .zip archive | Container image |
|---|---|---|
| Size | 50 MB direct upload, larger from S3; 250 MB unzipped with layers | Up to 10 GB, stored in ECR |
| Layers | Up to five | Not supported; put everything in the image |

### How it works

1. Choose the package type when you create the function; it can't change later.
2. Create a layer, package libraries, a custom runtime or configuration as a .zip, and publish a layer version, an immutable snapshot with its own ARN.
3. Add that exact layer version to each function. Lambda extracts it into `/opt`, where the runtime finds it.
4. For an extension, add it (usually as a layer). During Init, Lambda starts every executable in `/opt/extensions/` before the function runs.

For Go or Rust, package a native executable with a runtime interface client. An OS-only runtime supplies the operating system; the client connects the executable to the Lambda Runtime API.

### Exam cues
- If the question says a Node.js Lambda ZIP cannot import a library, think installed dependencies in the package or a layer, because the runtime may not include the library.
- If the question says a Rust function needs a Lambda runtime, think an OS-only runtime and the Rust runtime client, because the client handles the runtime interface.
- If the question says a Lambda language needs its own runtime, think a custom runtime, because it exchanges events and results through the Runtime API.
- If the question says an OS-only Lambda runtime cannot start, think the bootstrap executable, because Lambda looks for it in the package and layers.
- If the question says a Ruby Lambda function needs a runtime, think a managed Ruby runtime, because Lambda provides one.
- If the question says Lambda initialization includes unnecessary package downloads, think removing unused dependencies, because smaller packages take less time to download and unpack.
- If the question says a CloudFormation Lambda template uses inline source, think Code.ZipFile, because S3 package locations use separate properties.
- If the question says the package is too big for direct upload, think upload from S3, because direct uploads stop at 50 MB.
- If the question says the same dependencies in many functions, think layers, because one layer version can be shared and updated apart from the code.
- If the question says dependencies over 250 MB, think container image, because images go up to 10 GB.
- If the question says plug a third-party monitoring agent into Lambda, think extensions, because they run beside the function in its environment.

### Remember

- Go and Rust executables on OS-only runtimes need a runtime interface client.
- Five layers at most per function; Go and Rust functions should keep dependencies in the executable.
- Extensions share the function's CPU, memory and permissions and are billed for their run time.

> **Trap:** Container image functions can't use layers.
