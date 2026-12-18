---
title: Policy evaluation
level: associate
order: 20
revised:
  - date: 2026-12-18
    note: Explained wildcard matching across ARN fields and resource paths.
    cards: []
  - date: 2026-12-17
    note: "ListAllMyBuckets requires wildcard resource scope, and Region denies need exceptions for required global services."
    cards: []
  - date: 2026-12-17
    note: "The statement card now asks which request parts IAM compares with each statement."
    cards: [iam-180]
facts:
  - id: unsupported-resource-wildcard
    text: "For an IAM action that applies to all resources in a service, the Resource element uses a wildcard."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_resource.html#reference_policies_elements_resource
  - id: policy-definition
    text: "An IAM identity-based policy is a JSON document with at least one permission statement; when a principal makes a request, AWS evaluates the applicable policies."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#policies-introduction
  - id: implicit-deny
    text: Requests start implicitly denied, except for the account root user.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html#reference_policies_evaluation-logic_policy-eval-denyallow
  - id: explicit-deny
    text: An applicable explicit Deny overrides Allow statements.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html#reference_policies_evaluation-logic_policy-eval-denyallow
  - id: same-account-union
    text: For ordinary same-account access, identity and resource policy allows combine; principal-specific limits
      and service-specific rules still apply.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html#policy-eval-basics-id-rdp
  - id: trust-key-exceptions
    text: Role trust policies and KMS key policies must explicitly allow access under their respective
      authorization rules.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html#reference_policies_evaluation-logic_policy-eval-denyallow
  - id: boundary-intersection
    text: Identity-policy permissions must also be allowed by an attached permissions boundary.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html#policy-eval-basics-id-bound
  - id: org-limits
    text: Applicable SCPs limit account principals and RCPs limit account resources; neither grants access.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types
  - id: managed-policy
    text: "A customer managed identity policy is a standalone policy reusable across users, groups and roles; changing its permissions changes the policy applied to every attached identity."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_managed-vs-inline.html#customer-managed-policies
  - id: inline-policy
    text: An inline identity policy belongs to one identity and is deleted with that identity.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#inline
  - id: effect-element
    text: Effect selects Allow or Deny for a policy statement.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#policies-introduction
  - id: resource-element
    text: Resource identifies the resources to which the operations apply, normally using ARNs.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_resource.html#reference_policies_elements_resource
  - id: principal-element
    text: Resource policies identify a Principal; identity policies imply the identity to which they are attached.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#policies-introduction
  - id: condition-element
    text: Condition tests request context against specified values.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html#reference_policies_elements_condition_operators
  - id: s3-arn-scope
    text: s3:ListBucket uses the bucket ARN; object permissions use an ARN with an object key or object wildcard.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_s3_home-directory-console.html#reference_policies_examples_s3_home-directory-console
  - id: arn-definition
    text: "An Amazon Resource Name (ARN) identifies a resource using the format arn:partition:service:region:account-id:resource; the resource component is service-specific, and some resources leave the Region or account fields empty."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html#arns-syntax
  - id: date-window
    text: DateGreaterThan and DateLessThan with aws:CurrentTime can bound access to a time window.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html#Conditions_Date
  - id: region-deny
    text: A Deny using aws:RequestedRegion restricts endpoint Regions. Global services such as CloudFront,
      IAM, Route 53 and Support use a single endpoint, so NotAction exceptions can keep their calls
      from being blocked by that deny.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_aws_deny-requested-region.html#reference_policies_examples_aws_deny-requested-region
  - id: ami-definition
    text: An AMI supplies the software required to set up and boot an EC2 instance.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html#AMIs
  - id: statement-elements
    text: An IAM policy statement uses Effect, Action and Resource (or their Not forms); Condition is optional, and Principal is used in resource-based policies.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements.html
  - id: source-ip-caller
    text: "The aws:SourceIp condition key compares the IP address of the caller making the API request, not the IP of the resource, and works only for public IP ranges."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourceip
  - id: trust-policy-only
    text: "The only resource-based policy that IAM itself supports is the role trust policy, which says which principals can assume the role."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#policies_resource-based
  - id: s3-arn-fields
    text: "S3 bucket ARNs leave the Region and owning-account fields empty, as in arn:aws:s3:::example-bucket."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html#arns-paths-wildcards
  - id: conditional-allow-union
    text: Allow statements add up, so a narrower or conditional Allow never limits a broader Allow that already applies; an explicit Deny in any applicable policy overrides it.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
  - id: s3-list-account-buckets
    text: "Amazon S3 ListAllMyBuckets enumerates buckets owned by the authenticated requester, not objects within them. It supports no resource-level scope, so its IAM Resource must be *."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_s3.html#list_s3-action-ListAllMyBuckets
  - id: string-condition-matching
    text: "IAM StringEquals requires an exact, case-sensitive match; StringLike also respects case but accepts * for multiple characters and ? for one character."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html#Conditions_String
  - id: s3-putobject
    text: "The s3:PutObject permission is required to add an object to an S3 bucket."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html
  - id: bucket-owner-root-policy
    text: "An S3 bucket policy cannot prevent the bucket owner account root principal from getting, changing or deleting that bucket policy."
    source: https://docs.aws.amazon.com/cli/latest/reference/s3api/put-bucket-policy.html
  - id: bucket-owner-policy-limits
    text: "VPC endpoint policies and AWS Organizations policies can restrict the bucket owner root principal from managing an S3 bucket policy."
    source: https://docs.aws.amazon.com/cli/latest/reference/s3api/put-bucket-policy.html
  - id: condition-and
    text: "Multiple condition operators in one IAM policy condition must all match."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-logic-multiple-context-keys-or-values.html
  - id: source-vpc
    text: "The aws:SourceVpc key identifies the VPC attached to the endpoint used for a request and is present only for requests through a VPC endpoint."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourcevpc
  - id: date-exclusive
    text: "IAM DateGreaterThan and DateLessThan exclude their exact boundary timestamps."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html#Conditions_Date
  - id: inline-expiration
    text: "An IAM inline policy can use DateGreaterThan with aws:CurrentTime to deny actions after a specified date and time."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access-keys_inline-policy.html
  - id: s3-get-list
    text: "IAM action patterns s3:Get* and s3:List* do not match s3:DeleteObject or s3:PutBucketPolicy."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_action.html
  - id: s3-prefix-wildcard
    text: "An S3 object ARN with a wildcard after a key prefix matches keys that begin with that prefix."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_resource.html#reference_policies_elements_resource_wildcards
  - id: statement-combinations
    text: "IAM evaluates a request by comparing its principal, action, resource and condition context with the elements of each policy statement."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-reqcontext.html
  - id: ec2-instance-arn
    text: "An EC2 instance ARN has the form arn:partition:ec2:region:account-id:instance/instance-id, identifying its Region, account and instance."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonec2.html#list_ec2-resources-for-iam-policies
  - id: rds-instance-arn
    text: "An RDS DB instance ARN has the form arn:partition:rds:region:account-id:db:db-instance-name."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonrds.html#list_rds-resources-for-iam-policies
  - id: s3-bucket-location-scope
    text: "The s3:GetBucketLocation IAM action supports permissions scoped to an S3 bucket resource."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_s3.html#list_s3-action-GetBucketLocation
  - id: arn-wildcard-fields
    text: "In IAM Resource and NotResource elements, ARN wildcards can match paths and colon-separated fields: * matches multiple characters and ? matches one character; wildcards cannot replace a resource type."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html#arns-paths-wildcards
