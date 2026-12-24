---
title: "Lambda secret caching and forced deletion"
level: associate
order: 45
facts:
  - id: extension-cache
    text: "The AWS Parameters and Secrets Lambda Extension serves secrets over a local HTTP interface from its cache and calls Secrets Manager only when the value is missing or expired."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-secrets-manager.html
  - id: extension-ttl
    text: "The AWS Parameters and Secrets Lambda Extension caches secrets for 300 seconds by default and can hold up to 1,000 secrets."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-secrets-manager.html
  - id: extension-ttl-zero
    text: "SECRETS_MANAGER_TTL accepts 0 to 300 seconds; 0 turns off the secret cache of the AWS Parameters and Secrets Lambda Extension."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/ps-integration-lambda-extensions.html
  - id: force-delete
    text: "DeleteSecret uses a recovery window of 7 to 30 days, 30 by default; ForceDeleteWithoutRecovery deletes the secret with no recovery window."
    source: https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_DeleteSecret.html
  - id: force-delete-async
    text: "Secrets Manager deletes a secret in an asynchronous background process, so a new secret with the same name can fail for a short time after a forced deletion."
    source: https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_DeleteSecret.html
cards:
  - id: secrets-manager-049
    q: "An AWS Lambda function calls Secrets Manager on every invocation and the API cost grows. What reduces the calls without custom cache code?"
    a: "The AWS Parameters and Secrets Lambda Extension.\nIt serves the secret from a local cache for 300 seconds by default."
    facts: [extension-cache, extension-ttl]
  - id: secrets-manager-046
    q: "A secret was rotated, and an AWS Lambda function that uses the AWS Parameters and Secrets Lambda Extension still gets the old value for some minutes. Why, and what can change?"
    a: "The extension keeps its cached value until the TTL ends, 300 seconds by default.\nSet a shorter `SECRETS_MANAGER_TTL`; 0 turns the cache off."
    trap: true
    facts: [extension-ttl, extension-ttl-zero]
  - id: secrets-manager-047
    q: "A test secret in AWS Secrets Manager must be deleted and created again with the same name today. How, and what can still go wrong?"
    a: "Delete it with `ForceDeleteWithoutRecovery`.\nThe deletion is asynchronous, so creating the same name at once can fail. Retry after a short wait."
    trap: true
    facts: [force-delete, force-delete-async]
---
A Lambda function that reads a secret on every invocation is slow and costs more, and a cache can return an old value after rotation. This section covers the cache settings that balance the two, and what happens when a secret is deleted at once.

### How it works

1. Add the extension as a layer. The function asks it for the secret on localhost.
2. The extension returns the cached value, or reads the secret from Secrets Manager when the value is missing or expired.
3. Choose `SECRETS_MANAGER_TTL`: 300 seconds is the default and the maximum, and a shorter value picks up rotated secrets faster.
4. Delete a secret with a recovery window. Force the deletion only when nobody can need the secret again.

### Exam cues

- If the question says reduce Secrets Manager calls from Lambda without custom code, think the extension, because it caches locally.
- If the question says a function must see a rotated value at once, think a shorter TTL or no cache, because cached values stay until they expire.
- If the question says a secret name can't be reused yet, think an asynchronous deletion or an open recovery window, because the old secret still exists.

### Remember

- Extension cache: 300 seconds by default, 0 turns it off.
- Recovery window: 30 days by default, 7 days minimum. `ForceDeleteWithoutRecovery` skips it.

> **Trap:** A forced deletion can't be undone, and the name is not free at that instant.
