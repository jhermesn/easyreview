---
title: Choosing a Bedrock inference API
level: associate
order: 90
facts:
  - id: invoke-body
    text: InvokeModel takes a request body whose inference parameters are specific to each base model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-api.html
  - id: converse
    text: The Converse API gives one consistent interface that works with all Amazon Bedrock models that support messages, and it can still pass a model's unique parameters in a model-specific structure.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: converse-fields
    text: A Converse request carries messages with a user or assistant role, optional system prompts, inferenceConfig with the common parameters (maxTokens, stopSequences, temperature, topP) and additionalModelRequestFields for model-specific ones such as top_k.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: blocks
    text: Converse message content is a list of blocks such as text, image, document and video, and which blocks work depends on the model.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: context
    text: Amazon Bedrock doesn't store the content you send to Converse; to keep conversation context, include all the earlier messages in each later request.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
  - id: invoke-uses
    text: The Invoke API gives more control over the request and response format and is used to generate text, images and embeddings.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/apis.html
  - id: async
    text: StartAsyncInvoke submits a prompt and generates a response asynchronously to retrieve later; it is used to generate videos.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-api.html
  - id: batch
    text: Batch inference sends many prompts in one job and writes the responses to Amazon S3 asynchronously.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html
  - id: api-sets
    text: Converse and InvokeModel belong to Amazon Bedrock Runtime; Retrieve and InvokeFlow belong to Agents for Amazon Bedrock Runtime; CreateKnowledgeBase and CreateFlow belong to Agents for Amazon Bedrock.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_Operations.html
  - id: endpoints
    text: "Amazon Bedrock has separate endpoints: bedrock for the control plane (managing, training and deploying models), bedrock-runtime for inference, bedrock-agent for building agents and knowledge bases, and bedrock-agent-runtime for invoking agents and querying knowledge bases."
    source: https://docs.aws.amazon.com/general/latest/gr/bedrock.html
  - id: read-timeout
    text: An Amazon Nova inference call can run for up to 60 minutes, but AWS SDK clients time out after 1 minute by default, so AWS recommends raising the client read timeout.
    source: https://docs.aws.amazon.com/nova/latest/userguide/using-invoke-api.html
  - id: lambda-timeout
    text: A Lambda function's timeout defaults to 3 seconds and can be raised to 1,800 seconds (30 minutes).
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
  - id: prompt-arn-tools
    text: When a Converse request uses the ARN of a saved prompt, it cannot include toolConfig, inferenceConfig or system; those settings must be saved in the prompt.
    source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html
cards:
  - id: bedrock-072
    q: A team wants one chat code path on Amazon Bedrock that keeps working when it switches to another provider's model. InvokeModel or Converse?
    a: "**Converse**. It uses one message schema for the models that support messages.\nAn InvokeModel body uses parameters specific to each model."
    facts: [converse, invoke-body]
  - id: bedrock-073
    q: An app uses the Amazon Bedrock Converse API and needs to set top_k, which is not one of the common parameters. Must it move to InvokeModel?
    a: "No. Pass it in `additionalModelRequestFields`.\n`inferenceConfig` holds only the common parameters, such as `maxTokens` and `temperature`."
    trap: true
    facts: [converse, converse-fields]
  - id: bedrock-074
    q: A chatbot calls the Amazon Bedrock Converse API, and the model forgets what the user said one turn earlier. What is missing?
    a: "The application must **send the earlier messages** again in each request.\nBedrock does not keep the content for you."
    facts: [context]
  - id: bedrock-075
    q: An application needs text embeddings from an Amazon Bedrock model. Which inference operation fits?
    a: "**InvokeModel**, with the embedding model's own request body.\nConverse is for models that support messages."
    facts: [invoke-uses, converse, invoke-body]
  - id: bedrock-076
    q: An application must generate videos with an Amazon Bedrock model and collect them later. Which operation is meant for this?
    a: "**StartAsyncInvoke**.\nIt generates the response asynchronously and is used for video."
    facts: [async]
  - id: bedrock-077
    q: A Python function sends a Retrieve request for an Amazon Bedrock knowledge base through its bedrock-runtime client and fails. Which API set should it call?
    a: "**Agents for Amazon Bedrock Runtime** (the `bedrock-agent-runtime` client).\nBedrock Runtime holds model inference such as Converse and InvokeModel."
    facts: [api-sets, endpoints]
  - id: bedrock-078
    q: Long answers from an Amazon Nova model on Amazon Bedrock make the AWS SDK call fail after about a minute. What should change?
    a: "Raise the SDK client's **read timeout**.\nSDK clients default to 1 minute, while a Nova call can run for up to 60 minutes."
    facts: [read-timeout]
  - id: bedrock-079
    q: An AWS Lambda function with default settings calls an Amazon Bedrock model that takes about 30 seconds to answer. What goes wrong?
    a: "The function **times out**: the default is 3 seconds.\nRaise the function timeout above the model's latency."
    facts: [lambda-timeout]
  - id: bedrock-169
    q: A developer calls Amazon Bedrock Converse with a saved prompt from Prompt Management and adds `toolConfig` to the request. Why is it rejected?
    a: "With a saved prompt, the tool configuration must be part of the prompt.\nThe same rule covers the system prompt and inference settings."
    facts: [prompt-arn-tools]
---
Amazon Bedrock offers several ways to run a model. They differ in the request format and in whether the caller waits for the answer. Pick the API by those two needs, then call it through the right SDK client.

### How it works

| Need | Use |
|---|---|
| Same chat code across models | `Converse` |
| A model's native format, images or embeddings | `InvokeModel` |
| Text shown as it is generated | `ConverseStream` or `InvokeModelWithResponseStream` |
| Video generated in the background | `StartAsyncInvoke` |
| Many prompts, nobody waiting | Batch inference, results in Amazon S3 |

1. A Converse request has `messages`, optional `system` prompts, `inferenceConfig` and `additionalModelRequestFields`.
2. Each message has a role (`user` or `assistant`) and content blocks: text, image, document, video and others, as far as the model supports them.
3. For the next turn, the application appends the reply and the new message, and sends the whole conversation again.

SDK clients follow the API sets:

| Client | Used for |
|---|---|
| `bedrock` | Control plane: manage, train and deploy models |
| `bedrock-runtime` | Inference: Converse, InvokeModel |
| `bedrock-agent` | Build knowledge bases and flows |
| `bedrock-agent-runtime` | Retrieve, InvokeFlow |

### Exam cues

- If the question says switch models with the fewest code changes, think Converse, because the message schema stays the same.
- If the question says embeddings, think InvokeModel, because it takes the model's own body.
- If the question says the model loses the context, think resend the history, because Bedrock does not keep it.
- If the question says an unknown operation on a knowledge base query, think `bedrock-agent-runtime`, because `bedrock-runtime` is for model inference.

### Remember

- Common parameters go in `inferenceConfig`; model-only ones in `additionalModelRequestFields`.
- SDK default read timeout in the Nova guidance: 1 minute. Nova calls can run 60 minutes.
- Lambda timeout: 3 seconds by default, 1,800 seconds at most. It must cover the model's latency.

> **Trap:** `bedrock` and `bedrock-runtime` are different clients. The first manages models and does not run your prompt.
