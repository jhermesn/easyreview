---
title: Linking intents with contexts
level: associate
order: 20
facts:
  - id: context
    text: In an English (US) bot, an intent can activate a context when it is fulfilled, and a later intent can require that context, so a follow-up question builds on the earlier request in the same session.
    source: https://docs.aws.amazon.com/lexv2/latest/dg/context-mgmt-active-context.html
cards:
  - id: lex-006
    q: After an Amazon Lex bot books something for a user, the user asks "and what does it cost?". How does the bot know what "it" refers to?
    a: Contexts. Fulfilling the first intent activates a context, and the follow-up intent is recognized only while that context is active.
    facts: [context]
---
A bot usually treats each request on its own. Contexts let one Amazon Lex intent prepare the next, so users can ask follow-up questions in their own words.

### How it works

1. An intent activates a context when it is fulfilled.
2. A later intent lists that context as required, so Lex considers it only while the context is active.
3. The follow-up question then builds on the earlier request in the same session.

### Exam cues

- If the question says follow-up questions, think Lex contexts, because they carry the earlier intent forward.

### Remember

- Slots collect details inside one intent; contexts connect one intent to the next.

> **Trap:** Contexts work in English (US) bots.
