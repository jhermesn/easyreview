---
title: Credentials for calling models
level: associate
order: 80
facts:
  - id: role-temp
    text: An IAM role gives an application on Amazon EC2 temporary credentials, so long-term credentials do not have to be distributed to the instance.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html
  - id: short-key
    text: A short-term Amazon Bedrock API key is valid for 12 hours or the length of the generating session, whichever is shorter, inherits that principal's permissions and works only in the Region where it was generated.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-how.html
  - id: long-key
    text: A long-term Amazon Bedrock API key has a configured expiry and creates an IAM user with attached policies; AWS recommends it only for exploration.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html
  - id: long-revoke
    text: A compromised long-term Bedrock API key can be deactivated, reset or deleted through the IAM service-specific credential operations. A deactivated key can be activated again; deletion is permanent.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-revoke.html
  - id: short-revoke
    text: A single short-term Bedrock API key cannot be deactivated or deleted; you deny its use or invalidate the sessions of the identity that generated it, which affects the whole identity or session.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-revoke.html
  - id: bearer-actions
    text: API key use is controlled by bedrock:CallWithBearerToken and, for the bedrock-mantle endpoint, bedrock-mantle:CallWithBearerToken; blocking all key use means denying both.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-permissions.html
  - id: age-key
    text: The iam:ServiceSpecificCredentialAgeDays condition key, on the iam:CreateServiceSpecificCredential action, can limit how long a new long-term key may live.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-permissions.html
  - id: identity-pool
    text: A Cognito identity pool exchanges tokens from a user pool, an OIDC provider or a SAML provider for temporary AWS credentials.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-identity.html
  - id: permission-sets
    text: An IAM Identity Center permission set creates IAM roles in the assigned accounts, which authorized users and groups assume.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html
  - id: agent-role
    text: A service role for Amazon Bedrock Agents Classic holds permissions such as model invocation, reading action group schemas in S3 and querying knowledge bases, while each action group Lambda function needs a resource-based policy that lets the role invoke it.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-permissions.html
  - id: batch-role
    text: A batch inference service role needs access to the S3 input and output data, and KMS permissions when a customer managed key encrypts them.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-iam-sr.html
  - id: endpoint-arn
    text: Calling a SageMaker AI endpoint needs sagemaker:InvokeEndpoint, which can be scoped to the endpoint ARN.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/api-permissions-reference.html
  - id: env-var
    text: "Amazon Bedrock clients can read an API key from the AWS_BEARER_TOKEN_BEDROCK environment variable, or the key can be sent in the Authorization header as a bearer token."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-use.html
  - id: key-scope
    text: "Bedrock API keys work only for Amazon Bedrock and Bedrock Runtime actions, not for the agents, Data Automation or bidirectional streaming operations."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-use.html
