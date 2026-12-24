---
title: "Function URL targets, new auth actions and log streams"
level: professional
order: 110
facts:
  - id: function-url-required-actions
    text: "Since October 2025, newly created Lambda function URLs need authorization for both lambda:InvokeFunctionUrl and lambda:InvokeFunction."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html
  - id: vpc-ids-null
    text: "A Deny on lambda:CreateFunction and lambda:UpdateFunctionConfiguration with a Null condition that sets lambda:VpcIds to true blocks Lambda functions that have no VPC configuration."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html
cards:
  - id: lambda-087
    q: "A caller has lambda:InvokeFunctionUrl for an AWS Lambda function URL created after October 2025, but requests are denied. Which additional action must be authorized?"
    a: "lambda:InvokeFunction. New function URLs require both invocation actions from October 2025 onward."
    facts: [function-url-required-actions]
  - id: lambda-239
    q: "Every AWS Lambda function in an organization must be attached to a VPC. Which condition can the Deny statement of a service control policy use?"
    a: "A `Null` test on `lambda:VpcIds`, for `lambda:CreateFunction` and `lambda:UpdateFunctionConfiguration`.\nThe test is true for a request with no VPC, so the Deny matches."
    facts: [vpc-ids-null]
---
A Lambda function URL is an HTTPS endpoint that is gated by Lambda permissions, and its behavior changed in October 2025. This section covers which actions a caller needs on a new URL, and which function version a URL can point to.

### How it works

1. A function URL targets an alias or the unpublished `$LATEST` version. It cannot be attached directly to a numbered published version. To serve a release, point an alias at the published version and attach the URL to the alias.
2. Since October 2025, a newly created function URL needs authorization for both `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction`. Allowing only the first action leaves requests denied.

To force functions into a VPC, deny `lambda:CreateFunction` and `lambda:UpdateFunctionConfiguration` when `lambda:VpcIds` is null. The key accepts specific VPC IDs too, which limits functions to approved VPCs.

### Exam cues

- If the question says a caller has `lambda:InvokeFunctionUrl` on a URL created after October 2025 and is still denied, think the missing `lambda:InvokeFunction` authorization, because new URLs require both actions.
- If the question says a URL must serve a published release, think an alias pointing at that version, because a URL cannot be attached to a numbered version directly.

### Remember

- New function URLs (October 2025 onward) need both `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction`.
- URL targets: an alias or `$LATEST`. Not a numbered version.
- `Null` on `lambda:VpcIds` set to `true` matches a function with no VPC.

> **Trap:** Attaching a function URL to a numbered version looks like the natural way to publish a release, but a URL can only target an alias or `$LATEST`.
