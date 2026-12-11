---
title: "PLACEHOLDER waf/operations-in-depth-2"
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
cards:
  - id: waf-032
    q: "Which AWS WAF request log fields identify the rule that stopped evaluation and the final action taken?"
    a: "`terminatingRuleId` names the rule, and `action` records the terminating action (`ALLOW`, `BLOCK`, `CAPTCHA` or `CHALLENGE`). Count matches appear in `nonTerminatingMatchingRules`."
    facts: [log-fields]
  - id: waf-035
    q: "An AWS WAF rule must block requests when the inspected body exceeds the inspection limit. Which oversize setting and action fit?"
    a: "Match for oversize handling and Block as the rule action. Continue inspects the available portion; No match treats the statement as not matching."
    facts: [oversize-handling]
  - id: waf-038
    q: "An AWS WAF Count rule should add a classification header to requests that ultimately reach the application. How is the configured header named on the forwarded request?"
    a: "AWS WAF prefixes the configured name with x-amzn-waf-. Allow, Count, CAPTCHA and Challenge support custom request headers."
    facts: [custom-request-headers]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
