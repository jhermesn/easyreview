---
title: Memory, timeout and SnapStart
level: associate
order: 90
facts:
  - id: memory-range
    text: A Lambda function's memory can be set from 128 MB (the default) to 10,240 MB in 1 MB steps.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html
  - id: memory-cpu
    text: Lambda allocates CPU power in proportion to configured memory, so memory is the main lever for function performance.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html
  - id: timeout
    text: An on-demand Lambda Event Function timeout defaults to 3 seconds and can be set in 1-second steps up to 1,800 seconds (30 minutes).
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
  - id: timeout-change
    text: In November 2026 AWS raised the on-demand Lambda Event Function timeout limit from 900 seconds (15 minutes) to 1,800 seconds (30 minutes).
    source: https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/
  - id: snapstart
    text: Lambda SnapStart can cut cold start latency to under a second by initializing the function when you publish a version and resuming later invocations from a cached snapshot.
    source: https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html#snapstart
  - id: snapstart-runtimes
    text: SnapStart supports Java 11 and later, Python 3.12 and later, and .NET 8 and later managed runtimes.
    source: https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html#snapstart-runtimes
  - id: ephemeral-storage
    text: "Each Lambda execution environment has its own encrypted-at-rest /tmp ephemeral storage, configurable between 512 MB and 10,240 MB."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-ephemeral-storage.html#configuration-ephemeral-storage
  - id: cold-start
    text: "A cold start prepares a new Lambda execution environment and runs initialization code. Lambda can reuse an environment and its /tmp files for later invocations, but applications must not depend on that reuse."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
  - id: init-outside-handler
    text: "AWS recommends creating SDK clients and database connections outside the function handler so later invocations in the same execution environment reuse them."
    source: https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html#function-code
  - id: no-user-state
    text: "Because execution environments are reused, AWS advises against keeping user data or other sensitive information in them between invocations."
    source: https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html#function-code
  - id: timeout-load-test
    text: "AWS recommends load testing a Lambda function to find the best timeout value, and analyzing how long it runs to detect slow dependencies."
    source: https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html
  - id: package-cold-start
    text: "The size of a Lambda function package, including imported libraries, dependencies and layers, affects how long initialization takes."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
  - id: power-tuning-method
    text: "The AWS Lambda Power Tuning tool uses Step Functions to run a function at different memory settings in your account and measure its performance."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html
