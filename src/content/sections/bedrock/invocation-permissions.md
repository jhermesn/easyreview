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

### Remember

- Managed policies are a starting point; scope down to the actions and model ARNs you use.
- Foundation model ARNs have no account ID.

> **Trap:** The Converse API is not a way around a deny on `bedrock:InvokeModel`; the deny blocks Converse for that model too.
