---
title: "PLACEHOLDER lambda/design-details"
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
    q: How can an organization prevent creation or updates of Lambda function URLs that do not use AWS_IAM authentication?
    a: Use an SCP that denies the URL configuration actions when lambda:FunctionUrlAuthType is not AWS_IAM.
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