cards:
  - id: lambda-060
    q: A CPU-bound Lambda function at 512 MB runs slowly, and its memory use is low. Which setting speeds it up?
    a: "Raise the function's **memory**: Lambda gives CPU in proportion to memory (128 MB to 10,240 MB)."
    trap: true
    facts: [memory-cpu, memory-range]
  - id: lambda-061
    q: A batch job takes about 45 minutes per run. Can it run as one on-demand AWS Lambda Event Function invocation?
    a: "No. One on-demand Lambda Event Function invocation is limited to 1,800 seconds (30 minutes), so it cannot run a 45-minute job."
    trap: true
    facts: [timeout, timeout-change]
  - id: lambda-062
    q: A Java Lambda function behind API Gateway has multi-second cold starts. Which Lambda feature reduces them without paying for idle capacity?
    a: "**Lambda SnapStart**, which resumes from a snapshot taken when the version is published (provisioned concurrency also works, at a cost)."
    facts: [snapstart, snapstart-runtimes]
  - id: lambda-063
    q: What are the default and maximum timeout for an on-demand AWS Lambda Event Function?
    a: "Default 3 seconds; maximum 1,800 seconds (30 minutes), raised from 900 seconds in November 2026."
    facts: [timeout, timeout-change]
  - id: lambda-066
    q: "A containerized Lambda function needs 5 GB of scratch space during each run. Does it need EFS?"
    a: "No. Set the function ephemeral storage (/tmp) to at least 5 GB; it goes up to 10,240 MB. EFS is for data that must persist or be shared."
    facts: [ephemeral-storage]
  - id: lambda-075
    q: "An AWS Lambda function caches data in a global variable. Can every invocation rely on that cache?"
    a: "No. Reuse can preserve a local cache, including /tmp files, but a later invocation may use a new execution environment."
    trap: true
    facts: [cold-start]
  - id: lambda-123
    q: "Where should Lambda function code create database connections and SDK clients so later invocations can reuse them?"
    a: "In the function code outside the handler, so later invocations in the same execution environment reuse it."
    facts: [init-outside-handler]
  - id: lambda-124
    q: "Should a function cache one user's data in global variables for the next invocation?"
    a: "No. Environments are reused across invocations, so AWS advises against keeping user data or sensitive state there."
    trap: true
    facts: [no-user-state]
  - id: lambda-155
    q: "Can an AWS Lambda function pass required application state to a later invocation by leaving a file in /tmp?"
    a: "No. Files can survive in a reused environment, but later invocations are not guaranteed to use it. Pass required data explicitly or persist it outside the execution environment."
    facts: [cold-start]
  - id: lambda-201
    q: "An AWS Lambda function normally finishes in 4 seconds, and its timeout is set to the maximum to be safe. How should the timeout be chosen?"
    a: "From load tests that show how long the function really runs, not from the maximum.\nMeasuring the duration also shows problems with a slow dependency."
    trap: true
    facts: [timeout-load-test]
  - id: lambda-202
    q: "An AWS Lambda function imports many libraries that it does not use and has slow cold starts. What should change first?"
    a: "Remove unused libraries and layers.\nThe size of the imported libraries, dependencies and layers affects how long initialization takes."
    facts: [package-cold-start]
  - id: lambda-235
    q: "Which tool finds the right memory setting for an AWS Lambda function by measurement, without trying values by hand?"
    a: "AWS Lambda Power Tuning. It runs the function at several memory settings and measures each one."
    facts: [power-tuning-method]
revised:
  - date: 2026-12-17
    note: SnapStart can reach subsecond startup, but that result is not guaranteed.
    cards: []
  - date: 2026-12-17
    note: "Clarified temporary-file reuse and why later invocations cannot rely on local state."
    cards: ["lambda-075"]
  - date: 2026-12-13
    note: The 30-minute timeout limit applies to on-demand Event Functions; some Managed Instances invocations allow longer.
    cards: [lambda-061, lambda-063]
  - date: 2026-11-19
    note: The maximum Lambda function timeout is now 1,800 seconds (30 minutes), up from 900 seconds (15 minutes).
    cards: [lambda-061, lambda-063]
---
Lambda sizing has one main dial: memory, which also sets CPU. Timeout caps how long a run can take, and SnapStart cuts cold starts for supported runtimes.

### How it works

1. Set memory between 128 MB and 10,240 MB; CPU grows with it.
2. Set an on-demand Event Function timeout up to 30 minutes.
   Choose the value from load tests, not the maximum. Keep the package and layers small, because their size affects cold starts.
3. For Java, Python or .NET, enable SnapStart on published versions: Lambda initializes once and resumes later cold starts from a snapshot.

Treat `/tmp` as a local cache: a reused environment can retain its files. Pass required data to later invocations explicitly or persist it outside the execution environment, because reuse is not guaranteed.

### Exam cues

- If the question says a later Lambda invocation needs state left in /tmp, think external persistence or explicit input, because the next invocation may use another environment.
- If the question says a Lambda function is slow or CPU-bound, think more memory.
- If the question says cold starts for Java functions, think SnapStart (or provisioned concurrency).
- If the question says a dependency hangs and the function runs until a very long timeout, think a timeout based on load tests.

### Remember

- `/tmp` files can survive environment reuse; their presence in a later invocation is not guaranteed.
- Memory 128 MB to 10,240 MB; CPU proportional.
- On-demand Event Function timeout default 3 seconds, maximum 1,800 seconds (was 900 seconds until November 2026).
- SnapStart: Java 11+, Python 3.12+, .NET 8+.
- Cold start: new environment, code download, initialization. Environment reuse is possible, never guaranteed.
- AWS Lambda Power Tuning compares memory settings by running the function at each of them.

> **Trap:** Lambda has no separate CPU setting. To get more CPU, raise memory.
