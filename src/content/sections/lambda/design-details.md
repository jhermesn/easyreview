---
title: EFS and function URL access
level: associate
order: 120
facts:
  - id: efs-auth
    text: For EFS IAM client authorization, EFS evaluates the file-system resource policy together with the client identity policy.
    source: https://docs.aws.amazon.com/efs/latest/ug/iam-access-control-nfs-efs.html#iam-access-control-nfs-efs
  - id: efs-policy-allow
    text: For same-account EFS IAM client authorization, an allow in either identity or file-system policy can grant an action; an allow in both is not required.
    source: https://docs.aws.amazon.com/efs/latest/ug/iam-access-control-nfs-efs.html#iam-access-control-nfs-efs
  - id: efs-actions
    text: EFS ClientMount grants read access, ClientWrite grants write access, and ClientRootAccess grants root-user access.
    source: https://docs.aws.amazon.com/efs/latest/ug/iam-access-control-nfs-efs.html#efs-filesystempolicy-actions
  - id: policy-explicit-deny
    text: An explicit deny in an applicable IAM identity or resource policy overrides an allow.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html#reference_policies_evaluation-logic
  - id: lambda-url-scp-auth
    text: An SCP can use lambda:FunctionUrlAuthType to deny creation or updates of Lambda function URLs with a specified authentication type.
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html#urls-governance
  - id: function-url-cross-account
    text: "A caller in another account invoking a Lambda function URL with AWS_IAM needs both invocation actions in its identity policy and corresponding permission in the target function resource policy."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html#urls-auth-iam
  - id: function-url-cors
    text: "Lambda function URL CORS settings specify which browser origins, methods, and request headers may access the endpoint."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html#urls-cors
  - id: env-helpers
    text: "Beyond encryption at rest, the Lambda console can turn on helpers for encryption in transit, which encrypt chosen environment variables client-side with a KMS key before they are sent."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars-encryption.html#configuration-envvars-encryption
  - id: env-helpers-decrypt
    text: Lambda console encryption helpers require function code and execution role permission to decrypt selected environment variables.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars-encryption.html
  - id: env-encryption
    text: Lambda encrypts environment variables at rest with an AWS managed KMS key by default; a customer managed key can be configured.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars-encryption.html#configuration-envvars-encryption
  - id: env-key-permissions
    text: A customer managed KMS key lets a user control who can decrypt Lambda environment variables in the console.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars-encryption.html
  - id: env-secrets
    text: AWS recommends Secrets Manager for sensitive values such as database credentials and API keys rather than environment variables.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars
  - id: execution-environment-log-stream
    text: "A Lambda execution environment writes to one CloudWatch Logs stream throughout its lifetime, so invocations that reuse that environment share a stream."
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html#monitoring-cloudwatchlogs-console
  - id: idempotent
    text: An idempotent operation produces no extra side effects when repeated with the same input.
    source: https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/
  - id: stable-key
    text: An idempotency key identifies a business operation using stable input fields; changing timestamps or random fields can defeat deduplication.
    source: https://aws.amazon.com/blogs/compute/handling-lambda-functions-idempotency-with-aws-lambda-powertools/
  - id: persistent-result
    text: Idempotency can store a key and result in durable storage such as DynamoDB and return the existing result for a duplicate.
    source: https://aws.amazon.com/blogs/compute/handling-lambda-functions-idempotency-with-aws-lambda-powertools/
  - id: concurrent-lock
    text: An idempotency lock acquired before processing prevents concurrent invocations from both treating the same operation as new.
    source: https://aws.amazon.com/blogs/compute/handling-lambda-functions-idempotency-with-aws-lambda-powertools/
  - id: partial-side-effects
    text: If an operation succeeds before idempotency state is saved and the invocation then fails, a retry can repeat the side effect.
    source: https://aws.amazon.com/blogs/compute/handling-lambda-functions-idempotency-with-aws-lambda-powertools/
  - id: reuse-cache
    text: Static assets cached in /tmp can be reused by subsequent invocations in the same environment.
    source: https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html#best-practices
  - id: env-not-evaluated
    text: "Lambda doesn't evaluate environment variables before the invocation: every value is a literal string, so any expansion must happen in the function code."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html
