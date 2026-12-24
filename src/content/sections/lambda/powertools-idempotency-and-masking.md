---
title: "Powertools: idempotency and data masking"
level: associate
order: 85
facts:
  - id: idem-key-subset
    text: "In the Powertools idempotency utility, event_key_jmespath selects the part of the event that forms the idempotency key."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/
  - id: idem-expiry
    text: "Powertools idempotency records expire after 3,600 seconds by default (expires_after_seconds); after that, the same key starts a new transaction."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/
  - id: idem-local-cache
    text: "Powertools idempotency can cache results in memory with use_local_cache, which is off by default; the cache is local to one Lambda execution environment."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/
  - id: idem-payload-validation
    text: "With payload_validation_jmespath, Powertools idempotency compares chosen fields with the earlier call and fails fast when they changed under the same key; without it, the earlier result is returned."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/
  - id: mask-erase
    text: "The Powertools data masking utility can irreversibly erase chosen fields in memory, including nested ones, by replacing their values."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/data_masking/
  - id: mask-encrypt
    text: "The Powertools data masking utility can also encrypt data with an AWS KMS key; a function whose role has kms:Decrypt on that key can decrypt it later."
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/data_masking/
cards:
  - id: lambda-220
    q: "Retries of one order reach an AWS Lambda function with a different timestamp each time, so Powertools idempotency treats them as new. What should be configured?"
    a: "Set `event_key_jmespath` to the stable field, such as the order ID.\nThe key is then built from that part of the event only."
    facts: [idem-key-subset]
  - id: lambda-221
    q: "An identical event must not be processed again for 24 hours, but Powertools idempotency lets it through after an hour. What should change?"
    a: "Raise `expires_after_seconds`. Records expire after 3,600 seconds by default, and then the same key starts a new transaction."
    facts: [idem-expiry]
  - id: lambda-222
    q: "A second payment request reaches an AWS Lambda function with the same idempotency key and a different amount. What does Powertools idempotency do by default, and how can it reject the request?"
    a: "By default it returns the earlier result.\nSet `payload_validation_jmespath` to the amount, so a changed value under the same key fails fast."
    trap: true
    facts: [idem-payload-validation]
  - id: lambda-223
    q: "Two execution environments of one AWS Lambda function receive the same event. Does the in-memory cache of Powertools idempotency detect the duplicate?"
    a: "No. The cache is local to one execution environment.\nThe shared persistence store detects it; the cache only saves calls to that store."
    trap: true
    facts: [idem-local-cache]
  - id: lambda-224
    q: "An AWS Lambda function logs customer records with Powertools data masking. When should a field be erased, and when encrypted?"
    a: "Erase it when nobody needs the value again, because that can't be undone.\nEncrypt it when a role with `kms:Decrypt` on the key must recover the value."
    facts: [mask-erase, mask-encrypt]
---
Powertools for AWS Lambda is a library of ready-made utilities for functions. The idempotency utility stops a repeated event from doing its work twice. The data masking utility hides sensitive fields before data is logged or stored.

### How it works

1. The idempotency utility builds a key from the event, or from the part that `event_key_jmespath` selects, and looks for it in the persistence store.
2. A key found before it expires returns the saved result. The default lifetime is 3,600 seconds, set with `expires_after_seconds`.
3. `use_local_cache` keeps results in the memory of one execution environment to save calls. `payload_validation_jmespath` rejects a repeated key whose checked fields changed.
4. The data masking utility erases or encrypts chosen fields, including nested ones. Erasing is final. Encrypting uses AWS KMS and can be reversed with permission on the key.

### Exam cues

- If the question says duplicates differ only in a timestamp or request ID, think `event_key_jmespath`, because the key should use stable business fields.
- If the question says the same key with a changed amount must be refused, think `payload_validation_jmespath`, because the default returns the earlier result.
- If the question says log an object without its personal fields, think erase, because the values never need to come back.
- If the question says support staff must sometimes see the original value, think encrypt with AWS KMS, because erased data can't be recovered.

### Remember

- Idempotency record lifetime: 3,600 seconds by default.
- Local cache: off by default, one execution environment only.
- Erase is irreversible; encrypt can be reversed with the KMS key.

> **Trap:** The local cache does not stop duplicates that land in different execution environments. The persistence store does.
