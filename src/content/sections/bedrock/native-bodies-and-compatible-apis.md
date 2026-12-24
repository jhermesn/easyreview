---
title: "Native request bodies and compatible APIs"
level: professional
order: 95
facts:
  - id: families
    text: "Amazon Bedrock has four families of runtime APIs: Invoke, Converse, OpenAI-compatible (Chat Completions and Responses) and the Anthropic-compatible Messages API."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/models-api-compatibility.html
  - id: compatible
    text: "The OpenAI-compatible and Messages APIs let an existing integration for those interfaces run on Bedrock with minimal changes."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/models-api-compatibility.html
  - id: per-model
    text: "Which of these APIs a model supports is listed for each model."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/models-api-compatibility.html
  - id: claude-required
    text: "The InvokeModel body for Anthropic Claude requires anthropic_version, max_tokens and messages."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages-request-response.html
  - id: claude-system
    text: "In that body the system prompt is a separate optional system field, given as a string or an array of content blocks."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages-request-response.html
  - id: per-model-body
    text: "Request parameters and response fields of InvokeModel depend on the model, and Bedrock documents them for each model family."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters.html
  - id: body-inside
    text: "With InvokeModel, the request for the model is passed in the body field, for example as a JSON object with inputText for an Amazon Titan embedding model."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-titan-embed-mm.html
  - id: converse-advice
    text: "AWS recommends the Converse API for messages because one set of parameters works across all models that support messages."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages.html
cards:
  - id: bedrock-150
    q: "An application built on the OpenAI Chat Completions interface must move to models on Amazon Bedrock with few code changes. Is a rewrite to Converse needed?"
    a: "No. Bedrock has **OpenAI-compatible** Chat Completions and Responses APIs.\nCheck that the chosen model supports the API you use."
    trap: true
    facts: [families, compatible, per-model]
  - id: bedrock-151
    q: "An InvokeModel request to an Anthropic Claude model on Amazon Bedrock contains only messages and is rejected. Which fields are missing?"
    a: "**`anthropic_version`** and **`max_tokens`**.\nBoth are required next to `messages`."
    facts: [claude-required]
  - id: bedrock-152
    q: "Where does the system prompt go when an application calls Anthropic Claude through Amazon Bedrock InvokeModel?"
    a: "In the top-level **`system`** field of the body.\nThe `messages` list holds the conversation turns."
    facts: [claude-system]
  - id: bedrock-153
    q: "A developer copies a working Amazon Bedrock Converse request into the body of an InvokeModel call, and it fails. Why?"
    a: "InvokeModel expects the model's **native body**, and Converse has its own format.\nThe body of another provider's model does not fit either."
    trap: true
    facts: [per-model-body, converse-advice]
  - id: bedrock-154
    q: "A workflow reads the answer from a fixed path in the InvokeModel output and breaks when the Amazon Bedrock model is replaced. What avoids this?"
    a: "Call **Converse**, which has one format for the models that support messages.\nWith InvokeModel, response fields depend on the model, so each model needs its own mapping."
    facts: [per-model-body, converse-advice]
  - id: bedrock-155
    q: "An application passes plain text as the body of an Amazon Bedrock InvokeModel call. Does Bedrock turn it into a prompt?"
    a: "No. The application builds and serializes the **JSON body** with the model's field names, and then parses the reply."
    trap: true
    facts: [body-inside, per-model-body]
---
InvokeModel hands the model a body in the model's own format. The compatible APIs do the opposite: they let an application keep a protocol it already speaks.

### How it works

1. Find out what the client speaks today: OpenAI, Anthropic, or nothing yet.
2. Check in the compatibility list that the model supports that API.
3. For InvokeModel, build the JSON body for the model, serialize it and parse the reply by the same model's documentation.
4. Keep model-specific mapping in one place, so a model change does not reach the rest of the code.

| Situation | API |
|---|---|
| New chat code, several providers | Converse |
| Existing OpenAI client | Chat Completions or Responses |
| Existing Anthropic client | Messages |
| Embeddings, images or native options | InvokeModel |

| Claude body field | Required |
|---|---|
| `anthropic_version` | Yes |
| `max_tokens` | Yes |
| `messages` | Yes |
| `system` | No |

### Exam cues

- If the question says keep the existing SDK and change little, think a compatible API, because the protocol stays the same.
- If the question says validation error after a model change, think native body, because fields differ between models.
- If the question says one request format for all chat models, think Converse, because its parameters are shared.

### Remember

- Four API families: Invoke, Converse, OpenAI-compatible, Messages.
- Claude through InvokeModel: version, maximum tokens and messages are required.

> **Trap:** A compatible API is not available for every model. Check the model before you plan the move.