cards:
  - id: lambda-033
    q: A same-account Lambda client uses IAM authorization for EFS. Must both its role policy and the EFS file-system policy contain an allow for every action?
    a: No. EFS evaluates the policies together; an allow in either can grant an action. ClientMount grants read access, while ClientWrite grants write access. An applicable explicit deny still overrides an allow.
    trap: true
    facts:
      - efs-auth
      - efs-policy-allow
      - efs-actions
      - policy-explicit-deny
  - id: lambda-086
    q: An organization wants to control which authentication types can be configured for AWS Lambda function URLs across its accounts. What control can it use?
    a: Use a service control policy to deny creation or updates of function URLs with a specified authentication type.
    facts: [lambda-url-scp-auth]
  - id: lambda-089
    q: "A role in another AWS account has both Lambda function URL invocation actions in its identity policy. What target-side permission is still required for AWS_IAM access?"
    a: "A function resource-based policy allowing that caller to use both lambda:InvokeFunctionUrl and lambda:InvokeFunction. Cross-account URL access requires both sides."
    facts: [function-url-cross-account]
  - id: lambda-091
    q: "A browser application on another domain calls an AWS Lambda function URL using a custom request header. Which endpoint settings control the permitted origin and header?"
    a: "Configure the function URL's CORS `AllowOrigins` and `AllowHeaders` settings, along with the required methods."
    facts: [function-url-cors]
  - id: lambda-082
    q: What must a Lambda function have to use environment variables encrypted with console encryption helpers?
    a: Code to decrypt the values and permission for its execution role to call kms:Decrypt.
    facts: [env-helpers, env-helpers-decrypt]
  - id: lambda-083
    q: How can an administrator control who can decrypt Lambda environment variables in the console?
    a: Use a customer managed KMS key and control its decrypt permissions.
    facts: [env-encryption, env-key-permissions]
  - id: lambda-046
    q: What encryption and secret-storage choices apply to Lambda environment variables?
    a: Lambda encrypts them at rest using an AWS managed KMS key by default; a customer managed key is optional. AWS recommends Secrets Manager for credentials and API keys.
    facts:
      - env-encryption
      - env-secrets
  - id: lambda-068
    q: "Lambda environment variables hold third-party API keys that must also be protected in transit, not only at rest. What does Lambda offer?"
    a: "Console helpers for encryption in transit: they encrypt the chosen variables client-side with a KMS key, and the function decrypts them at runtime."
    facts: [env-helpers]
  - id: lambda-090
    q: "An AWS Lambda function writes several invocation request IDs into one CloudWatch Logs stream. Does each invocation need a separate stream?"
    a: "No. One execution environment keeps the same stream for its lifetime; invocations reusing that environment share it."
    facts: [execution-environment-log-stream]
  - id: lambda-017
    q: How should a Lambda automation prevent duplicate events from repeating a business operation?
    a: Use a stable idempotency key and persistent state, such as DynamoDB, to recognize completed operations. Protect concurrent attempts with a lock; make individual side effects safe to retry.
    facts:
      - idempotent
      - stable-key
      - persistent-result
      - concurrent-lock
      - partial-side-effects
  - id: lambda-036
    q: A Lambda automation keeps processed-event IDs only in memory or /tmp. Is that a reliable duplicate-processing guard?
    a: No. Local reuse applies only within the same execution environment. Store idempotency state in persistent storage such as DynamoDB.
    trap: true
    facts:
      - reuse-cache
      - persistent-result
  - id: lambda-236
    q: "An AWS Lambda environment variable is set to an expression that refers to another variable. What does the function code read?"
    a: "The literal text of the expression. Lambda doesn't expand environment variables before the invocation.\nResolve the reference in the function code."
    trap: true
    facts: [env-not-evaluated]
---
Lambda clients and function URLs use different access controls for file systems, callers, and browser requests, and environment variables have their own encryption choices. Knowing which policy or setting applies helps identify the missing permission or configuration.

### How it works

1. For Amazon EFS IAM client authorization, EFS evaluates the client identity policy together with the file-system resource policy. In the same account, an allow in either policy can grant an action; an applicable explicit deny overrides an allow.
2. Choose the EFS client actions for the access needed: `ClientMount` grants read access, `ClientWrite` grants write access, and `ClientRootAccess` grants root-user access.
3. For cross-account access to a Lambda function URL using `AWS_IAM`, allow both `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction` in the caller's identity policy and grant corresponding permissions in the function resource policy.
4. Use a service control policy (SCP) with `lambda:FunctionUrlAuthType` to deny function URL creation or updates with a specified authentication type.
5. Configure cross-origin resource sharing (CORS) on the function URL to specify permitted browser origins, methods, and request headers.
6. Lambda encrypts environment variables at rest with an AWS managed KMS key by default. Choose a customer managed key to control who can decrypt them in the console. For credentials and API keys, AWS recommends Secrets Manager instead.
7. For protection in transit, turn on the console encryption helpers: they encrypt chosen variables client-side with a KMS key. The function code then decrypts them, and its execution role needs permission to decrypt.
8. An execution environment writes to one CloudWatch Logs stream for its whole lifetime, so invocations that reuse it share that stream and one stream can hold many request IDs.

### Exam cues

- If the question says a same-account Lambda client needs EFS read access, think `ClientMount` allowed in either the identity or file-system policy, because EFS evaluates both policies together.
- If the question says an organization must prevent function URLs without `AWS_IAM`, think an SCP using `lambda:FunctionUrlAuthType`, because it can deny unwanted URL configurations.
- If the question says a cross-account caller has both URL invocation actions in its identity policy, think the target function resource policy, because it must also grant corresponding permissions.
- If the question says a browser on another domain sends a custom header to a function URL, think CORS settings, because they specify permitted origins and headers.
- If the question says limit who can decrypt Lambda environment variables, think a customer managed KMS key, because its permissions control decryption.
- If the question says environment variables must also be protected in transit, think the console encryption helpers, because they encrypt values client-side before sending.
- If the question says one log stream holds several invocation request IDs, think execution environment reuse, because a stream lasts as long as its environment.
- If the question says a Lambda function must not repeat an operation for a duplicate event, think an idempotency key with state in durable storage such as DynamoDB, because memory and /tmp last only as long as one execution environment.

### Remember

- EFS client actions distinguish read, write, and root-user access.
- Cross-account `AWS_IAM` function URL access needs both invocation actions on the caller and corresponding target-side permissions.
- Function URL CORS settings specify origins, methods, and request headers.
- Environment variables are encrypted at rest by default; helpers add client-side encryption, and the function must decrypt.
- Environment variable values are literal strings; Lambda does not expand them.

> **Trap:** Same-account EFS IAM client authorization does not require an allow in both policies. An applicable explicit deny still overrides an allow.
