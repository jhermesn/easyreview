---
title: "Function URL targets, new auth actions and log streams"
level: professional
order: 110
facts:
  - id: function-url-required-actions
    text: "Since October 2025, newly created Lambda function URLs need authorization for both lambda:InvokeFunctionUrl and lambda:InvokeFunction."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html
  - id: function-url-qualifiers
    text: "A Lambda function URL can target an alias or the unpublished $LATEST version, but cannot be attached directly to a numbered published version."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html
cards:
  - id: lambda-087
    q: "A caller has lambda:InvokeFunctionUrl for an AWS Lambda function URL created after October 2025, but requests are denied. Which additional action must be authorized?"
    a: "lambda:InvokeFunction. New function URLs require both invocation actions from October 2025 onward."
    facts: [function-url-required-actions]
  - id: lambda-092
    q: "A team wants an AWS Lambda function URL to serve a published release. Should it attach the URL directly to the numbered function version?"
    a: "Attach the URL to an alias pointing to the published version. URLs can target an alias or `$LATEST`, but not a numbered version directly."
    trap: true
    facts: [function-url-qualifiers]
---
A Lambda function URL is an HTTPS endpoint that is gated by Lambda permissions, and its behavior changed in October 2025. This section covers which actions a caller needs on a new URL, and which function version a URL can point to.

### How it works

1. A function URL targets an alias or the unpublished `$LATEST` version. It cannot be attached directly to a numbered published version. To serve a release, point an alias at the published version and attach the URL to the alias.
2. Since October 2025, a newly created function URL needs authorization for both `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction`. Allowing only the first action leaves requests denied.

### Exam cues

- If the question says a caller has `lambda:InvokeFunctionUrl` on a URL created after October 2025 and is still denied, think the missing `lambda:InvokeFunction` authorization, because new URLs require both actions.
- If the question says a URL must serve a published release, think an alias pointing at that version, because a URL cannot be attached to a numbered version directly.

### Remember

- New function URLs (October 2025 onward) need both `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction`.
- URL targets: an alias or `$LATEST`. Not a numbered version.

> **Trap:** Attaching a function URL to a numbered version looks like the natural way to publish a release, but a URL can only target an alias or `$LATEST`.
