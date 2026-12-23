---
title: Flows, self-service bots and business data
level: associate
order: 20
facts:
  - id: flow
    text: "A flow defines the experience of a customer in the contact center from start to finish, and is built in the flow designer."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/connect-contact-flows.html
  - id: default-flows
    text: "Amazon Connect Customer includes default flows, so a contact center can run before you write your own."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/connect-contact-flows.html
  - id: lex
    text: "Amazon Lex bots are integrated with Amazon Connect Customer flows and understand spoken or typed requests, so customers can serve themselves before they reach an agent."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/connect-feature-overview.html
  - id: lex-keypad
    text: "In a flow, a Lex bot can also take digits that the caller enters on the keypad, for example an account number."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/amazon-lex.html
  - id: lambda
    text: "A flow can invoke an AWS Lambda function to read or change data in your own systems or in services such as DynamoDB, and use the result to choose the next step."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/connect-lambda-functions.html
  - id: lambda-timeout
    text: "A flow waits at most 8 seconds for one Lambda function, and at most 20 seconds for a sequence of them, before it takes the error branch."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/connect-lambda-functions.html
  - id: attributes
    text: "Values that a Lambda function returns can be stored as contact attributes and used later in the flow."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/connect-lambda-functions.html
  - id: lex-v1
    text: "Amazon Lex V1 support ended on September 15, 2025; bots now run on Lex V2."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/amazon-lex.html
cards:
  - id: connect-006
    q: "Callers to an Amazon Connect contact center should say what they need and solve simple requests without an agent. What do you add to the flow?"
    a: "An **Amazon Lex** bot.\nIt understands speech or text and passes the request on in the flow."
    facts: [lex]
  - id: connect-007
    q: "An Amazon Connect Customer flow must greet callers with their open order, which is stored in DynamoDB. How does the flow get it?"
    a: "It invokes an **AWS Lambda** function that reads the table and returns the values to the flow."
    facts: [lambda, attributes]
  - id: connect-008
    q: "A Lambda function called by an Amazon Connect Customer flow takes 12 seconds to query an old system. What happens?"
    a: "The flow stops waiting after **8 seconds** at most and takes the error branch.\nMake the lookup faster or answer the caller in steps."
    trap: true
    facts: [lambda-timeout]
  - id: connect-009
    q: "A caller must enter an account number on the phone keypad in an Amazon Connect Customer flow that already uses a Lex bot. Is another service needed?"
    a: "No. The Lex bot in the flow also accepts keypad digits."
    facts: [lex-keypad]
  - id: connect-010
    q: "An older design for Amazon Connect Customer names Amazon Lex V1 for its voice bot. What do you change?"
    a: "Use **Lex V2**. Support for Lex V1 ended on September 15, 2025."
    facts: [lex-v1]
  - id: connect-011
    q: "Which Amazon Connect Customer feature decides what a customer hears and where the contact goes next?"
    a: "A **flow**. It defines the customer experience from start to finish."
    facts: [flow]
---
An Amazon Connect Customer (formerly Amazon Connect) contact center follows a flow: a set of blocks that greet the customer, ask questions, look up data and route the contact. Bots and functions plug into it.

### How it works

1. A contact arrives by phone, chat or message and enters a flow.
2. A Lex bot block understands what the customer says, types or enters on the keypad.
3. A Lambda block reads or updates data in DynamoDB, a customer relationship system or another service.
4. The flow stores the results as contact attributes and picks the next step.
5. If self-service is not enough, the flow sends the contact to an agent.

| Need | Add to the flow |
|---|---|
| Understand natural speech or text | Amazon Lex bot |
| Read or update business data | AWS Lambda function |
| Keep a value for later steps | Contact attribute |

### Exam cues

- If the question says callers explain their need in their own words, think Lex in the flow, because it understands natural language.
- If the question says show or use customer records during the call, think Lambda in the flow, because it reaches other systems.

### Remember

- Lambda in a flow: 8 seconds for one function, 20 seconds for a sequence.
- Lex V2, not V1.

> **Trap:** Lex understands the request but does not hold the business data. The flow needs a Lambda function for the lookup.
