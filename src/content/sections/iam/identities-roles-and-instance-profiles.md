---
title: Identities, roles, and instance profiles
level: associate
order: 10
facts:
  - id: role-trust
    text: A role trust policy controls who may assume the role.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html#term_trust-policy
  - id: role-permissions
    text: A role permissions policy defines its allowed actions and resources. AWS evaluates applicable policies
      when the role makes a request, so editing permissions can affect sessions that are already active.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#policies-introduction
  - id: profile-limit
    text: An instance profile can contain only one role; a role can appear in multiple profiles.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html#id_roles_use_switch-role-ec2_instance-profiles
  - id: profile-creation
    text: The console creates an instance profile with the same name for an EC2 role; CLI and API users create the
      profile separately.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html#id_roles_use_switch-role-ec2_instance-profiles
  - id: group-members
    text: IAM groups contain users, and users receive permissions from policies attached to their groups.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html#id_groups
  - id: group-not-principal
    text: An IAM user group distributes permissions but cannot authenticate, sign in, or be a Principal in a resource policy.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html#id_groups
  - id: group-no-nesting
    text: IAM groups cannot contain other groups.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_groups.html#id_groups
  - id: key-limit
    text: An IAM user can have at most two access keys.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html#id_credentials_access-keys
  - id: key-rotation
    text: To rotate without interrupting applications, create a second key while the first is active, update
      applications, inspect old-key usage, deactivate the old key, test, and then delete it.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html#rotating_access_keys_console
  - id: mfa-purpose
    text: MFA requires an additional authentication mechanism alongside sign-in credentials.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html#id_credentials_mfa
  - id: mfa-factors
    text: A password is something you know; a security key is something you have; a biometric is something you are.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/mfa-types.html#mfa-types
  - id: mfa-separate
    text: Root and IAM users have separate credentials and MFA configurations.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html#id_credentials_mfa
  - id: codeartifact-token-permissions
    text: CodeArtifact authorization-token retrieval requires both sts:GetServiceBearerToken and
      codeartifact:GetAuthorizationToken.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/tokens-authentication.html#get-auth-token-permissions
  - id: cloudwatch-agent-role
    text: The CloudWatch agent on EC2 can use an instance role with CloudWatchAgentServerPolicy to publish data.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/managed-policies-cloudwatch.html#managed-policies-cloudwatch-CloudWatchAgentServerPolicy
  - id: metadata-definition
    text: Instance metadata supplies information to applications on an EC2 instance, including temporary role
      credentials.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html#roles-usingrole-ec2instance-roles
  - id: vpc-definition
    text: A VPC is a logically isolated virtual network.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html#what-is-amazon-vpc
  - id: user-quota
    text: "An AWS account can have at most 5,000 IAM users, a quota that cannot be raised."
    source: https://docs.aws.amazon.com/general/latest/gr/iam-service.html
  - id: attach-running
    text: "An IAM role can be attached to a running or stopped EC2 instance; an instance with a role must have it replaced to use a different one."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/attach-iam-role.html
  - id: cli-instance-credentials
    text: "The AWS CLI running on an EC2 instance can retrieve temporary credentials from instance metadata for the IAM role attached to that instance."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-metadata.html
  - id: role-session-duration
    text: "An AssumeRole session lasts one hour by default and can be set from 15 minutes up to the role's maximum session duration; role chaining, using one role's credentials to assume another, limits the session to one hour."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html
  - id: cli-precedence
    text: The AWS CLI checks credential sources in precedence order, selecting shared credentials files before EC2 instance-profile metadata credentials when both exist.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-configure.html#configure-precedence
  - id: profile-remove-delay
    text: Removing a role from an instance profile can take up to an hour to apply, so AWS recommends replacing the instance's profile to change its permissions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html#instance-profiles-manage-console
  - id: sqs-queue-actions
    text: "IAM policies can grant SQS SendMessage, ReceiveMessage and DeleteMessage on specified queue resources."
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-api-permissions-reference.html
  - id: get-role-policy
    text: "IAM GetRole retrieves role information; GetRolePolicy retrieves an inline policy embedded in a role."
    source: https://docs.aws.amazon.com/service-authorization/latest/reference/list_iam.html
  - id: role-arn-pattern
    text: "An IAM role ARN identifies its account and a wildcard in its resource portion can match multiple roles."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_resource.html
  - id: autoscaling-role-delete
    text: "Delete all dependent Auto Scaling groups before deleting their service-linked role."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-service-linked-role.html