cards:
  - id: iam-137
    q: "What Resource value is used for an IAM action that cannot be scoped to a specific resource?"
    a: "Use the wildcard *."
    facts: [unsupported-resource-wildcard]
  - id: iam-001
    q: What wins when IAM finds both an Allow and an applicable explicit Deny for a request?
    a: The explicit Deny wins. Otherwise the applicable policy types must grant access within their limits; an
      absent allow is an implicit deny.
    facts:
      - implicit-deny
      - explicit-deny
      - policy-definition
  - id: iam-002
    q: An IAM user has an identity policy allowing S3 reads in its account, and the bucket policy also allows that
      user. No applicable policy denies or limits the read. What is the result?
    a: Allowed. Same-account identity and resource allows combine, subject to the relevant limits and service
      rules.
    facts:
      - same-account-union
      - explicit-deny
  - id: iam-003
    q: An IAM role has an identity Allow for an action, but its permissions boundary omits that action. Can an
      identity-policy grant authorize it?
    a: No. Identity-policy permissions are limited to the intersection with the boundary and applicable
      organization policies.
    trap: true
    facts:
      - boundary-intersection
      - org-limits
  - id: iam-032
    q: A team wants one IAM policy reused by several roles. Should it create managed or inline policies?
    a: A managed policy. An inline policy belongs to only one identity and is deleted with it.
    facts:
      - managed-policy
      - inline-policy
  - id: iam-033
    q: An IAM policy allows s3:GetObject only on a bucket ARN without an object path. Does that resource match
      objects?
    a: No. Object actions need object ARNs, such as arn:aws:s3:::example-bucket/*; s3:ListBucket uses the bucket
      ARN.
    trap: true
    facts:
      - s3-arn-scope
      - resource-element
  - id: iam-034
    q: An IAM permission should work only within an approved time window. Which conditions express the window?
    a: DateGreaterThan and DateLessThan on aws:CurrentTime.
    facts:
      - date-window
  - id: iam-094
    q: "Which element of an IAM identity-based policy statement is optional: Effect, Action, Resource or Condition?"
    a: Condition. Effect, Action and Resource define the statement; Principal appears in resource-based policies.
    facts: [statement-elements]
  - id: iam-101
    q: "A policy allows ec2:RunInstances with the condition aws:SourceIp 34.50.31.0/24. What does that limit?"
    a: "Where the API call comes from. The caller must send the request from an address in that range; it says nothing about the IP addresses of the launched instances."
    trap: true
    facts: [source-ip-caller]
  - id: iam-102
    q: "Which resource-based policy does the IAM service support?"
    a: "Only the role trust policy, which names the principals that may assume the role."
    facts: [trust-policy-only]
  - id: iam-113
    q: "When an IAM policy scopes access to an AWS resource, which components does its ARN identify?"
    a: "The partition, service, Region, owning account and resource. The format is `arn:partition:service:region:account-id:resource`; some resource types leave Region or account fields empty."
    facts: [arn-definition]
  - id: iam-118
    q: "A team edits a customer managed IAM policy shared by several roles. Which roles receive the revised policy permissions?"
    a: "Every role to which that customer managed policy is attached. They share the same standalone policy."
    facts: [managed-policy]
  - id: iam-120
    q: "What document structure defines the permissions in an IAM identity-based policy?"
    a: "A JSON document with one or more permission statements. AWS evaluates applicable policies for each request."
    facts: [policy-definition]
  - id: iam-124
    q: "An IAM author writes an Amazon S3 bucket ARN. Should its Region and account ID appear between the service and bucket name?"
    a: "No. Those fields are empty: `arn:aws:s3:::bucket-name`."
    facts: [s3-arn-fields]
  - id: iam-149
    q: A role already has a broad Allow policy. If an administrator attaches a second Allow policy restricted to one Region, is access limited to that Region?
    a: No. Allows combine, so the broader Allow still permits other Regions. Use an explicit Deny with `aws:RequestedRegion` to restrict Regions.
    trap: true
    facts: [conditional-allow-union, region-deny]
  - id: iam-162
    q: "An IAM policy allows s3:ListAllMyBuckets, but a user cannot browse objects in an Amazon S3 bucket. Which separate listing permission is needed?"
    a: "Allow s3:ListBucket on the bucket ARN. ListAllMyBuckets lists the requester's buckets; it does not grant object listing."
    facts: [s3-list-account-buckets, s3-arn-scope]
  - id: iam-163
    q: "An IAM policy must match project names beginning with team-. Should its string condition use StringEquals or StringLike?"
    a: "Use StringLike with team-*. StringEquals tests exact values, and both operators distinguish uppercase from lowercase."
    facts: [string-condition-matching]
  - id: iam-138
    q: "Which IAM permission is required to add an object to an Amazon S3 bucket?"
    a: "s3:PutObject."
    facts: [s3-putobject]
  - id: iam-175
    q: "An IAM role has an Allow for an operation, but another applicable policy explicitly denies it. What should the operator investigate to restore access?"
    a: "Find and correct the applicable explicit Deny. Adding another Allow does not override it."
    facts: [explicit-deny]
  - id: iam-179
    q: "How can an IAM policy scope s3:GetObject to object keys beginning with a chosen prefix?"
    a: "Use an S3 object ARN containing the prefix followed by a wildcard."
    facts: [s3-prefix-wildcard]
  - id: iam-180
    q: "Which parts of a request does IAM compare with a policy statement?"
    a: "Its principal, action, resource and condition context."
    facts: [statement-combinations]
  - id: iam-193
    q: "How should an IAM policy identify one Amazon EC2 instance in its Resource element?"
    a: "Use arn:partition:ec2:region:account-id:instance/instance-id, filling in the instance's Region, account and ID."
    facts: [ec2-instance-arn]
  - id: iam-195
    q: "Can an IAM policy scope Amazon S3 GetBucketLocation to a specific bucket?"
    a: "Yes. Use the bucket ARN in Resource."
    facts: [s3-bucket-location-scope]
  - id: iam-196
    q: "What Resource scope does an IAM policy need for Amazon S3 ListAllMyBuckets?"
    a: "Resource: \"*\". The action has no supported resource type for resource-level scoping."
    facts: [s3-list-account-buckets]
  - id: iam-202
    q: "An IAM policy must match resources with a common path prefix across multiple Regions and accounts. How can its Resource ARN express that pattern?"
    a: "Use wildcards in the Region and account fields and after the resource path prefix. Keep the service's resource type explicit; * matches multiple characters and ? matches one."
    facts: [arn-wildcard-fields]
---

IAM policy evaluation decides whether a request has permission to perform an action on a resource. A principal is the identity making the request. Start with the request's action, resource and context, then find every policy that applies.

### How it works

1. Read each matching statement in the JSON policy document. `Effect` chooses `Allow` or `Deny`; `Action` names operations with a service prefix, such as `s3:GetObject`; `Resource` identifies their targets. Resource policies also name a `Principal`; identity policies imply their attached identity.
2. Evaluate `Condition`, which compares request details with policy values. `StringEquals` compares exact, case-sensitive values; `StringLike` supports `*` and `?` wildcards and also respects case. For example, `DateGreaterThan` and `DateLessThan` on `aws:CurrentTime` bound a permission window.
3. Reject the request if any applicable policy explicitly denies it. Otherwise find an allow, subject to permissions boundaries, session limits and organization policies. Missing permission is an implicit deny.
4. For ordinary same-account access, an identity or resource policy can grant permission. Check which principal the resource policy names. Role trust and KMS key policies have their own explicit-allow requirements.

| Policy | Purpose |
|---|---|
| Identity policy | Grants actions to a user, group member or role |
| Resource policy | Grants access to named principals |
| Permissions boundary | Limits identity-policy permissions |
| Session policy | Limits permissions for one temporary session |
| Service control policy (SCP) | Limits principals in affected accounts |
| Resource control policy (RCP) | Limits resources in affected accounts |

An Amazon Resource Name (ARN) identifies a resource with `arn:partition:service:region:account-id:resource`. Some resources leave Region or account fields empty.

In `Resource` and `NotResource`, wildcards can match ARN fields and resource paths. Use `*` for multiple characters and `?` for one character. Keep the resource type explicit.

For resource matching, use the service's ARN format:

| Resource | ARN pattern in the standard AWS partition |
|---|---|
| S3 bucket | `arn:aws:s3:::bucket-name` |
| EC2 instance | `arn:aws:ec2:region:account-id:instance/instance-id` |
| RDS DB instance | `arn:aws:rds:region:account-id:db:db-instance-name` |

`s3:GetBucketLocation` can use a bucket ARN. `s3:ListAllMyBuckets` requires `Resource: "*"` because it has no resource-level scope.

### Exam cues

- If the question says restrict S3 object access to a key prefix, think a wildcard after the prefix in the object ARN, because it matches keys that start with that prefix.
- If the question says match resources across Regions and accounts with a common path prefix, think ARN wildcards in those fields and after the path prefix, because resource matching supports both fields and paths.
- If the question says an IAM resource policy lists several principals, actions and resources, think each matching combination, because the statement applies to each subject to conditions and other policy rules.
- If the question says an S3 bucket policy locks out the owner root principal, think root policy recovery, because the root principal can manage the bucket policy unless an Organizations or VPC endpoint policy blocks it.
- If the question says multiple IAM condition operators, think logical AND. DateGreaterThan and DateLessThan exclude their exact boundaries; aws:SourceVpc applies to requests through a VPC endpoint.
- If the question says temporary inline policy access, think a date condition or removing the policy, because inline policies do not expire on their own. Get and List action patterns do not grant S3 delete or policy changes.
- If the question says an IAM action cannot be scoped to a resource ARN, think Resource wildcard, because the action applies to all resources in the service.
- If the question says several identities need the same policy, think customer managed policy, because it is reusable and an edit applies to every attached identity. Inline policies belong to one identity and are deleted with it.
- If the question says `s3:GetObject` is allowed but objects remain inaccessible, think resource ARN matching, because a bucket ARN differs from an object ARN. `s3:ListBucket` targets the bucket; object actions target object paths.
- If the question says a user can list Amazon S3 buckets but cannot browse their contents, think `s3:ListBucket` on the bucket ARN, because `s3:ListAllMyBuckets` only enumerates the requester's buckets.
- If the question says restrict endpoint Regions, think an explicit deny using `aws:RequestedRegion`, because it tests the called endpoint. Exempt needed global-service actions with `NotAction` so the deny does not block their single endpoint.
- If the question says a conditional Allow was added to restrict an existing broad Allow, think explicit Deny, because a separate Allow does not narrow another Allow.

### Remember

- `StringEquals` matches exact values. `StringLike` accepts wildcards. Both are case sensitive.
- An explicit deny wins. Root's initial access is the exception to implicit deny, not a reason to ignore applicable controls.
- Boundaries, session policies, SCPs and RCPs grant no permissions themselves.
- S3 bucket ARNs leave the Region and account fields empty.
- ARN wildcards can match fields and paths, but cannot replace the resource type.

> **Trap:** A boundary Allow cannot substitute for a policy that grants access.
