---
title: Secret versions and runtime access
level: associate
order: 10
facts:
  - id: values
    text: A Secrets Manager secret contains a string or binary value and metadata; JSON key-value pairs
      can hold several related string values.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html
  - id: encryption
    text: Secrets Manager encrypts stored secret values using a KMS key and encrypts secrets in transit.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html#whats-in-a-secret-metadata
  - id: new-version
    text: Changing or rotating a secret value creates a new encrypted secret version.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html#term_version
  - id: labels
    text: AWSCURRENT identifies the current secret version, AWSPREVIOUS the previous version, and
      AWSPENDING a pending rotation version.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html#term_version
  - id: default-version
    text: GetSecretValue returns AWSCURRENT if neither VersionId nor VersionStage is specified.
    source: https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html#API_GetSecretValue_RequestParameters
  - id: permission
    text: GetSecretValue requires secretsmanager:GetSecretValue; a customer managed KMS key also
      requires kms:Decrypt.
    source: https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html
  - id: audit
    text: Retrieving a Secrets Manager secret generates a CloudTrail log entry.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
  - id: ecs-injection
    text: ECS injects a referenced secret when a container starts; later rotation requires a new task or
      forced service deployment to update the injected value.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html
  - id: ecs-exposure
    text: Code, logs, and debugging tools inside an ECS container can access its environment variables.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html
  - id: stored-vs-target
    text: Credential rotation updates both the stored secret and the credential in the target database
      or service.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html
  - id: private-endpoint
    text: "A Secrets Manager interface VPC endpoint provides a private connection through AWS PrivateLink; enabling private DNS lets clients keep using the service's standard Regional DNS name."
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/vpc-endpoint-overview.html
  - id: lambda-db-secret
    text: "AWS recommends Secrets Manager over Lambda environment variables for database credentials."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html
  - id: lambda-runtime-secret
    text: "A Lambda function can retrieve database credentials from Secrets Manager at runtime."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-secrets-manager.html
  - id: deletion-recovery-window
    text: "Secrets Manager does not delete a secret at once: it makes the secret inaccessible and schedules deletion after a recovery window of at least seven days, during which restore-secret can bring it back."
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/manage_delete-secret.html
  - id: beanstalk-refresh
    text: "Elastic Beanstalk environment variables that reference a Secrets Manager secret do not automatically refresh after rotation."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/AWSHowTo.secrets.env-vars.html
  - id: secret-policy
    text: A cross-account Secrets Manager read requires a secret resource policy allowing the consumer
      principal and an identity policy allowing that principal to read the secret.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples_cross.html
  - id: key-type
    text: Cross-account secret access cannot use aws/secretsmanager; encrypt with a customer managed KMS
      key.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples_cross.html
  - id: key-policy
    text: A cross-account reader needs kms:Decrypt allowed by both the owning key policy and its own
      identity policy.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/auth-and-access_examples_cross.html
  - id: arn
    text: GetSecretValue requires an ARN for another account secret; AWS recommends a complete ARN
      rather than a partial ARN.
    source: https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html#API_GetSecretValue_RequestParameters
  - id: cache-hour
    text: The Secrets Manager Python caching component refreshes secrets every hour by default and
      allows configuring the refresh interval.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets_cache-python.html
  - id: cache-invalidation
    text: The Secrets Manager Python caching component does not implement cache invalidation and is not
      security hardened.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets_cache-python.html
  - id: cache
    text: AWS recommends client-side caching of secret values to improve retrieval speed and reduce API
      costs.
    source: https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_GetSecretValue.html
  - id: logs
    text: For Lambda rotation failures, AWS recommends starting with CloudWatch logs and checking that
      every rotation step was attempted.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot_rotation.html
  - id: network
    text: A Lambda rotation function needs network access to both Secrets Manager and the target
      database or service; check endpoint access and security group rules.
    source: https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot_rotation.html
