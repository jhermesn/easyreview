---
title: "Conversation history and clarification"
level: professional
order: 20
facts:
  - id: sort-order
    text: "A DynamoDB Query returns items of one partition key sorted by sort key; ScanIndexForward set to false reverses the order."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.KeyConditionExpressions.html#Query.KeyConditionExpressions
  - id: ttl
    text: "DynamoDB TTL deletes expired items typically within a few days after expiry, without consuming write throughput; expired items can still appear in reads until then."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html#TTL
  - id: item-size
    text: "A DynamoDB item is limited to 400 KB; larger content can be stored in S3 with the object identifier kept in the item."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-use-s3-too.html#bp-use-s3-too
  - id: leading-keys
    text: "The IAM condition key dynamodb:LeadingKeys can restrict access to items whose partition key matches a value such as the user ID."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html#specifying-conditions
  - id: optimistic-lock
    text: "Optimistic locking keeps a version number in an item and accepts an update only if the version still matches the one last read."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/BestPractices_OptimisticLocking.html#BestPractices_OptimisticLocking
  - id: alternate
    text: "Anthropic Claude models on Bedrock are trained to operate on alternating user and assistant turns, with prior turns sent in the messages parameter."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages.html#model-parameters-anthropic-claude-messages
  - id: tool-id
    text: "Each tool request carries a toolUseId, and the application echoes it in the matching toolResult block."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html#tool-use-client-side
  - id: sessions
    text: "Bedrock session management APIs, in preview, save checkpoints of state and history for applications built with open source frameworks, encrypted at rest."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/sessions.html#sessions
  - id: sessions-retention
    text: "Data in a Bedrock session is deleted automatically after 30 days, and an idle session times out after 1 hour."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/sessions.html#sessions
  - id: memory
    text: "AgentCore Memory keeps short-term memory of turns in a session and extracts long-term memory, such as preferences, facts and summaries, across sessions."
    source: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html#memory
  - id: lex-intent
    text: "A Lex V2 intent is the goal of the user, and slots are the values Lex prompts for to fulfill it."
    source: https://docs.aws.amazon.com/lexv2/latest/dg/how-it-works.html#how-it-works
  - id: vector-turns
    text: "DynamoDB vector indexes can store embeddings of a conversation as agent memory, to keep context between sessions."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/VectorSearch.html#VectorSearch.UseCases
  - id: summary-loss
    text: "Replacing older turns with a rolling summary keeps the main points in less space, at the cost of losing detail."
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/agent-memory-systems
  - id: structured-records
    text: "Information taken from a session is easier to look up exactly when it is stored as structured records than as free-form summaries."
    source: https://aws.amazon.com/marketplace/build-learn/ai-agent-learning-series/agent-memory-systems
cards:
  - id: genai-application-integration-011
    q: "A chat application stores each message in DynamoDB and needs the latest turns of one conversation. How should the table and the query be designed?"
    a: "Partition key for the conversation, sort key for time, and a Query with `ScanIndexForward` false and a limit.\nThe newest items come first."
    facts:
      - sort-order
  - id: genai-application-integration-012
    q: "A chat table in DynamoDB uses TTL to expire history. Can the application assume an expired message is gone?"
    a: "No. Deletion typically happens within a few days, so filter out expired items when reading."
    trap: true
    facts:
      - ttl
  - id: genai-application-integration-013
    q: "A chat keeps long documents and model outputs with its history, and DynamoDB writes fail for some messages. What should change?"
    a: "Store the large content in S3 and keep its key in the item.\nAn item is limited to 400 KB."
    facts:
      - item-size
  - id: genai-application-integration-014
    q: "Chat history in DynamoDB is read by a session ID sent by the client. What stops one user from reading another user's conversation?"
    a: "Authorize every read by the user: key items by user ID and restrict with `dynamodb:LeadingKeys`, or check ownership in the backend.\nA session ID alone proves nothing."
    facts:
      - leading-keys
  - id: genai-application-integration-016
    q: "To shorten the history sent to a model on Amazon Bedrock, an application drops the oldest messages one by one and tool conversations start to fail. How should it trim?"
    a: "Cut at whole turns, keeping each tool request with its `toolResult`.\nThe result refers to the request by `toolUseId`."
    facts:
      - tool-id
      - alternate
  - id: genai-application-integration-017
    q: "An assistant sends only the last turns to a model, and it forgets the order number given at the start. What is the reliable fix?"
    a: "Keep fixed facts as separate fields and add them to each prompt.\nA running summary helps with the rest but may lose a detail."
    trap: true
    facts:
      - structured-records
      - summary-loss
  - id: genai-application-integration-018
    q: "A LangGraph application on AWS needs to resume a multi-step conversation without its own state backend. Which Bedrock feature fits, and for how long is data kept?"
    a: "Bedrock session management APIs (preview). Session data is deleted after 30 days.\nKeep your own copy for longer history."
    facts:
      - sessions
      - sessions-retention
  - id: genai-application-integration-020
    q: "A booking assistant calls an expensive model even when the user has not said what to book. How can it ask for the missing data first?"
    a: "Detect the intent and missing values with a cheaper step, such as Lex slots or a small model, and ask before the expensive call."
    facts:
      - lex-intent
  - id: genai-application-integration-073
    q: "A user returns to a subject from hundreds of messages ago. How can an assistant find those turns without sending the whole history to the model?"
    a: "Store an **embedding with each turn** and search for the turns closest to the new question.\nDynamoDB vector indexes support this. Still send the latest turns as they are."
    facts: [vector-turns]
---

A model keeps no memory between calls, so the application sends the history each time. It must store the conversation, choose what to resend and ask for what is missing.

### How it works

1. Store each turn in DynamoDB: a partition key per user or conversation and a time sort key.
2. Read the newest turns and rebuild the message list, cutting only at whole turns.
3. Add a running summary of older turns and the fixed facts (name, order number) as fields.
4. Find the intent and missing data before the expensive call, and ask a clarifying question.
5. In a workflow, a Choice state on confidence can send the question and wait with a task token, with a timeout for no reply.

| History strategy | Strength | Weakness |
| --- | --- | --- |
| Window of last turns | Simple | Forgets early facts |
| Running summary | Small prompt | Can lose details |
| Window, summary and fields | Keeps recent text and key facts | More to build |
| Similar turns by vector search | Finds old, related turns | Needs an embedding for each turn |

### Exam cues

- If the question says latest messages of a conversation, think sort key on time and a reverse query.
- If the question says long content, think S3 with a pointer, because of the item limit.
- If the question says remember preferences across sessions, think AgentCore Memory.
- If the question says checkpoint and resume a framework workflow, think Bedrock sessions.
- If the question says two requests change the same conversation, think conditional write, or a queue ordered by conversation.

### Remember

- DynamoDB item: 400 KB.
- TTL deletes within a few days, not at the exact time.
- Bedrock sessions: preview, 30 day retention, 1 hour idle timeout.

> **Trap:** A session ID is not authorization. Check that the signed-in user owns the conversation on every read.
