---
title: Transport security
level: associate
order: 20
facts:
  - id: api-https
    text: All communications with the Amazon SES API use HTTPS encrypted with TLS.
    source: https://docs.aws.amazon.com/ses/latest/dg/security-protocols.html
  - id: opportunistic-tls
    text: By default, Amazon SES uses opportunistic TLS via STARTTLS when delivering email to receiving mail servers, and a configuration set can enforce a required TLS policy that drops delivery if TLS cannot be negotiated.
    source: https://docs.aws.amazon.com/ses/latest/dg/security-protocols.html
  - id: smtp-tls
    text: Client connections to the Amazon SES SMTP interface require encryption using either STARTTLS or TLS wrapper.
    source: https://docs.aws.amazon.com/ses/latest/dg/security-protocols.html
  - id: spf-txt-record
    text: "With a custom MAIL FROM domain, you publish the SPF record that authorizes SES as a DNS record of type TXT, alongside an MX record."
    source: https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-spf.html
cards:
  - id: ses-005
    q: An application sends email through Amazon SES and compliance forbids unencrypted fallback when delivering to a receiving mail server. How should you enforce TLS?
    a: "Configure a required TLS policy on an Amazon SES configuration set.\n- By default, SES uses opportunistic TLS and falls back to plaintext if the receiver does not support STARTTLS.\n- A required TLS policy drops the message instead of sending unencrypted."
    trap: true
    facts: [opportunistic-tls]
  - id: ses-006
    q: Which two encryption mechanisms does the Amazon SES SMTP interface support for client connections?
    a: "STARTTLS and TLS wrapper.\n- STARTTLS upgrades a plaintext connection to TLS, while TLS wrapper starts with TLS immediately."
    facts: [smtp-tls]
  - id: ses-007
    q: "Receiving mail servers reject some email that a company sends with Amazon SES from its own domain hosted in Route 53. Which DNS record helps them verify that SES may send for the domain?"
    a: "An SPF record, published as a TXT record, that authorizes Amazon SES to send mail for the domain."
    facts: [spf-txt-record]
---
Amazon SES encrypts API requests with HTTPS and supports TLS for both incoming SMTP client connections and outgoing mail delivery.

### How it works

1. Calls to the Amazon SES API use HTTPS with TLS.
2. Clients connecting to the Amazon SES SMTP interface must encrypt the connection using STARTTLS or TLS wrapper.
3. When delivering mail to a receiving server, Amazon SES uses opportunistic TLS with STARTTLS by default, or enforces TLS when a configuration set requires it.

### Exam cues

- If the question says receiving servers reject SES mail from a company domain, think an SPF record published as a DNS TXT record, because it tells receivers that SES may send for the domain.
- If the question says prevent plaintext fallback when Amazon SES delivers email, think a configuration set with a required TLS policy, because default opportunistic TLS falls back to plaintext.
- If the question says connect a mail client to the Amazon SES SMTP interface, think STARTTLS or TLS wrapper, because SMTP connections to SES require encryption.

### Remember

- Amazon SES API: HTTPS with TLS.
- Amazon SES SMTP interface: STARTTLS or TLS wrapper.
- Outbound delivery: opportunistic TLS by default; required TLS via configuration set.

> **Trap:** Default Amazon SES outbound delivery uses opportunistic TLS and falls back to plaintext if the receiving server does not support STARTTLS.
