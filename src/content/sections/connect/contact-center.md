---
title: Contact center
level: foundational
order: 10
facts:
  - id: rename
    text: Amazon Connect Customer is the current name of the product previously called Amazon Connect; Amazon Connect is now a set of agentic AI solutions for business functions.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html#what-is-amazon-connect
  - id: purpose
    text: Amazon Connect Customer builds and manages customer communication experiences, connecting customers to agents with intelligent routing and real-time performance tracking.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html#what-is-amazon-connect
  - id: channels
    text: Customers contact the contact center through the method they choose, and agents help them solve issues they can't resolve alone.
    source: https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html#what-is-amazon-connect
  - id: chime-eos
    text: "AWS ended support for the Amazon Chime meetings and chat service on February 20, 2026; its console and application resources are no longer available."
    source: https://docs.aws.amazon.com/chime/latest/ag/what-is-chime.html#what-is-chime
  - id: telephony
    text: "Amazon Connect Customer handles inbound and outbound contacts by voice, chat and messaging, and AWS manages the telephone network, so you claim phone numbers instead of running contracts with phone vendors."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/connect-feature-overview.html
  - id: softphone
    text: "Agents take calls over the internet from a computer with the Amazon Connect Customer softphone."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/connect-feature-overview.html
  - id: pay-per-use
    text: "Amazon Connect Customer scales with demand without hardware for you to manage, and you pay for what you use."
    source: https://docs.aws.amazon.com/connect/latest/adminguide/connect-feature-overview.html
cards:
  - id: connect-001
    q: A company wants a cloud-based contact center where customers call or chat and are routed to agents. Which AWS service fits?
    a: Amazon Connect, now named Amazon Connect Customer.
    facts: [purpose, rename]
  - id: connect-002
    q: Which business application service on AWS routes customer contacts to agents and tracks performance in real time?
    a: Amazon Connect (Amazon Connect Customer).
    facts: [purpose]
  - id: connect-003
    q: Is Amazon Connect the AWS service for sending marketing email campaigns?
    a: No. Connect runs contact centers; bulk and transactional email is Amazon SES.
    trap: true
    facts: [purpose]
  - id: connect-004
    q: "A question offers Amazon Chime and Amazon Connect for improving business communication and customer service. What changed for Chime?"
    a: "AWS ended support for Amazon Chime on February 20, 2026, so it is no longer an option. Amazon Connect remains the AWS contact-center service."
    trap: true
    facts: [chime-eos]
  - id: connect-005
    q: "A company replaces an on-premises call center. Which phone hardware does Amazon Connect need at its offices?"
    a: "None that you manage. AWS runs the telephony, and agents take calls in a **softphone** on a computer with internet access.\nYou pay for what you use."
    facts: [telephony, softphone, pay-per-use]
---
Amazon Connect runs a contact center in the cloud: phone and chat with customers, routing to the right agent, and real-time performance tracking. The contact center product is now called Amazon Connect Customer.

### How it works

1. Customers reach the contact center through the channel they prefer.
2. Routing sends each contact to an agent who can help.
3. Supervisors track performance in real time.

### Exam cues

- If the question says contact center, call center or customer service agents, think Amazon Connect.

### Remember

- Business application service; renamed Amazon Connect Customer.
- Managed telephony, a softphone for agents and pay for use.

> **Trap:** Amazon Connect is not AWS Direct Connect. One is a contact center, the other a private network link.
