---
title: Sampling rules
level: associate
order: 20
facts:
  - id: default
    text: The default X-Ray SDK sampling rule records the first request each second and five percent of
      additional requests.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-custom
  - id: central
    text: For clients using remote rules, X-Ray distributes reservoir quotas among service instances and
      rule changes do not require code deployment.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-custom
  - id: local
    text: Local SDK sampling rule files apply independently on each instance, adding instance reservoirs
      together; changes require redeployment.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-custom
  - id: parent
    text: "X-Ray sampling is parent-based: downstream services honor an upstream decision even if their
      own matching rule differs."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-custom
  - id: root
    text: A service applies a custom sampling rule only when no sampling decision has yet been made,
      such as at an entry point or worker starting a new trace.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-custom
  - id: lambda
    text: Lambda native X-Ray sampling cannot be configured on the function; absent an upstream decision
      its sampling rate is one request per second plus five percent of additional requests.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html
  - id: active
    text: Lambda Active tracing uses the upstream header decision when one is provided.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html
  - id: rule-order
    text: "X-Ray services evaluate sampling rules in ascending priority number, from 1 to 9999, and use the first rule that matches the request."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html
  - id: reservoir-then-rate
    text: "The reservoir of an X-Ray sampling rule is a fixed number of matching requests per second to record; the rate is the percentage recorded after the reservoir is used up."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html
cards:
  - id: xray-005
    q: What does the default X-Ray SDK sampling rule record?
    a: The first request each second and five percent of additional requests. Sampling means a missing
      trace is not by itself an instrumentation failure.
    facts:
      - default
    trap: true
  - id: xray-007
    q: Why use remote X-Ray sampling rules rather than a local JSON rule file across many application
      instances?
    a: X-Ray distributes the rule reservoir across instances and allows updates without redeployment.
      Local files apply separately per instance, so their reservoirs add together.
    facts:
      - central
      - local
  - id: xray-008
    q: Service B has a low-rate X-Ray sampling rule but still records calls sampled by service A. Why?
    a: Parent-based sampling honors A's upstream decision. Adjust the rule where the request first
      receives its sampling decision.
    facts:
      - parent
      - root
    trap: true
  - id: xray-014
    q: Can a Lambda function configure its native X-Ray sampling rate?
    a: No. Lambda follows an upstream sampling decision or uses one request per second plus five percent
      of additional requests. Adjust an entry service rule to control its upstream traffic.
    facts:
      - lambda
      - active
      - root
  - id: xray-025
    q: A Lambda request arrives with an upstream X-Ray Sampled=0 decision. Does Active tracing override
      it?
    a: No. Active tracing follows the upstream sampling decision.
    facts:
      - active
    trap: true
  - id: xray-064
    q: "Two AWS X-Ray sampling rules match a request, with priority 10 and priority 500. Which rule decides?"
    a: "The rule with priority 10. Rules are checked in ascending order, and the first match decides."
    facts: [rule-order]
  - id: xray-065
    q: "An AWS X-Ray sampling rule has a reservoir of 5 and a rate of 10 percent. About how many of 105 matching requests in one second are recorded?"
    a: "About 15: 5 from the reservoir, then 10 percent of the other 100.\nThe rate applies only after the reservoir is used up."
    trap: true
    facts: [reservoir-then-rate]
---
X-Ray sampling selects which requests to record. The default SDK rule records the first request each second and five percent of additional requests.

### How it works

1. A service applies a custom sampling rule only when no upstream decision exists, such as at an entry point or a worker starting a new trace.
2. Downstream services honor the upstream sampling decision, even if their own matching rule differs.
3. Clients using remote rules receive reservoir quotas distributed among service instances. Local SDK rule files apply independently on each instance, adding their instance reservoirs together.

### Exam cues

- If the question says service B ignores a stricter rule, think upstream sampling, because B honors its parent's decision.
- If the question says sampling increases as instances scale out, think local reservoirs, because each local rule file samples independently.

### Remember

- Default SDK sampling: first request each second plus five percent of additional requests.
- Remote rule changes need no code deployment when the client fetches them.
- Lambda native sampling is not configurable per function.
- Lowest priority number first; the first matching rule decides.
- Reservoir first, then the rate on the remaining requests.

> **Trap:** Active tracing on Lambda does not turn an upstream Sampled=0 decision into a recorded request. Change sampling at the entry service.