cards:
  - id: ai-security-governance-091
    q: An application on Amazon EC2 calls Amazon Bedrock through the AWS SDK. Which credentials should it use?
    a: "Temporary credentials from an **IAM role** on the instance.\nNo API key or access key has to be stored on it."
    facts: [role-temp]
  - id: ai-security-governance-092
    q: A tool that only accepts a bearer token must call Amazon Bedrock in production. Which credential fits?
    a: "A **short-term Bedrock API key**.\nIt expires with the session, at most 12 hours. Long-term keys are meant for exploration."
    facts: [short-key, long-key]
  - id: ai-security-governance-093
    q: A short-term Amazon Bedrock API key generated in one Region is used against another Region. What happens?
    a: "It does not work there.\nGenerate a key in the Region where the call is made."
    facts: [short-key]
  - id: ai-security-governance-094
    q: A short-term Amazon Bedrock API key has leaked. Can the team delete just that key?
    a: "No. **Deny** `CallWithBearerToken` to the generating identity, or invalidate its sessions.\nBoth affect more than the one key."
    trap: true
    facts: [short-revoke, bearer-actions]
  - id: ai-security-governance-095
    q: A long-term Amazon Bedrock API key has leaked, and the team must stop it but may need it again later. What fits?
    a: "**Deactivate** the key.\nIt can be reactivated, while deleting it is permanent."
    facts: [long-revoke]
  - id: ai-security-governance-096
    q: A policy denies bedrock:CallWithBearerToken to block Amazon Bedrock API keys. Is every key path closed?
    a: "No. Also deny `bedrock-mantle:CallWithBearerToken`.\nThe Mantle endpoint has its own action."
    trap: true
    facts: [bearer-actions]
  - id: ai-security-governance-097
    q: Developers may create long-term Amazon Bedrock API keys, but none may live more than 90 days. What enforces this?
    a: "A condition on `iam:ServiceSpecificCredentialAgeDays` for `iam:CreateServiceSpecificCredential`."
    facts: [age-key]
  - id: ai-security-governance-098
    q: Customers who sign in through an OIDC provider must call Amazon Bedrock directly from a web app. How do they get AWS credentials without IAM users?
    a: "A **Cognito identity pool**.\nIt exchanges the provider's token for temporary credentials of an IAM role."
    facts: [identity-pool]
  - id: ai-security-governance-099
    q: Employees in a corporate directory connected to IAM Identity Center need access to Amazon Bedrock in several accounts. What grants it without IAM users?
    a: "A **permission set** assigned to their group.\nIdentity Center creates a role in each account for them to assume."
    facts: [permission-sets]
  - id: ai-security-governance-100
    q: The service role of an agent in Amazon Bedrock Agents Classic may invoke the model, but the agent's action group Lambda function is never invoked because of permissions. What is likely missing?
    a: "A **resource-based policy on the function** that lets the agent's service role invoke it."
    facts: [agent-role]
  - id: ai-security-governance-171
    q: "An Amazon Bedrock API key works for Converse calls but fails for a knowledge base Retrieve call. What explains it?"
    a: "Bedrock API keys do **not cover the Agents for Bedrock Runtime operations**.\nUse IAM role credentials for those calls."
    trap: true
    facts: [key-scope]
---
Every model call is authorized, so the design question is which credential the caller holds. Prefer temporary credentials from a role; API keys exist for callers that can only send a bearer token.

### How it works

1. Code on AWS takes temporary credentials from its IAM role.
2. People get them by federation: an identity pool for app users, permission sets for the workforce.
3. A tool that needs a bearer token gets a short-term key generated from a role session.
4. A service that works for you, such as an agent or a batch job, assumes its own service role.

| Credential | Lifetime | Fits | Stop it by |
|---|---|---|---|
| Role credentials | Temporary | Applications and people | Changing or revoking the role's access |
| Short-term API key | Up to 12 hours, one Region | Bearer-token tools | Denying the identity or invalidating the session |
| Long-term API key | Configured expiry, an IAM user | Exploration only | Deactivate, reset or delete |

| Service role | Typical permissions |
|---|---|
| Agent in Agents Classic | Model, action schemas, knowledge base; the Lambda function allows the role |
| Batch inference job | S3 input and output, KMS if a customer key is used |
| Application calling a SageMaker AI endpoint | `sagemaker:InvokeEndpoint` on the endpoint ARN |

### Exam cues

- If the question says application on AWS compute, think IAM role, because nothing has to be stored.
- If the question says bearer token in production, think short-term API key.
- If the question says external app users, think a Cognito identity pool; for employees, think IAM Identity Center.
- If the question says stop all API key use, think a deny on both bearer token actions.

### Remember

- Short-term key: at most 12 hours, inherits permissions, one Region.
- Environment variable for a key: `AWS_BEARER_TOKEN_BEDROCK`.
- Long-term key: an IAM user, for exploration.

> **Trap:** A short-term key has no delete button. Controls on it act on the identity or session that generated it.
