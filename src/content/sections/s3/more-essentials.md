---
title: S3 costs, transfers, and MFA Delete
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
    q: A company estimates Amazon S3 costs. Should it budget for requests as well as storage?
    a: Yes. Amazon S3 charges for requests, with pricing depending on the request type and storage class.
    facts:
    - request-pricing
  - id: s3-215
    q: "Which Amazon S3 operations require MFA when MFA Delete is enabled?"
    a: "Permanent version deletion and changes to the bucket versioning state."
    facts: [mfa-delete]
  - id: s3-221
    q: "How does Amazon S3 price internet data transfer in each direction?"
    a: "Internet transfer in is free; transfer out is subject to pricing and applicable allowances."
    facts: [internet-transfer]
  - id: s3-234
    q: An application transfers objects to and from Amazon S3. Which feature provides an acceleration endpoint
      for these transfers?
    a: Amazon S3 Transfer Acceleration. Its endpoint supports object uploads and downloads.
    facts:
    - acceleration-download
  - id: s3-235
    q: A company estimates the cost of an Amazon S3 event-driven workflow. Which services can add charges when
      S3 sends Event Notifications?
    a: The destination services can add charges. S3 Event Notifications have no additional S3 notification charge.
    facts:
    - event-notification-cost
---
Amazon S3 offers options for transferring objects and adding authentication to sensitive versioning operations. Understanding request, transfer and notification charges helps estimate costs.

### How it works

1. GET and COPY request charges depend on the request type and storage class.
2. Internet data transfer into S3 is free. Transfer out is subject to pricing and applicable allowances.
3. S3 Transfer Acceleration supports both GET and PUT requests through its acceleration endpoint.
4. When MFA Delete is enabled, permanently deleting an object version or changing the bucket versioning state requires additional authentication.
5. S3 Event Notifications have no additional S3 notification charge, but destination services can charge.

### Exam cues

- If the question says estimate GET or COPY request costs, think request type and storage class, because both affect charges.
- If the question says transfer data over the internet, think free transfer in and priced transfer out, because outbound transfer is subject to pricing and applicable allowances.
- If the question says download or upload with Transfer Acceleration, think GET or PUT through the acceleration endpoint, because it supports both requests.
- If the question says add authentication for permanent version deletion or versioning state changes, think MFA Delete, because it requires additional authentication for those operations.
- If the question says estimate Event Notification costs, think destination service charges, because S3 adds no notification charge.

### Remember

- Internet transfer into S3 is free; transfer out is subject to pricing and applicable allowances.
- MFA Delete covers permanent version deletion and changes to bucket versioning state.
- Event Notifications have no additional S3 notification charge; destination charges can apply.

> **Trap:** Transfer Acceleration supports downloads as well as uploads. Use its acceleration endpoint for GET and PUT requests.