cards:
  - id: iam-011
    q: Does an IAM role trust policy grant the resulting session permission to read application data?
    a: No. It controls who can assume the role. The role permissions policy defines its resource permissions.
    trap: true
    facts:
      - role-trust
      - role-permissions
  - id: iam-025
    q: "How many IAM roles can an instance profile contain, and can a role appear in more than one profile?"
    a: "An instance profile can contain one role; a role can appear in multiple profiles."
    facts: [profile-limit]
  - id: iam-027
    q: An application still uses an IAM user access key. How can the team rotate the key without interrupting
      access?
    a: Create the second key, update applications, inspect old-key usage, deactivate the old key, test the new
      key, and delete the old key after confirming the migration.
    facts:
      - key-limit
      - key-rotation
  - id: iam-028
    q: Can an IAM group contain another group or be named as Principal in an S3 bucket policy?
    a: No. Groups distribute permissions to their user members. They cannot authenticate or sign in, so they cannot be principals in a resource policy.
    trap: true
    facts:
      - group-members
      - group-not-principal
      - group-no-nesting
  - id: iam-030
    q: Why does enabling MFA on the AWS root user not enable MFA for every IAM user?
    a: Root and IAM users have separate MFA configurations. Each identity needs its own additional authentication
      factor.
    facts:
      - mfa-separate
      - mfa-purpose
  - id: iam-031
    q: In AWS MFA, what distinguishes a password from a security key or biometric?
    a: A password is a knowledge factor; a security key is a possession factor; a biometric is an inherence
      factor. MFA combines factors.
    facts:
      - mfa-factors
      - mfa-purpose
  - id: iam-109
    q: "An app has 2 million customers who need AWS access. Should each get an IAM user?"
    a: "No. An account allows at most 5,000 IAM users; use federation or Amazon Cognito for customer identities."
    trap: true
    facts: [user-quota]
  - id: iam-112
    q: "An application on a running EC2 instance now needs S3 access, and the instance has no IAM role. Must it be relaunched?"
    a: "No. **Attach an IAM role** (through an instance profile) to the running instance. An existing role would be replaced, not stacked."
    facts: [attach-running]
  - id: iam-121
    q: "A script uses the AWS CLI on Amazon EC2 and needs AWS permissions without storing long-term access keys. How can it obtain credentials?"
    a: "Use the instance's attached IAM role. The AWS CLI can retrieve its temporary credentials from instance metadata."
    facts: [cli-instance-credentials]
  - id: iam-125
    q: "How is an IAM instance profile created when an EC2 role is configured in the console versus the CLI or API?"
    a: "The console creates a profile with the same name; CLI and API users create it separately."
    facts: [profile-creation]
  - id: iam-146
    q: An EC2 instance has an attached IAM role, yet an AWS CLI command on that instance uses an old IAM user key. Why?
    a: The AWS CLI checks shared credentials files before EC2 instance-profile metadata. Remove or override the higher-priority credentials so it uses the instance role.
    trap: true
    facts: [cli-precedence]
  - id: iam-147
    q: An administrator removed a role from an EC2 instance profile, but the instance still retains the old permissions. Why, and what does AWS recommend instead?
    a: Removing a role from an instance profile can take up to an hour to apply. To change an instance's permissions, replace its instance profile.
    trap: true
    facts: [profile-remove-delay]

  - id: iam-158
    q: "An application uses an active IAM role session when an administrator changes the role permissions policy. Must the session expire before its requests can be affected?"
    a: "No. AWS evaluates applicable policies on requests, so permission changes can affect an active role session."
    trap: true
    facts: [role-permissions]
