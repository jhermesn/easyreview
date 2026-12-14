---
title: AWS Certificate Manager operations and troubleshooting
level: associate
order: 40
facts:
  - id: ses-smime
    text: "Amazon SES can sign email with an S/MIME certificate imported into ACM."
    source: https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-smime.html
  - id: ses-smime-setup
    text: "For SES S/MIME signing, associate a suitable imported ACM certificate with the verified email identity for the matching From address, enable signing on a configuration set, send using that configuration set, and ensure the certificate association is ACTIVE."
    source: https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-smime.html
cards:
  - id: acm-027
    q: "How can Amazon SES use an imported ACM certificate for email signing?"
    a: "Attach the suitable imported ACM S/MIME certificate to the verified SES email identity for the matching From address, enable S/MIME signing on a configuration set, and send using that configuration set. The certificate association must be ACTIVE."
    facts: [ses-smime, ses-smime-setup]
---
AWS Certificate Manager (ACM) can hold an imported S/MIME certificate that Amazon SES uses to sign email. Signing depends on both the certificate association and the sending configuration.

### How it works

1. Import a suitable S/MIME certificate into ACM.
2. Associate it with the verified SES email identity matching the From address, and ensure the association is ACTIVE.
3. Enable S/MIME signing on a configuration set and send using that configuration set.

### Exam cues

- If the question says SES must sign email using an ACM certificate, think an imported S/MIME certificate, because SES supports it for email signing.
- If the question says an imported certificate is present but SES signing needs setup, think matching verified email identity and ACTIVE association, because the certificate must be associated with that identity.
- If the question says enable S/MIME signing for outgoing SES email, think the sending configuration set, because signing must be enabled there and the message must use that set.

### Remember

- The certificate must suit S/MIME signing and match the From address.
- The certificate association must be ACTIVE.
- Sending must use the configuration set with signing enabled.

> **Trap:** Importing a certificate into ACM alone does not complete SES S/MIME signing setup. Associate it with the verified identity and use the signing configuration set.
