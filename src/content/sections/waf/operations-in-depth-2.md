---
title: "Log fields, oversize handling and request headers"
level: professional
order: 40
facts:
  - id: log-fields
    text: "In AWS WAF request logs, terminatingRuleId names the rule that ended evaluation and action holds the terminating action (allow, block, CAPTCHA or challenge); rules that only counted show up in nonTerminatingMatchingRules."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/logging-fields.html#logging-fields
  - id: oversize-handling
    text: "For an oversized request component, AWS WAF can inspect only the available portion with Continue, treat the request as matching with Match, or skip the statement match with No match."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-oversize-request-components.html
  - id: custom-request-headers
    text: "AWS WAF can insert custom request headers for Allow, Count, CAPTCHA and Challenge actions, adding x-amzn-waf- to each configured header name."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/customizing-the-incoming-request.html
  - id: count
    text: "When a Count rule matches, AWS WAF records the request and proceeds to the following rules."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-rule-actions.html
  - id: block
    text: "A Block match ends AWS WAF evaluation and prevents the request from reaching the protected resource."
    source: https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-rule-actions.html
cards:
  - id: waf-032
    q: "Which AWS WAF request log fields identify the rule that stopped evaluation and the final action taken?"
    a: "`terminatingRuleId` names the rule, and `action` records the terminating action (`ALLOW`, `BLOCK`, `CAPTCHA` or `CHALLENGE`). Count matches appear in `nonTerminatingMatchingRules`."
    facts: [log-fields]
  - id: waf-035
    q: "An AWS WAF rule must block requests when the inspected body exceeds the inspection limit. Which oversize setting and action fit?"
    a: "Match for oversize handling and Block as the rule action. Continue inspects the available portion; No match treats the statement as not matching."
    facts: [oversize-handling, block]
  - id: waf-038
    q: "An AWS WAF Count rule should add a classification header to requests that ultimately reach the application. How is the configured header named on the forwarded request?"
    a: "AWS WAF prefixes the configured name with x-amzn-waf-. Allow, Count, CAPTCHA and Challenge support custom request headers."
    facts: [custom-request-headers]
---
AWS WAF gives you three controls that matter once a web ACL is running in production: request logs that show which rule decided each request, oversize handling for components larger than the inspection limit, and custom request headers that carry a verdict to the application. Think of them as the audit trail, the edge case and the hand-off.

### How it works

1. In request logs, `terminatingRuleId` names the rule that ended evaluation, and `action` holds the terminating action: allow, block, CAPTCHA or challenge.
2. A rule that only counted does not end evaluation. Its match is listed in `nonTerminatingMatchingRules`.
3. When a request component is larger than WAF can inspect, the statement's oversize handling decides the outcome. Continue inspects only the available portion. Match treats the request as matching. No match skips the statement match.
4. The rule action then applies to the match. Pairing Match with Block rejects requests whose component is oversized.
5. Allow, Count, CAPTCHA and Challenge can insert custom request headers. WAF adds `x-amzn-waf-` to each configured header name, so the application sees the prefixed name.

### Exam cues

- If the question says find which rule stopped a request and what happened to it, think the `terminatingRuleId` and `action` log fields, because they record the terminating rule and its action.
- If the question says find rules that matched but did not stop evaluation, think `nonTerminatingMatchingRules`, because counted matches are listed there.
- If the question says block requests whose body is beyond the inspection limit, think Match oversize handling with a Block action, because Continue inspects only the available portion.
- If the question says a Count rule must tag requests that still reach the application, think a custom request header, because Count supports them and WAF adds the `x-amzn-waf-` prefix.

### Remember

- `terminatingRuleId` is the deciding rule; `action` is the terminating action.
- Counted matches appear in `nonTerminatingMatchingRules`.
- Oversize handling options: Continue, Match, No match.
- Custom request headers work with Allow, Count, CAPTCHA and Challenge, and get the `x-amzn-waf-` prefix.

> **Trap:** For a rule that must reject every oversized component, Continue inspects only the portion WAF can see. Use Match with Block; No match skips the statement match.