cards:
  - id: secrets-manager-011
    q: What does Secrets Manager return when GetSecretValue has no VersionId or VersionStage?
    a: The AWSCURRENT version. AWSPREVIOUS selects the previous version, and AWSPENDING identifies a
      pending rotation version.
    facts:
      - default-version
      - labels
  - id: secrets-manager-013
    q: An application reads a Secrets Manager secret encrypted with a customer managed KMS key. Which
      permissions are required?
    a: secretsmanager:GetSecretValue on the secret and kms:Decrypt on the key.
    facts:
      - permission
  - id: secrets-manager-014
    q: An ECS service still uses an old Secrets Manager password after rotation. How does it receive an
      updated environment value?
    a: Launch new tasks, such as through a forced service deployment. Secrets injected at container
      startup do not update automatically.
    facts:
      - ecs-injection
  - id: secrets-manager-038
    q: "A VPC-connected AWS Lambda function must retrieve an AWS Secrets Manager value over a private connection while keeping the standard Regional service name. What should the team configure?"
    a: "A Secrets Manager interface VPC endpoint with private DNS enabled. The standard Regional name then reaches the service through the private endpoint."
    facts: [private-endpoint]
  - id: secrets-manager-039
    q: "Should an AWS Lambda function keep the database credentials it needs at runtime in its environment variables?"
    a: "No. AWS recommends AWS Secrets Manager for database credentials rather than Lambda environment variables."
    facts: [lambda-db-secret]
  - id: secrets-manager-040
    q: "How can an AWS Lambda function obtain database credentials without embedding their values in its configuration?"
    a: "Retrieve a Secrets Manager secret at runtime, for example with the parameters and secrets Lambda extension."
    facts: [lambda-runtime-secret]
  - id: secrets-manager-041
    q: "An operator deleted an AWS Secrets Manager secret yesterday, and an application now fails without it. Can the secret be recovered?"
    a: "Yes, while its recovery window lasts (at least seven days): restore the secret before the deletion date."
    facts: [deletion-recovery-window]
  - id: secrets-manager-042
    q: "Does AWS Elastic Beanstalk automatically refresh environment variables after a Secrets Manager secret rotates?"
    a: "No. Refresh the environment to retrieve the updated value."
    facts: [beanstalk-refresh]
  - id: secrets-manager-008
    q: An application must read a Secrets Manager secret in another account. What permissions and
      encryption are required?
    a: Allow the consumer principal in the secret resource policy and its identity policy. Use a
      customer managed KMS key, with kms:Decrypt allowed by its key policy and the consumer identity
      policy. Retrieve using the secret ARN.
    facts:
      - secret-policy
      - key-type
      - key-policy
      - arn
    trap: true
  - id: secrets-manager-022
    q: What is the default refresh interval of the Secrets Manager Python caching component?
    a: One hour. The refresh interval is configurable; the component does not implement cache
      invalidation.
    facts:
      - cache-hour
      - cache-invalidation
  - id: secrets-manager-023
    q: An application uses the Secrets Manager Python cache and begins rejecting new database
      connections after rotation. What should the team inspect?
    a: Compare the cached credential with the current version and inspect the refresh configuration.
      Also check rotation logs and target connectivity before concluding that caching is the cause.
    facts:
      - cache
      - cache-hour
      - logs
      - network
---
Secrets Manager stores encrypted credentials separately from application code. A secret has metadata and versions of its value; applications retrieve the required version at runtime, meaning while the application is running.

### How it works

1. Store a string or binary value. A JSON object, a set of named key-value pairs, can hold related fields such as a username and password.
2. Secrets Manager encrypts the stored value with a KMS encryption key. A value change creates a new version, which is a saved copy of the encrypted value.
3. Use staging labels, names attached to versions, to identify their roles.

   | Label | Meaning |
   |---|---|
   | AWSCURRENT | Current value, returned by default |
   | AWSPREVIOUS | Previous value |
   | AWSPENDING | Value being prepared during rotation |

4. For private access from a VPC-connected Lambda function, create a Secrets Manager interface VPC endpoint. Enable private DNS to retain the standard Regional service name. Call GetSecretValue with permission to read the secret and, for a customer managed key, permission to decrypt with that key. Retrieval creates a CloudTrail audit event.
5. Account for how the consumer receives updates. ECS environment injection happens at container startup, so rotated values require new tasks. Environment variables are available to code, logs, and debugging tools inside the container.

### Exam cues

- If the question says an Elastic Beanstalk environment still has a rotated secret, think refresh the environment, because secret-backed environment variables do not update automatically.
- If the question says avoid embedding database passwords in Lambda configuration, think runtime retrieval from Secrets Manager, because the function can retrieve the stored secret.
- If the question says a Lambda function needs database credentials, think Secrets Manager, because AWS recommends it over environment variables for sensitive values.
- If the question says read the current password without pinning a version, think GetSecretValue without version selectors, because AWSCURRENT is the default.
- If the question says ECS kept the old password after rotation, think new tasks, because startup injection does not refresh a running container.
- If the question says a secret was deleted by mistake, think restore during the recovery window, because deletion waits at least seven days.
- If the question says an application reads a secret often and must cut latency and API calls, think a client-side caching component, because it serves the secret from memory and refreshes it on an interval (one hour by default).

### Remember

- An interface VPC endpoint supplies a private Secrets Manager connection; private DNS preserves the standard service name.
- Retrieval requires secretsmanager:GetSecretValue and, for a customer managed key, kms:Decrypt.
- GetSecretValue defaults to AWSCURRENT.
- AWSPREVIOUS is a version label, not a command that changes the database password.
- Cross-account reads need the secret's resource policy, the caller's identity policy and a customer managed KMS key that allows decryption.

> **Trap:** Updating a Secrets Manager version does not refresh an environment variable already injected into a running ECS container.
