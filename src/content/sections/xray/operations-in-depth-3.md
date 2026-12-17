---
title: Advanced sampling and trace operations
level: professional
order: 80
facts:
  - id: priority
    text: Custom X-Ray sampling rule priorities range from 1 to 9999.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-sampling-options
  - id: first-match
    text: X-Ray evaluates sampling rules in ascending priority order and uses the first match.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-sampling-options
  - id: rate
    text: The X-Ray console expresses sampling rate as a percentage from 0 to 100.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-sampling-options
  - id: json-rate
    text: Local X-Ray SDK sampling JSON uses a rate value from 0 to 1.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-sampling-options
  - id: matching
    text: Sampling rules can match service name, service type, host, HTTP method, URL path, and
      supported resource or attribute criteria.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-sampling-options
  - id: central
    text: For clients using remote rules, X-Ray distributes reservoir quotas among service instances and
      rule changes do not require code deployment.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-custom
  - id: root
    text: A service applies a custom sampling rule only when no sampling decision has yet been made,
      such as at an entry point or worker starting a new trace.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-custom
  - id: best-effort
    text: X-Ray applies sampling on a best-effort basis, so observed rates can differ from configured
      rates over short periods.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-custom
  - id: api-name
    text: For X-Ray sampling rules, API Gateway service names use the form api-name/stage.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-sampling-options
  - id: reservoir
    text: A sampling reservoir is the fixed number of matching requests per second recorded before the
      additional sampling rate applies.
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html#xray-console-sampling-options
  - id: debug-mode
    text: "Setting AWS_XRAY_DEBUG_MODE to TRUE enables debug-level console logging in the X-Ray SDK for Node.js."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-nodejs-configuration.html#xray-sdk-nodejs-configuration-envvars
  - id: cloudtrail-data
    text: "CloudTrail data event logging can record X-Ray PutTraceSegments calls and is disabled by default."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-api-cloudtrail.html#cloudtrail-data-events
  - id: django-auto-instrument
    text: "In the X-Ray SDK for Python Django integration, AUTO_INSTRUMENT records subsegments for built-in database and template operations."
    source: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-python-configuration.html#xray-sdk-python-middleware-configuration-django
  - id: group-api
    text: "GetGroup retrieves X-Ray group details."
    source: https://docs.aws.amazon.com/xray/latest/api/API_GetGroup.html
  - id: graph-api
    text: "GetServiceGraph retrieves a document describing services and their downstream calls."
    source: https://docs.aws.amazon.com/xray/latest/api/API_GetServiceGraph.html
cards:
  - id: xray-006
    q: A team needs all requests for a particular route eligible for X-Ray recording while debugging.
      How should it configure centralized sampling?
    a: Create a matching high-priority rule at the entry service and set the console rate to 100
      percent. Clients using remote rules pick up the change without a code deployment; application
      of sampling remains best effort. For API Gateway, match the service name as api-name/stage.
    facts:
      - priority
      - first-match
      - rate
      - json-rate
      - matching
      - central
      - root
      - best-effort
      - api-name
  - id: xray-027
    q: What do reservoir and rate mean in an X-Ray sampling rule?
    a: Reservoir is the fixed matching request count per second. Rate is the proportion recorded after
      that count is exhausted.
    facts:
      - reservoir
      - rate
      - json-rate
  - id: xray-053
    q: "How can the X-Ray SDK for Node.js emit debug logs?"
    a: "Set AWS_XRAY_DEBUG_MODE to TRUE for debug-level console logging."
    facts: [debug-mode]
  - id: xray-041
    q: "How can CloudTrail record X-Ray trace upload API calls?"
    a: "Enable X-Ray data events for PutTraceSegments. Data events are not logged by default."
    facts: [cloudtrail-data]
  - id: xray-046
    q: "Which X-Ray SDK for Python Django setting records built-in database and template subsegments?"
    a: "Enable AUTO_INSTRUMENT in the Django recorder configuration."
    facts: [django-auto-instrument]
  - id: xray-052
    q: "Which AWS X-Ray APIs retrieve group details and service relationships?"
    a: "GetGroup retrieves group details; GetServiceGraph retrieves the service graph."
    facts: [group-api, graph-api]
---
X-Ray sampling rules control which requests are recorded, while SDK settings and APIs support trace operations. A rule's reservoir records a fixed number of matching requests before its additional sampling rate applies.

### How it works

1. A custom rule can match service name, service type, host, HTTP method, URL path, and supported resource or attribute criteria. API Gateway service names use the form `api-name/stage`.
2. X-Ray evaluates custom rules in ascending priority order, from 1 to 9999, and uses the first match. The console expresses the rate as 0 to 100 percent; local SDK sampling JSON uses 0 to 1.
3. A service applies a custom rule only when no sampling decision exists yet, such as at an entry point or a worker starting a trace. For clients using remote rules, X-Ray distributes reservoir quotas among service instances, and rule changes do not require a code deployment.
4. Sampling is best effort, so the observed rate can differ from the configured rate over short periods.
5. In the Node.js SDK, set `AWS_XRAY_DEBUG_MODE` to `TRUE` to enable debug-level console logging. For the Python Django integration, `AUTO_INSTRUMENT` records subsegments for built-in database and template operations.
6. CloudTrail data event logging can record X-Ray `PutTraceSegments` calls and is disabled by default. `GetGroup` retrieves X-Ray group details; `GetServiceGraph` retrieves a document describing services and their downstream calls.

### Exam cues

- If the question says record requests for a particular route while debugging, think a matching rule at the entry service with a 100 percent console rate, because a custom rule applies only when no prior decision exists. Sampling remains best effort.
- If the question says explain what happens before the additional rate applies, think reservoir, because it records a fixed number of matching requests per second first.
- If the question says update rules across service instances without redeploying, think remote rules, because X-Ray distributes reservoir quotas and rule changes do not need a code deployment.
- If the question says turn on Node.js SDK debug output, think `AWS_XRAY_DEBUG_MODE=TRUE`, because this enables debug-level console logging.
- If the question says record built-in Django database and template operations, think `AUTO_INSTRUMENT`, because it records their subsegments.
- If the question says audit trace upload calls, think CloudTrail data events for `PutTraceSegments`, because these events are disabled by default.
- If the question says retrieve X-Ray group details or downstream service relationships, think `GetGroup` or `GetServiceGraph`, because each API returns that respective view.

### Remember

- Custom rule priorities range from 1 to 9999; the first matching rule wins.
- Console sampling rates use percentages from 0 to 100; local SDK JSON rates use 0 to 1.
- The reservoir records a fixed number of matching requests per second before the additional rate applies.
- A custom rule applies only when no sampling decision exists. Sampling is best effort.
- CloudTrail data event logging for `PutTraceSegments` is disabled by default.
- Node.js SDK debug logging: `AWS_XRAY_DEBUG_MODE=TRUE`.

> **Trap:** A configured 100 percent sampling rate does not ensure the observed rate will match exactly over a short period. X-Ray applies sampling on a best-effort basis.
