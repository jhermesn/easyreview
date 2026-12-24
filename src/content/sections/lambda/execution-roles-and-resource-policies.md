---
title: Execution roles and resource policies
level: associate
order: 60
facts:
  - id: execution-role
    text: Lambda assumes the function execution role to access other AWS resources.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html#lambda-intro-execution-role
  - id: role-trust
    text: An execution-role trust policy must trust the service principal lambda.amazonaws.com.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-intro-execution-role.html#lambda-intro-execution-role
  - id: resource-policy
    text: A Lambda resource-based policy grants principals such as AWS services and other accounts access to a function, version, or alias.
    source: https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html#access-control-resource-based
  - id: cross-account-invoke
    text: Cross-account invocation requires a grant in the function resource policy and corresponding Lambda API permission for the caller.
    source: https://docs.aws.amazon.com/lambda/latest/dg/permissions-function-cross-account.html#permissions-function-cross-account
  - id: source-conditions
    text: SourceArn and SourceAccount conditions can restrict service invocation permissions to the intended source resource and account.
    source: https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html#access-control-resource-based
  - id: basic-logs
    text: AWSLambdaBasicExecutionRole provides logs:CreateLogGroup, logs:CreateLogStream, and logs:PutLogEvents for Lambda function logging.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs.html#monitoring-cloudwatchlogs-prereqs
  - id: default-log-group
    text: The default CloudWatch log group is /aws/lambda/<function name>, created on first invocation.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-loggroups.html#monitoring-cloudwatchlogs-loggroups
  - id: shared-log-group
    text: Multiple Lambda functions can send logs to the same custom log group; custom streams identify function, version, and execution environment.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-loggroups.html#monitoring-cloudwatchlogs-loggroups
  - id: log-write
    text: The execution role needs logs:PutLogEvents to send function logs to CloudWatch Logs.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-loggroups.html#monitoring-cloudwatchlogs-loggroups
  - id: rds-pg-invoke
    text: "RDS for PostgreSQL can invoke Lambda functions through the aws_lambda extension once the instance has an outbound network path to Lambda and an IAM role allowed to invoke the function."
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL-Lambda.html#PostgreSQL-Lambda
  - id: s3-push-permission
    text: "For S3 event notifications, the bucket is configured to send events and the function's resource-based policy grants Amazon S3 permission to invoke it."
    source: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
  - id: lambda-log-stream-permission
    text: A Lambda execution role needs logs:CreateLogStream to create a CloudWatch Logs stream.
    source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs.html#monitoring-cloudwatchlogs-prereqs
  - id: function-url-required-actions
    text: "Since October 2025, newly created Lambda function URLs need authorization for both lambda:InvokeFunctionUrl and lambda:InvokeFunction."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html
  - id: function-url-auth-modes
    text: "Choosing NONE authentication for a Lambda function URL allows anonymous callers only after the function resource policy grants public invocation."
    source: https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html#urls-auth-none
  - id: insights-policy-scope
    text: "CloudWatchLambdaInsightsExecutionRolePolicy grants stream creation and log writes for the Lambda Insights log group, while log group creation uses all resources."
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/CloudWatchLambdaInsightsExecutionRolePolicy.html
  - id: ec2-instance-state-actions
    text: "The EC2 IAM actions ec2:StartInstances and ec2:StopInstances authorize starting and stopping instances, respectively."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonec2.html#list_ec2-action-StartInstances
  - id: invoke-api-action
    text: "The Lambda Invoke API operation is authorized by the lambda:InvokeFunction action."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-api-permissions-ref.html
  - id: qualified-arn-match
    text: "A policy that references an unqualified Lambda function ARN allows only unqualified requests; invoking a version or alias needs that qualified ARN, or a wildcard that covers it such as the function ARN with :*, in the policy."
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-api-permissions-ref.html
diagrams:
  - id: lambda-permission-directions
    title: Invocation permission and execution permission have different owners
    width: 900
    height: 320
    nodes:
      - id: source
        label: EventBridge
        icon: eventbridge
        x: 30
        y: 100
        w: 170
        h: 72
        tone: integration
      - id: function
        label: Lambda
        icon: lambda
        x: 340
        y: 100
        w: 170
        h: 72
        tone: compute
      - id: table
        label: DynamoDB
        icon: dynamodb
        x: 650
        y: 100
        w: 170
        h: 72
        tone: database
    edges:
      - from: source
        to: function
        step: 1
        label: resource policy
      - from: function
        to: table
        step: 2
        label: execution role
    steps:
      - The function resource policy permits the source service to invoke Lambda.
      - Lambda assumes its execution role to access the downstream resource.
