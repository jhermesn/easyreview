---
title: "PLACEHOLDER s3/more-essentials"
level: foundational
order: 250
facts:
  - id: request-pricing
    text: "S3 request charges depend on the request type and storage class, including GET and COPY requests."
    source: https://aws.amazon.com/s3/pricing/
  - id: mfa-delete
    text: "S3 MFA Delete requires additional authentication to permanently delete an object version or change bucket versioning state."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/MultiFactorAuthenticationDelete.html
  - id: internet-transfer
    text: "Internet data transfer into S3 is free; outbound internet transfer is subject to pricing and applicable allowances."
    source: https://aws.amazon.com/s3/pricing/
  - id: acceleration-download
    text: "S3 Transfer Acceleration supports object GET and PUT requests through its acceleration endpoint."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration-getting-started.html
  - id: event-notification-cost
    text: "S3 Event Notifications have no additional S3 notification charge; destination services can incur charges."
    source: https://aws.amazon.com/s3/faqs/
cards:
  - id: s3-213
    q: "What affects the cost of Amazon S3 GET and COPY requests?"
    a: "The request type, storage class and number of requests."
    facts: [request-pricing]
  - id: s3-215
    q: "Which Amazon S3 operations require MFA when MFA Delete is enabled?"
    a: "Permanent version deletion and changes to the bucket versioning state."
    facts: [mfa-delete]
  - id: s3-221
    q: "How does Amazon S3 price internet data transfer in each direction?"
    a: "Internet transfer in is free; transfer out is subject to pricing and applicable allowances."
    facts: [internet-transfer]
  - id: s3-234
    q: "Can Amazon S3 Transfer Acceleration support downloads as well as uploads?"
    a: "Yes. Its acceleration endpoint supports GET and PUT requests."
    facts: [acceleration-download]
  - id: s3-235
    q: "Does Amazon S3 charge an additional fee for Event Notifications?"
    a: "No additional S3 notification fee applies; destination services can charge."
    facts: [event-notification-cost]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
