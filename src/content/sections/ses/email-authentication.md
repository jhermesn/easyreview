---
title: Sender authentication with SPF and DKIM
level: associate
order: 15
facts:
  - id: spf-txt-record
    text: "With a custom MAIL FROM domain, you publish the SPF record that authorizes SES as a DNS record of type TXT, alongside an MX record."
    source: https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-spf.html
  - id: easy-dkim
    text: "With Easy DKIM, SES signs every message from a domain identity with a 2048-bit DKIM key after you add DNS records, which SES can create automatically when the domain uses Route 53."
    source: https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-dkim-easy.html
  - id: sandbox
    text: "A new Amazon SES account starts in a sandbox, separate for each Region, that can send only to verified addresses and domains or the mailbox simulator, up to 200 messages in 24 hours and 1 message per second."
    source: https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html
  - id: production-access
    text: "After production access is granted, SES can send to any recipient, but every sender identity must still be verified."
    source: https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html
cards:
  - id: ses-007
    q: "Receiving mail servers reject some email that a company sends with Amazon SES from its own domain hosted in Route 53. Which DNS record helps them verify that SES may send for the domain?"
    a: "An SPF record, published as a TXT record, that authorizes Amazon SES to send mail for the domain."
    facts: [spf-txt-record]
  - id: ses-008
    q: "A company verifies its Route 53 domain in Amazon SES and wants receivers to see a valid DKIM signature on its mail with the least effort. What should a CloudOps engineer turn on?"
    a: "Easy DKIM. SES signs each message with a 2048-bit DKIM key, and it can create the required DNS records in Route 53 automatically."
    facts: [easy-dkim]
  - id: ses-009
    q: "An application in a new account sends test email with Amazon SES to verified addresses, but email to customers is rejected. What is the cause?"
    a: "The account is still in the **SES sandbox** in that Region, which sends only to verified addresses, verified domains and the mailbox simulator.\nRequest production access."
    facts: [sandbox, production-access]
  - id: ses-010
    q: "An Amazon SES account has production access. Can it now send from an address that nobody verified?"
    a: "No. Production access removes the limit on recipients, not on senders.\nEvery sender address or domain must be verified."
    trap: true
    facts: [production-access]
---
Receiving mail servers check that a message really comes from the domain it claims. Amazon SES supports two checks for that: SPF, which lists who may send for a domain, and DKIM, which signs each message.

### How it works

1. Verify the sending domain in SES.
2. For DKIM, turn on Easy DKIM for the domain identity and publish the DNS records it gives you. With Route 53, SES can create them for you. SES then signs each message with a 2048-bit key.
3. For SPF with a custom MAIL FROM domain, publish an SPF record of type TXT that authorizes SES, plus the MX record the custom MAIL FROM domain needs.
4. If receivers still reject mail, check that these DNS records exist and match what SES expects.
5. Request production access in each Region you send from. Until then, the SES sandbox sends only to verified recipients.

### Exam cues

- If the question says receiving servers reject SES mail from a company domain, think an SPF record published as a DNS TXT record, because it tells receivers that SES may send for the domain.
- If the question says sign SES mail with the least effort on a Route 53 domain, think Easy DKIM, because SES can add the DNS records itself.
- If the question says a new SES account reaches only verified recipients, think the sandbox, and request production access.

### Remember

- SPF is published as a TXT record; DKIM uses the records Easy DKIM generates.
- Easy DKIM keys are 2048 bits.
- Sandbox: 200 messages in 24 hours, 1 per second, verified recipients only, separate for each Region.

> **Trap:** The custom MAIL FROM domain needs both records: the MX record does not replace the SPF TXT record that authorizes SES.