cards:
  - id: lambda-016
    q: What is the difference between a Lambda execution role and a function resource-based policy?
    a: The execution role grants the function access to other AWS resources. A resource-based policy grants callers such as AWS services or other accounts access to the function. The role trust policy lets Lambda assume the role.
    facts:
      - execution-role
      - resource-policy
      - role-trust
  - id: lambda-030
    q: A Lambda function runs but receives AccessDenied when writing to DynamoDB. Which permission should the team inspect?
    a: Inspect the function execution role permissions for DynamoDB. Invocation permission in the function resource policy does not grant access to the resources the code uses.
    facts:
      - execution-role
      - resource-policy
  - id: lambda-031
    q: A role in another account has lambda:InvokeFunction, but invoking the shared Lambda function is denied. What other permission is required?
    a: The target function resource policy must allow that caller or account. Cross-account invocation needs the caller permission and the target-side grant.
    facts:
      - cross-account-invoke
  - id: lambda-032
    q: "An AWS Lambda function needs permission to write logs to Amazon CloudWatch Logs. Which identity needs that permission?"
    a: "The Lambda function execution role. AWSLambdaBasicExecutionRole supplies logs:CreateLogGroup, logs:CreateLogStream, and logs:PutLogEvents."
    facts:
      - execution-role
      - basic-logs
  - id: lambda-070
    q: "An application in one AWS account must invoke a Lambda function in another account. Which permissions are required?"
    a: "Grant access in the function resource-based policy and give the caller corresponding Lambda API permission."
    facts: [cross-account-invoke]
  - id: lambda-077
    q: "An S3 bucket must invoke an AWS Lambda function on each upload. Which permission lets S3 call the function?"
    a: "A statement in the function's resource-based policy allowing Amazon S3 to invoke it. The execution role only needs S3 read access if the function reads the object."
    facts: [s3-push-permission]
  - id: lambda-085
    q: A Lambda function cannot create a CloudWatch Logs stream. Which execution role permission should the team check?
    a: Check logs:CreateLogStream on the execution role.
    facts: [lambda-log-stream-permission]
  - id: lambda-088
    q: "An AWS Lambda function URL uses NONE authentication, but unauthenticated requests receive HTTP 403. What access control should the team inspect?"
    a: "The function resource-based policy. NONE skips authentication, but public access still needs permission for both required invocation actions."
    facts: [function-url-auth-modes, function-url-required-actions]
  - id: lambda-143
    q: "What log resources can CloudWatchLambdaInsightsExecutionRolePolicy write to?"
    a: "Stream creation and log writes target the Lambda Insights log group. Log group creation is allowed on all resources."
    facts: [insights-policy-scope]
  - id: lambda-156
    q: "An AWS Lambda function must start and stop Amazon EC2 instances. Which actions belong in its execution role?"
    a: "ec2:StartInstances and ec2:StopInstances on the intended instances. Lambda uses its execution role to call EC2."
    facts: [ec2-instance-state-actions, execution-role]
  - id: lambda-232
    q: "An application calls the AWS Lambda `Invoke` API operation. Which IAM action does its policy need?"
    a: "`lambda:InvokeFunction`. The action name differs from the API operation name."
    facts: [invoke-api-action]
  - id: lambda-233
    q: "A policy allows `lambda:InvokeFunction` on an AWS Lambda function ARN with no qualifier, but a call through the function's alias is denied. Why?"
    a: "The unqualified ARN matches only unqualified requests.\nAllow the alias ARN, or the function ARN with `:*` for every version and alias."
    trap: true
    facts: [qualified-arn-match]