diagrams:
  - id: iam-ec2-credentials
    title: EC2 applications use temporary role credentials
    width: 820
    height: 230
    nodes:
      - id: role
        label: Role in profile
        icon: res-identity-access-management-role
        x: 20
        y: 90
        w: 170
        h: 72
        tone: security
        info: Trust controls assumption; permissions control resource access.
      - id: app
        label: EC2 application
        icon: ec2
        x: 320
        y: 90
        w: 170
        h: 72
        tone: compute
        info: An SDK provider retrieves and refreshes credentials from instance metadata.
      - id: data
        label: S3 bucket
        icon: res-simple-storage-service-bucket
        x: 630
        y: 90
        w: 170
        h: 72
        tone: storage
        info: Requests use temporary role credentials.
    edges:
      - from: role
        to: app
        step: 1
        label: credentials
      - from: app
        to: data
        step: 2
        label: signed request
    steps:
      - The instance profile exposes the role credentials through EC2 metadata.
      - The application uses the credentials for actions permitted by the role.
revised:
  - date: 2026-11-23
    note: The role chaining card now tests instance profile creation.
    cards: [iam-125]
  - date: 2026-11-23
    note: The role policy card now tests instance profile limits.
    cards: [iam-025]
---

IAM identities determine who makes a request. A role supplies permissions through a temporary session, a period during which temporary credentials are valid. An instance profile connects a role to an EC2 instance so its applications can use those credentials.

### How it works

1. Set the role trust policy to identify who can assume it. Attach a permissions policy for the actions and resources the application needs. Applicable policies are evaluated on requests, so permission edits can affect sessions that are already active.
2. Put the role in an instance profile and attach the profile to EC2. The console creates the profile for an EC2 role; CLI and API workflows create it separately.
3. The application retrieves temporary credentials from instance metadata, information available to software on the instance. An AWS software development kit (SDK) instance profile credential provider can refresh them as EC2 rotates them. The AWS CLI can also retrieve the attached role's temporary credentials from metadata.
4. For human access, IAM groups distribute policies to their user members. Multi-factor authentication (MFA) adds an independent factor: a password is something known, a security key is something held, and a biometric is something inherent to the person.
5. If an application still uses a user access key, create its replacement while the old key is active. Update every consumer, inspect usage, deactivate the old key, test, then delete it after confirming the transition.

### Exam cues

- If the question says grant an application SQS access, think SendMessage, ReceiveMessage and DeleteMessage on the required queue ARNs. Role ARNs include the account ID and can use a resource wildcard.
- If the question says inspect an IAM role, think GetRole for role details and GetRolePolicy for its inline policy. Delete dependent Auto Scaling groups before deleting their service-linked role.
- If the question says EC2 needs AWS access without embedded keys, think role plus instance profile, because the application can retrieve refreshed temporary credentials.
- If the question says role assumption succeeds but a read fails, think role permissions policy, because trust only authorizes assumption.
- If the question says AWS CLI on EC2 ignores the attached instance role, think shared credentials or environment variables, because CLI credential precedence checks them before instance metadata.
- If the question says removing a role from an instance profile left old permissions active, think the one-hour propagation delay, because replacing the instance profile takes effect faster.

### Remember

- An instance profile contains one role. A role can be in multiple profiles.
- A user can have at most two access keys, allowing old and replacement keys to overlap.
- Group policies contribute to user permissions. Groups cannot sign in, be nested, or be named as principals, the authenticated identities in requests.
- Root and IAM users have separate MFA configurations.
- A CodeArtifact token needs `sts:GetServiceBearerToken` and `codeartifact:GetAuthorizationToken`. An EC2 CloudWatch agent can use an instance role with `CloudWatchAgentServerPolicy`.
- AssumeRole: one hour by default, 15 minutes up to the role maximum. Role chaining: one hour at most.

> **Trap:** Enabling root MFA does not configure MFA for the account's IAM users.
