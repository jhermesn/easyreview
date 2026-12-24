---
title: Invocation permissions
level: associate
order: 15
facts:
  - id: default-none
    text: By default, IAM users and roles have no permission to use Amazon Bedrock resources; an IAM policy must grant the actions they need.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html
  - id: invoke-actions
    text: Running inference on a model uses the bedrock:InvokeModel action, and streaming responses use bedrock:InvokeModelWithResponseStream.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html#security_iam_id-based-policy-examples-deny-inference
  - id: model-arn
    text: A foundation model's resource ARN has the form arn:aws:bedrock:<region>::foundation-model/<model-id>, so a policy can allow or deny inference on one specific model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html#security_iam_id-based-policy-examples-deny-inference
  - id: least-privilege
    text: AWS suggests starting from managed policies such as AmazonBedrockFullAccess and moving to customer managed policies that allow only the needed actions on specific resources.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html#security_iam_service-with-iam-policy-best-practices
  - id: converse-blocked
    text: Denying bedrock:InvokeModel also blocks Converse and StartAsyncInvoke calls for that model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html#security_iam_id-based-policy-examples-deny-inference
  - id: model-access
    text: "Access to many Amazon Bedrock models is on by default when the caller has the right AWS Marketplace permissions, and the first call to a third-party model starts its subscription in the background. Some models need additional account-level access."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html
  - id: api-key-types
    text: "Amazon Bedrock API keys come in two types: short-term keys last up to 12 hours or until the session that created them ends, and long-term keys last until a configured date. AWS recommends short-term keys for production and long-term keys only for exploration."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html
  - id: api-key-bearer
    text: An Amazon Bedrock API key authenticates a request with a bearer token instead of AWS credentials.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html
  - id: api-key-env
    text: Supported AWS SDKs read an Amazon Bedrock API key from the environment variable AWS_BEARER_TOKEN_BEDROCK.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-use.html
  - id: converse-stream
    text: ConverseStream returns the response as a stream of events and needs the bedrock:InvokeModelWithResponseStream permission.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html
  - id: geo-permissions
    text: To use a geographic cross-Region inference profile, a policy must allow the profile, the model in the source Region and the model in every destination Region of the profile.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html
cards:
  - id: bedrock-067
    q: "What permission should code have to call one specific Amazon Bedrock foundation model with least privilege?"
    a: "Allow bedrock:InvokeModel on that model's foundation-model ARN, not a broad managed policy."
    facts: [invoke-actions, model-arn, least-privilege]
  - id: bedrock-068
    q: Is attaching AmazonBedrockFullAccess the least-privilege way to let an app invoke one model?
    a: No. It grants far more than inference; scope a customer managed policy to bedrock:InvokeModel on the model's ARN.
    trap: true
    facts: [least-privilege, model-arn]
  - id: bedrock-069
    q: An app streams model output token by token. Which action does its role need besides bedrock:InvokeModel?
    a: bedrock:InvokeModelWithResponseStream.
    facts: [invoke-actions]
  - id: bedrock-070
    q: An SCP denies bedrock:InvokeModel on a model. Can a developer still reach that model through the Converse API?
    a: No. Denying InvokeModel also blocks Converse for that model.
    trap: true
    facts: [converse-blocked]
  - id: bedrock-142
    q: "Must a team request access to each Amazon Bedrock model before the first call?"
    a: "For many models, no. Access is on by default with the right AWS Marketplace permissions, and the first call to a third-party model starts its subscription.\nMissing permissions lead to `AccessDeniedException`."
    trap: true
    facts: [model-access]
  - id: bedrock-163
    q: A developer needs an Amazon Bedrock API key for production. Which type does AWS recommend, and how long does it last?
    a: "A short-term key.\nIt lasts up to 12 hours, or less if the session that created it ends first."
    facts: [api-key-types]
  - id: bedrock-164
    q: How can code that uses an AWS SDK call Amazon Bedrock with an API key and no AWS credentials?
    a: "Set the key in `AWS_BEARER_TOKEN_BEDROCK`.\nThe SDK sends it as a bearer token."
    facts: [api-key-env, api-key-bearer]
  - id: bedrock-165
    q: A chat application must show Amazon Bedrock output while the model writes it, with one request format for all models. Which API fits, and which permission does it need?
    a: "`ConverseStream`, with `bedrock:InvokeModelWithResponseStream`."
    facts: [converse-stream]
  - id: bedrock-166
    q: "Which resources must an IAM policy allow for calls through an Amazon Bedrock geographic inference profile?"
    a: "The inference profile, the model in the source Region and the model in every destination Region."
    trap: true
    facts: [geo-permissions]
---
Calling a model in Amazon Bedrock is an IAM-authorized API call like any other: the caller's role must allow the inference action on the model's ARN.

### How it works

1. A new role has no Bedrock access.
2. Grant `bedrock:InvokeModel`, and `bedrock:InvokeModelWithResponseStream` for streaming, on the model ARN `arn:aws:bedrock:<region>::foundation-model/<model-id>`.
3. To block a model, deny `bedrock:InvokeModel` on its ARN; that also blocks `Converse` and `StartAsyncInvoke`.

### Exam cues

- If the question says `AccessDeniedException` from Bedrock with least privilege, think allow `bedrock:InvokeModel` on the specific model ARN, because that is the only action and resource the call needs.
- If the question says stream the response, think add `bedrock:InvokeModelWithResponseStream`, because streaming is a separate action.
- If the question says the first call to a third-party model returns `AccessDeniedException`, think AWS Marketplace permissions, because that call starts the subscription.
- If the question says call Bedrock without AWS credentials, think a Bedrock API key, because it is sent as a bearer token.
- If the question says access denied with a cross-Region profile, think the destination Regions, because the policy must cover the model in all of them.

### Remember

- Managed policies are a starting point; scope down to the actions and model ARNs you use.
- Foundation model ARNs have no account ID.

> **Trap:** The Converse API is not a way around a deny on `bedrock:InvokeModel`; the deny blocks Converse for that model too.
