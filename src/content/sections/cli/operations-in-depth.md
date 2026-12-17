---
title: CLI retries and return codes
level: professional
order: 20
facts:
  - id: retry-errors
    text: Standard mode retries supported transient connection and timeout errors, throttling errors,
      and HTTP 500, 502, 503 and 504 responses.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-retries.html#cli-usage-retries-modes-standard.title
  - id: backoff
    text: Standard retry mode uses exponential backoff with a base factor of two and a maximum backoff
      of 20 seconds.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-retries.html#cli-usage-retries-modes-standard.title
  - id: success-code
    text: CLI return code 0 indicates command success with no CLI or service errors.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html
cards:
  - id: cli-005
    q: An AWS CLI automation encounters a temporary service throttling error. What built-in behavior
      can help?
    a: Standard retry mode retries supported throttling and transient errors with exponential
      backoff.
    facts:
      - retry-errors
      - backoff
  - id: cli-007
    q: An AWS CLI automation checks whether a command completed without CLI or service errors. Which
      return code indicates success?
    a: Return code 0 indicates success without CLI or service errors.
    facts:
      - success-code
  - id: cli-008
    q: An AWS CLI automation receives a transient connection error. How does standard retry mode
      space its retry attempts?
    a: It uses exponential backoff between retries.
    facts:
      - retry-errors
      - backoff
---
The AWS CLI can retry supported temporary errors, which helps scripts handle transient failures without custom retry loops.

### How it works

1. Standard retry mode retries supported connection, timeout and throttling errors, as well as HTTP 500, 502, 503 and 504 responses. It uses exponential backoff between attempts.
2. Check the return code: `0` indicates success without CLI or service errors.

### Exam cues

- If a command encounters throttling or a transient connection error, think standard retries with exponential backoff, because those errors are supported by the retry mode.

### Remember

- Standard retry backoff uses a base factor of two and a maximum delay of 20 seconds.
- Return code `0` means the command succeeded without CLI or service errors.

> **Trap:** Standard retry mode does not retry every failure. It covers connection, timeout and throttling errors and HTTP 500, 502, 503 and 504 responses.
