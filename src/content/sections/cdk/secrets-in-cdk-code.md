---
title: Secrets in CDK apps and secret detection in repositories
level: professional
order: 110
facts:
  - id: deploy-time
    text: A secret imported in CDK from Secrets Manager gives a token value that CloudFormation retrieves at deployment time, so the app does not need the actual value.
    source: https://docs.aws.amazon.com/cdk/v2/guide/get-secrets-manager-value.html
  - id: plaintext
    text: A SecretValue built with unsafePlainText is visible to anyone who has access to the CloudFormation template.
    source: https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.SecretValue.html
  - id: secure-string
    text: CDK valueForSecureStringParameter returns a token resolved by CloudFormation at deployment and requires a parameter version.
    source: https://docs.aws.amazon.com/cdk/v2/guide/get-ssm-value.html
  - id: lookup-in-template
    text: CDK valueFromLookup reads a plain string parameter at synthesis time, the value ends up in the synthesized template, and SecureString values cannot be retrieved this way.
    source: https://docs.aws.amazon.com/cdk/v2/guide/get-ssm-value.html
  - id: context-file
    text: CDK caches context values retrieved from the account in cdk.context.json, a file meant to be committed to source control.
    source: https://docs.aws.amazon.com/cdk/v2/guide/context.html
  - id: grant-read
    text: For a secret with its own KMS key, Secret.grantRead also grants use of the key, and for a principal in another account it adds that principal to the secret resource policy and the key policy.
    source: https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.aws_secretsmanager-readme.html
  - id: generate
    text: The CDK Secret construct can have Secrets Manager generate the secret value, configured with generateSecretString.
    source: https://docs.aws.amazon.com/cdk/api/v2/docs/aws-cdk-lib.aws_secretsmanager-readme.html
  - id: ecs-inject
    text: ECS can inject secrets from Secrets Manager or Parameter Store into containers at runtime.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html
  - id: scan
    text: AWS recommends scanning repositories in the CI/CD pipeline with tools such as Amazon Inspector code scanning, and adding a pre-commit guard such as git-secrets to block new credentials.
    source: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec02-bp03.html
  - id: rotate-first
    text: An exposed secret should be rotated or revoked immediately, and then removed from the repository history.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-startup-security-baseline/wkld-05.html
cards:
  - id: cdk-049
    q: A CDK stack needs a database password that already exists in Secrets Manager. How can the password stay out of the synthesized template?
    a: "Import the secret and pass its `SecretValue` to the property.\nIt is a token that CloudFormation resolves at deployment."
    facts: [deploy-time]
  - id: cdk-050
    q: A CDK developer wraps an API key in `SecretValue.unsafePlainText` so that it can be passed to a secret-aware property. Is the key protected?
    a: "No. Anyone who can read the CloudFormation template can see it.\nThe wrapper only satisfies the type."
    trap: true
    facts: [plaintext]
  - id: cdk-051
    q: A CDK app reads a sensitive value with `StringParameter.valueFromLookup`. What is wrong with that choice?
    a: "The value is read at synthesis, cached as context and written into the template.\nUse a deployment-time secure string or Secrets Manager reference."
    trap: true
    facts: [lookup-in-template, context-file, secure-string]
  - id: cdk-052
    q: In CDK, a role in another account must read a secret encrypted with a customer managed key. Which call sets up the policies on the secret and key?
    a: "`secret.grantRead` with the other account principal.\nIt updates the secret resource policy and the key policy. The other account still needs its own identity policy."
    facts: [grant-read]
  - id: cdk-053
    q: A CDK stack creates a new database credential that no person should choose or see. What should the Secret construct do?
    a: "Let Secrets Manager generate the value, with `generateSecretString` to shape it."
    facts: [generate]
  - id: cdk-054
    q: A container defined with CDK needs an API key at runtime. How should the task receive it without the key being in the image or the template?
    a: "Reference the Secrets Manager secret or Parameter Store parameter in the task definition.\nECS injects it when the container runs, and the task needs read access."
    facts: [ecs-inject]
  - id: cdk-055
    q: A repository holding CDK code must stop new hard-coded credentials before they are committed and also find ones already there. What combination fits?
    a: "A pre-commit guard such as git-secrets, plus repository scanning in the pipeline, for example Amazon Inspector code security."
    facts: [scan]
  - id: cdk-056
    q: A scanner finds an active password committed to a CDK repository. What is the first action?
    a: "**Rotate or revoke it** in the system that issued it.\nRemoving the line or rewriting history comes after, because the value may already be copied."
    trap: true
    facts: [rotate-first]
---
CDK code is turned into a template, and whatever the code knows at synthesis time can end up in that template and in files. The mental model: CDK should carry a reference to a secret, never the secret.

### How it works

1. The secret lives in Secrets Manager or Parameter Store.
2. The CDK app refers to it by name or ARN and receives a token.
3. CloudFormation resolves the reference at deployment, or the runtime reads it itself.
4. Grants give the runtime role read access, including key access.
5. Scanners check commits and repositories for values that slipped in.

| Way to get a value | Resolved | Safe for a secret |
|---|---|---|
| Secrets Manager `SecretValue` | At deployment | Yes |
| `valueForSecureStringParameter` | At deployment | Yes |
| Runtime read with a granted role | When the code runs | Yes |
| `valueFromLookup` | At synthesis | No |
| `unsafePlainText` | Written as is | No |

### Exam cues

- If the question says the password must not appear in the template, think a secret reference, because only the token is synthesized.
- If the question says a container needs a secret, think ECS secret injection, because ECS injects the value at runtime.
- If the question says a leaked credential, think rotate first, because the secret stays usable until it is rotated or revoked.

### Remember

- `cdk.context.json` is committed, so nothing sensitive belongs in context.
- A secure string token in CDK needs a version.
- Scan at commit time and in the pipeline.

> **Trap:** A CDK token and a looked-up value look alike in code. Only the token stays out of the template.

> **Trap:** Deleting a committed secret from the latest revision does not make it safe again.
