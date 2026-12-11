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
---
Lambda clients and function URLs use different access controls for file systems, callers, and browser requests. Knowing which policy or setting applies helps identify the missing permission or configuration.

### How it works

1. For Amazon EFS IAM client authorization, EFS evaluates the client identity policy together with the file-system resource policy. In the same account, an allow in either policy can grant an action; an applicable explicit deny overrides an allow.
2. Choose the EFS client actions for the access needed: `ClientMount` grants read access, `ClientWrite` grants write access, and `ClientRootAccess` grants root-user access.
3. For cross-account access to a Lambda function URL using `AWS_IAM`, allow both `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction` in the caller's identity policy and grant corresponding permissions in the function resource policy.
4. Use a service control policy (SCP) with `lambda:FunctionUrlAuthType` to deny function URL creation or updates with a specified authentication type.
5. Configure cross-origin resource sharing (CORS) on the function URL to specify permitted browser origins, methods, and request headers.

### Exam cues

- If the question says a same-account Lambda client needs EFS read access, think `ClientMount` allowed in either the identity or file-system policy, because EFS evaluates both policies together.
- If the question says an organization must prevent function URLs without `AWS_IAM`, think an SCP using `lambda:FunctionUrlAuthType`, because it can deny unwanted URL configurations.
- If the question says a cross-account caller has both URL invocation actions in its identity policy, think the target function resource policy, because it must also grant corresponding permissions.
- If the question says a browser on another domain sends a custom header to a function URL, think CORS settings, because they specify permitted origins and headers.

### Remember

- EFS client actions distinguish read, write, and root-user access.
- Cross-account `AWS_IAM` function URL access needs both invocation actions on the caller and corresponding target-side permissions.
- Function URL CORS settings specify origins, methods, and request headers.

> **Trap:** Same-account EFS IAM client authorization does not require an allow in both policies. An applicable explicit deny still overrides an allow.
