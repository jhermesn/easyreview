---
title: Conversational interfaces
level: foundational
order: 10
facts:
  - id: purpose
    text: Amazon Lex V2 builds conversational interfaces for applications using voice and text, with natural language understanding (NLU) and automatic speech recognition (ASR).
    source: https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html#what-is
  - id: no-expertise
    text: Amazon Lex needs no deep learning expertise; you define the basic conversation flow in the console and Lex manages the dialog.
    source: https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html#what-is
  - id: channels
    text: Lex chatbots can be added to mobile devices, web applications and chat platforms.
    source: https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html#what-is
  - id: intents
    text: "A Lex intent describes a user's goal and specifies a name, sample utterances, and how to fulfill it; AWS recommends Lambda for fulfillment, or Lex can return the collected information to the client application to fulfill it."
    source: https://docs.aws.amazon.com/lexv2/latest/dg/how-it-works.html#how-it-works
  - id: slots
    text: "Slots are the parameters an intent needs; Lex prompts the user for each required slot value before it fulfills the intent, and each slot has a built-in or custom slot type."
    source: https://docs.aws.amazon.com/lexv2/latest/dg/how-it-works.html#how-it-works
  - id: kendra-search
    text: "Amazon Lex V2 can use AMAZON.KendraSearchIntent to search documents indexed by Amazon Kendra."
    source: https://docs.aws.amazon.com/lexv2/latest/dg/built-in-intent-kendra-search.html
  - id: context
    text: In an English (US) bot, an intent can activate a context when it is fulfilled, and a later intent can require that context, so a follow-up question builds on the earlier request in the same session.
    source: https://docs.aws.amazon.com/lexv2/latest/dg/context-mgmt-active-context.html
  - id: languages
    text: An Amazon Lex V2 bot can have one or more languages, and each language is configured separately.
    source: https://docs.aws.amazon.com/lexv2/latest/dg/how-it-works.html
  - id: connect
    text: A flow in Amazon Connect Customer (formerly Amazon Connect) can use a Lex bot to understand what a caller says or presses, and Lex also powers interactive messages in chat.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/amazon-lex.html
  - id: scaling
    text: Amazon Lex V2 scales automatically with no infrastructure to provision, and you pay only for the speech or text requests made.
    source: https://docs.aws.amazon.com/lexv2/latest/dg/what-is.html
cards:
  - id: lex-001
    q: A company wants a chatbot on its website that understands customers' typed and spoken questions. Which AWS service fits?
    a: Amazon Lex, which builds conversational interfaces with voice and text.
    facts: [purpose, channels]
  - id: lex-002
    q: Which two capabilities does Amazon Lex combine for voice bots?
    a: Automatic speech recognition (ASR) and natural language understanding (NLU).
    facts: [purpose]
  - id: lex-003
    q: Does a team need machine learning experts to build a bot with Amazon Lex?
    a: No. You define the conversation flow in the console and Lex manages the dialog.
    trap: true
    facts: [no-expertise]
  - id: lex-004
    q: "Which AWS service can build a conversational interface that accepts both voice and text?"
    a: "Amazon Lex builds conversational interfaces using speech recognition and natural language understanding."
    facts: [purpose]
  - id: lex-005
    q: "Where can a team deploy a chatbot built with Amazon Lex?"
    a: "To mobile devices, web applications and chat platforms."
    facts: [channels]
  - id: lex-006
    q: After an Amazon Lex bot books something for a user, the user asks "and what does it cost?". How does the bot know what "it" refers to?
    a: Contexts. Fulfilling the first intent activates a context, and the follow-up intent is recognized only while that context is active.
    facts: [context]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [lex-005]
---
Amazon Lex builds chatbots and voice bots. It understands what a user means, manages the conversation, and plugs into web, mobile and chat channels.

### How it works

1. Define the intents the bot handles and the information it needs from the user.
2. Lex recognizes speech (ASR) and understands the request (NLU).
3. Lex collects the required slot values, then invokes a Lambda function for fulfillment or returns the information to the client application to fulfill the intent.
4. Publish the bot to web, mobile or chat platforms.
5. Contexts link intents, so a later question can build on an intent that was already fulfilled in the session.
6. In a contact center, call the bot from an Amazon Connect flow. Lex scales on its own with the number of conversations.

### Exam cues

- If the question says a Lex bot must search indexed documents, think Amazon Kendra search intent, because it searches an Amazon Kendra index.
- If the question says chatbot or conversational interface, think Amazon Lex.
- If the question says self service by voice in a contact center, think Amazon Connect with Amazon Lex, because the flow uses the bot to understand callers.
- If the question says follow-up questions, think Lex contexts, because they carry the earlier intent forward.
- If the question says the bot must collect details before acting, think slots of an intent fulfilled by Lambda.

### Remember

- Lex = ASR + NLU for conversations.
- One bot can serve several languages, each configured separately.
- No servers to size; pay per speech or text request.

> **Trap:** Lex builds the conversation, not the voice. Turning text into speech is Amazon Polly.