revised:
  - date: 2026-12-17
    note: "Added the execution-role actions for starting and stopping EC2 instances."
    cards: []
  - date: 2026-12-10
    note: Added function URL authorization requirements, exact logging permissions, and execution-environment log stream reuse.
    cards: [lambda-032]
---
A Lambda execution role is an AWS Identity and Access Management (IAM) role that grants the function access to AWS resources. A resource-based policy grants callers access to the function. A principal is the identity or service receiving permission; these policies control different directions of access.

### How it works

1. Set the execution role's trust policy, which states who may assume the role, to trust `lambda.amazonaws.com`. Lambda assumes that role when invoking the function.
2. Grant the role the actions the function needs, such as accessing a table or writing logs. `AWSLambdaBasicExecutionRole` supplies `logs:CreateLogGroup`, `logs:CreateLogStream`, and `logs:PutLogEvents`.
3. For an AWS service or another account to invoke the function, add the appropriate function resource-policy grant. Restrict service grants with `SourceArn` and `SourceAccount`, the source resource identifier and owning account.
4. For cross-account invocation, also authorize the caller to invoke the target through its own permissions. An Amazon Resource Name (ARN) identifies the function, version, alias, or source resource in a policy.
5. Configure logging destinations and role permissions together. The default log group, a container for log streams, is `/aws/lambda/<function name>` and is created on first invocation. Multiple functions can share a custom group; its streams identify function, version, and execution environment.
6. For function URLs, `NONE` permits unauthenticated access only when the function resource policy grants public invocation. URLs created from October 2025 require both `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction`.


For code that changes EC2 instance state, grant `ec2:StartInstances` and `ec2:StopInstances` on the intended instances through the execution role.

### Exam cues

- If the question says Lambda receives AccessDenied when starting EC2 instances, think ec2:StartInstances on its execution role, because the role authorizes downstream API calls.
- If the question says inspect Lambda Insights logging permissions, think the managed policy resource scopes, because stream writes are limited to its log group.
- If the question says a Lambda URL with `NONE` returns HTTP 403, think resource-policy permissions, because skipping authentication does not grant public access.
- If the question says a new Lambda URL allows only `lambda:InvokeFunctionUrl`, think the additional `lambda:InvokeFunction` grant, because URLs created from October 2025 require both actions.
- If the question says a Lambda function cannot create a log stream, think `logs:CreateLogStream` on its execution role, because that permission allows stream creation.
- If the question says Lambda can run but cannot write a table, think execution role, because it controls the function's AWS resource access.
- If the question says another account cannot invoke Lambda, think caller permissions plus function resource policy, because cross-account access needs both sides.
- If the question says collect several functions' logs in one group, think a shared custom logging configuration and role permissions, because log streams retain function identity.
- If the question says invocation works on the function but fails on its alias, think a qualified ARN in the policy, because an unqualified ARN does not match alias requests.

### Remember

- New function URLs require both invocation actions from October 2025.
- Role trust: `lambda.amazonaws.com`.
- Code access: execution role. Caller access: resource policy, with caller permissions also required for cross-account invocation.
- Logs need `logs:PutLogEvents`; changing the log-group name does not itself grant that permission.
- S3 notifications need the function's resource-based policy to allow S3 to invoke it.
- `Invoke` API operation: `lambda:InvokeFunction` action.

> **Trap:** Giving the execution role permission to write to a service does not grant that service permission to invoke the function.
