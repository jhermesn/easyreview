---
title: Errors in model API calls
level: professional
order: 70
facts:
  - id: validation
    text: ValidationException (400) means the input fails Amazon Bedrock constraints, such as parameters that are missing, malformed or outside allowed values.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html
  - id: access
    text: AccessDeniedException (403) means missing permission, so check IAM permissions and expired temporary credentials; a failed or pending AWS Marketplace agreement for a model also returns 403.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html
  - id: scp
    text: A cross-Region inference request fails if an SCP blocks any destination Region of the profile, even when other Regions are allowed.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-support.html
  - id: eol
    text: After a model's End-of-Life date it is removed from all Regions and requests to it fail, unless a private arrangement exists.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html
  - id: throttle
    text: ThrottlingException (429) means account quotas were exceeded; AWS advises exponential backoff with jitter and a quota increase if traffic really exceeds them.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html
  - id: unavailable
    text: A 503 means temporary service demand or capacity limits, not your quota; AWS advises retries with backoff, cross-Region inference or another Region, and support if it persists.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html
  - id: timeout
    text: ModelTimeoutException (408) means processing time exceeded the model timeout length.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html
  - id: notready
    text: An imported custom model that was removed for inactivity returns ModelNotReadyException while it is restored; the SDK retries with backoff and the maximum attempts can be raised.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/invoke-imported-model.html
  - id: stream
    text: A ConverseStream response stream can itself carry modelStreamErrorException and other errors after it has started.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStreamOutput.html
  - id: retries
    text: Boto3 uses standard retry mode by default, with 3 total attempts and exponential backoff; adaptive mode adds client-side rate limiting and is experimental.
    source: https://docs.aws.amazon.com/boto3/latest/guide/retries.html
  - id: endpoint
    text: An endpoint policy on the Amazon Bedrock interface VPC endpoint controls the access allowed through that endpoint; the default policy allows full access.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html
  - id: profile-only
    text: Some models are served only through an inference profile, not on demand in a single Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-support.html
cards:
  - id: genai-observability-051
    q: A role may invoke a model, but calls through an Amazon Bedrock cross-Region inference profile are denied in an organization with a Region restriction. What should be checked?
    a: |-
      Whether an **SCP** blocks any destination Region of the profile.
      One blocked destination is enough to fail the request.
    facts: [scp, access]
  - id: genai-observability-052
    q: Amazon Bedrock returns 503 although the account is well within its quotas. Should the team request a quota increase?
    a: |-
      No. A 503 is service capacity, not your quota.
      Retry with backoff and jitter, and use cross-Region inference.
    trap: true
    facts: [unavailable, throttle]
  - id: genai-observability-053
    q: An Amazon Bedrock Custom Model Import model fails with ModelNotReadyException on the first call after hours without traffic. What should the client do?
    a: |-
      **Retry longer** with a higher maximum number of attempts.
      The model was removed while idle and is being restored.
    facts: [notready]
  - id: genai-observability-054
    q: A batch worker on Boto3 keeps getting Amazon Bedrock throttling errors, and retries alone do not help. Which SDK setting also slows the client down, and what is the caveat?
    a: |-
      **Adaptive** retry mode, which adds a client-side rate limit.
      It is experimental, and it does not raise your quota.
    facts: [retries, throttle]
  - id: genai-observability-055
    q: A role's IAM policy allows an Amazon Bedrock model, but calls made through a VPC interface endpoint are denied, while the same role succeeds outside the VPC. What should be checked?
    a: |-
      The **endpoint policy** of the interface endpoint.
      It controls what is allowed through that endpoint.
    facts: [endpoint, access]
  - id: genai-observability-056
    q: An application calls an Amazon Bedrock model that worked last year, and every request now fails. Permissions have not changed. What should the team check?
    a: |-
      The model's **lifecycle state**.
      After End-of-Life the model is removed and requests fail.
    facts: [eol]
---
The error name says who must act. Some errors need a code or permission fix, some need waiting and some need another Region.

### How it works

1. Read the error type and HTTP status.
2. Retry only errors that can pass with time, with backoff and jitter.
3. Log request ID, model, Region, error type and token counts.
4. For streams, handle errors that arrive after text was already sent: discard or continue.

| Error | Meaning | Action |
|---|---|---|
| `ValidationException` | Invalid request | Fix the request |
| `AccessDeniedException` | Permission | Check IAM, credentials, SCPs, endpoint policy and model agreement |
| `ResourceNotFoundException` | Not found | Check model ID, Region and lifecycle |
| `ThrottlingException` | Your quota | Back off, lower `max_tokens`, queue |
| `ServiceUnavailableException` | Service capacity | Retry, other Region |
| `ModelTimeoutException` | Model took too long | Shorten the work or stream |
| `ModelNotReadyException` | Model loading | Retry longer |
| `ModelStreamErrorException` | Failure in the stream | Handle the partial answer |

A client read timeout is different from `ModelTimeoutException`: your SDK gave up, and the service did not report it.

### Exam cues

- If the question says 429, think quotas, backoff and queueing.
- If the question says 503, think capacity and another Region, because a quota increase does not help.
- If the question says imported model fails after idle time, think longer retries.
- If the question says denied only through a VPC endpoint, think endpoint policy.
- If the question says a model cannot be called on demand in one Region, think inference profile.

### Remember

- Boto3 default: standard mode, 3 total attempts.
- Some models are served only through an inference profile.

> **Trap:** An HTTP 200 at the start of a stream does not rule out a later error.
