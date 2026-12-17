---
title: Organization enablement and response
level: professional
order: 20
facts:
  - id: organization-admin
    text: The Organizations management account can designate a delegated GuardDuty administrator to manage member accounts.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_organizations.html
  - id: regional-admin
    text: GuardDuty administration and member association are Regional, and the same delegated administrator account must be used across Regions.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_organizations.html#delegated_admin_important
  - id: regional-enablement
    text: Designating the delegated administrator automatically enables GuardDuty for that administrator only in the current Region.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_organizations.html
  - id: auto-all
    text: The ALL auto-enable setting enables GuardDuty for existing and new organization accounts.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/set-guardduty-auto-enable-preferences.html
  - id: auto-new
    text: The NEW auto-enable setting enables GuardDuty automatically only for new member accounts joining the organization.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/set-guardduty-auto-enable-preferences.html
  - id: auto-none
    text: Changing auto-enable to NONE does not disable GuardDuty for existing accounts.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/set-guardduty-auto-enable-preferences.html
  - id: opt-in-order
    text: For NEW auto-enable in an opt-in Region, the member must opt in before joining the organization; ALL can cover an existing member.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_organizations.html#delegated_admin_important
  - id: opt-in-admin
    text: If the delegated administrator opts out of an opt-in Region, auto-enable cannot enable GuardDuty for members where it is disabled.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_organizations.html#delegated_admin_important
  - id: plan-auto
    text: Organization auto-enable preferences can be set for protection plans except Malware Protection for S3.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/set-guardduty-auto-enable-preferences.html
  - id: event-publication
    text: GuardDuty automatically publishes findings as events to EventBridge, including new and aggregated findings.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html
  - id: event-pattern
    text: GuardDuty finding events use source aws.guardduty and detail-type GuardDuty Finding.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html#guardduty_findings_eventbridge_format
  - id: event-target
    text: An EventBridge rule selects events and sends matching events to a target such as Lambda or an SNS topic.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html#eventbridge_events
  - id: member-events
    text: EventBridge rules in the GuardDuty administrator account can act on applicable member findings as well as administrator findings.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html#guardduty_findings_eventbridge_multiaccount
  - id: member-event-publication
    text: GuardDuty publishes applicable member findings to EventBridge in the member account and makes them available to EventBridge rules in the administrator account.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html#guardduty_findings_eventbridge_multiaccount
  - id: member-id
    text: The accountId field in finding details identifies the member account that generated the finding.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html#guardduty_findings_eventbridge_multiaccount
  - id: event-frequency
    text: New finding IDs are sent in near real time; updates for subsequent occurrences default to six hours and can be set to 15 minutes or one hour.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html#eventbridge-freq-notifications-gdu
  - id: finding-retention
    text: GuardDuty stores findings for 90 days; findings can be exported to S3 for longer retention.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html
  - id: suppression-events
    text: Findings automatically archived by suppression rules are not sent to EventBridge; manually archived findings continue to be sent.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html#eventbridge_events
  - id: samples
    text: Sample findings contain placeholder values and can test EventBridge events, filters, and automation.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/sample_findings.html
  - id: samples-api
    text: The console generates a sample of each supported finding type, while the API or CLI can generate selected finding types.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/sample_findings.html#sample_console
  - id: isolation
    text: AWS recommends isolating a potentially compromised EC2 instance with a dedicated security group and removing its other security groups.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/compromised-ec2.html
  - id: connections
    text: Changing security groups does not terminate existing tracked connections on an EC2 instance.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/compromised-ec2.html
  - id: credential-response
    text: For potentially compromised credentials, investigate the IAM entity and API call in the finding and determine whether the activity was legitimate.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/compromised-creds.html
  - id: trusted-lists
    text: Trusted lists suppress findings for trusted entries, while threat lists generate findings for activity involving known malicious entries.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_upload-lists.html#guardduty-threat-intel-list-entity-sets
  - id: lists-admin
    text: In a multi-account environment only the GuardDuty administrator manages lists, which apply to member accounts.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_upload-lists.html#guardduty-lists-entity-sets-considerations
  - id: lists-active
    text: GuardDuty uses a list only when its status is Active, and the list must be activated again after its S3 contents are updated.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_upload-lists.html#guardduty-lists-entity-sets-considerations
  - id: list-precedence
    text: A trusted entry takes precedence if it also appears in a threat list.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_upload-lists.html#guardduty-lists-entity-sets-considerations
  - id: list-types
    text: Entity lists support IP addresses and domains, while legacy IP lists support IP addresses only; SHA-256 file hashes are supported only in threat entity lists.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_upload-lists.html#guardduty-threat-intel-list-entity-sets
  - id: conditional-cfn
    text: An AWS CloudFormation custom resource backed by Lambda can check GuardDuty state before enabling it to avoid a failed duplicate deployment.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/enable-amazon-guardduty-conditionally-by-using-aws-cloudformation-templates.html#enable-amazon-guardduty-conditionally-by-using-aws-cloudformation-templates-summary
  - id: conditional-limit
    text: In the AWS conditional enablement pattern, a suspended GuardDuty keeps its detector, so the pattern reports AlreadyEnabled and does not resume monitoring; a disabled GuardDuty has no detector, so the pattern creates a new one without the old findings.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/enable-amazon-guardduty-conditionally-by-using-aws-cloudformation-templates.html#enable-amazon-guardduty-conditionally-by-using-aws-cloudformation-templates-prereqs
  - id: event-firehose
    text: An EventBridge rule can target an Amazon Data Firehose delivery stream.
    source: https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutTargets.html#API_PutTargets_Examples
  - id: firehose-s3
    text: An Amazon Data Firehose stream can deliver data to an S3 bucket.
    source: https://docs.aws.amazon.com/firehose/latest/dev/dynamic-partitioning-s3bucketprefix.html
  - id: trusted-public-scope
    text: GuardDuty IP address lists and entity lists cover only traffic to publicly routable addresses and domains. Entity list entries also apply to DNS query log findings; IP address list entries do not.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_upload-lists.html#guardduty-lists-entity-sets-considerations
  - id: ip-list-format
    text: A plaintext IP list stores one IPv4 address or CIDR range per line in an S3 object.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_upload-lists.html
  - id: trusted-ip-limit
    text: GuardDuty allows at most one active trusted IP list per account per Region.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_limits.html
  - id: lists-s3-access
    text: GuardDuty lists reference an S3 object, and the GuardDuty administrator must have access to read that S3 object.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty-lists-prerequisites.html
  - id: legacy-ip-list-iam
    text: Managing legacy IP lists requires iam:PutRolePolicy and iam:DeleteRolePolicy on the GuardDuty service-linked role in addition to the managed GuardDuty policy.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty-lists-prerequisites.html
  - id: credential-suppression-rule
    text: After confirming expected gateway traffic, a GuardDuty suppression rule can match the credential-exfiltration finding type and the API caller IPv4 address to automatically archive those findings.
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-iam.html
  - id: all-supported-regions
    text: "AWS recommends enabling Amazon GuardDuty in every supported Region so unauthorized activity can be detected even where an organization runs no expected workloads."
    source: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_settingup.html
diagrams:
  - id: guardduty-finding-response
    title: Route a finding to an automated response
    width: 800
    height: 190
    nodes:
      - { id: gd, label: GuardDuty, sub: finding, icon: guardduty, x: 30, y: 55, w: 170, h: 86, tone: security }
      - { id: eb, label: EventBridge, sub: matching rule, icon: eventbridge, x: 315, y: 55, w: 170, h: 86, tone: integration }
      - { id: fn, label: Lambda, sub: response code, icon: lambda, x: 600, y: 55, w: 170, h: 86, tone: compute }
    edges:
      - { from: gd, to: eb, step: 1 }
      - { from: eb, to: fn, step: 2 }
    steps:
      - GuardDuty publishes a finding event.
      - A matching EventBridge rule invokes the response target.
cards:
  - id: guardduty-002
    q: What should a response workflow do to isolate an EC2 instance after a GuardDuty finding?
    a: Use a response workflow, such as an EventBridge rule invoking Lambda, and configure its isolation action. A finding does not isolate the instance automatically.
    trap: true
    facts: [event-publication, event-target, isolation]
  - id: guardduty-003
    q: How can an organization enable GuardDuty for existing and new member accounts in multiple Regions?
    a: Designate the same delegated administrator in each Region and select ALL for organization auto-enable in each Region.
    facts: [organization-admin, regional-admin, auto-all]
  - id: guardduty-004
    q: How can an EventBridge rule route GuardDuty findings to an automated response?
    a: Match source `aws.guardduty` and detail-type `GuardDuty Finding`, then send matching events to a target such as Lambda.
    facts: [event-pattern, event-target]
  - id: guardduty-005
    q: A GuardDuty finding indicates a potentially compromised EC2 instance. How can a team automate isolation?
    a: Route the finding through EventBridge to Lambda response code that associates an isolation security group and removes the other groups. Existing tracked connections remain.
    facts: [event-publication, event-target, isolation, connections]
  - id: guardduty-006
    q: A GuardDuty finding suggests AWS credentials are compromised. What should the security team investigate?
    a: Identify the IAM entity and API call in the finding, then determine whether the activity was legitimate.
    facts: [credential-response]
  - id: guardduty-013
    q: What happens when GuardDuty organization auto-enable is changed from ALL to NONE?
    a: Existing accounts are not disabled; NONE stops automatic enablement for new accounts.
    facts: [auto-none]
  - id: guardduty-014
    q: An existing organization member opts into a Region after joining. Why might GuardDuty NEW auto-enable not work?
    a: NEW requires the member to opt in before joining. Use ALL or manage the existing member individually in that Region.
    trap: true
    facts: [opt-in-order]
  - id: guardduty-015
    q: How can a security team route GuardDuty member findings centrally and identify the originating account?
    a: Use an EventBridge rule in the delegated administrator account and inspect the finding's `accountId`. Applicable findings also reach EventBridge in the member account.
    facts: [member-event-publication, member-id]
  - id: guardduty-016
    q: A GuardDuty finding recurs after its first notification. What is the default EventBridge update frequency?
    a: Six hours for subsequent occurrences. New finding IDs are sent in near real time.
    facts: [event-frequency]
  - id: guardduty-017
    q: How can a team test a GuardDuty EventBridge rule without generating a real threat?
    a: Generate sample findings with placeholder values. The API or CLI can select specific finding types.
    facts: [samples, samples-api]
  - id: guardduty-018
    q: How do GuardDuty trusted and threat lists affect detection?
    a: Trusted entries suppress findings; known malicious entries in threat lists can generate findings. Trusted entries take precedence when both lists contain the same entry.
    facts: [trusted-lists, list-precedence]
  - id: guardduty-019
    q: A team edits a GuardDuty threat list stored in S3. What must it do for GuardDuty to use the changes?
    a: Activate the list again and wait for its status to become Active.
    facts: [lists-active]
  - id: guardduty-020
    q: Who manages GuardDuty trusted and threat lists for member accounts in a multi-account environment?
    a: The GuardDuty administrator manages the lists, which apply to member accounts.
    facts: [lists-admin]
  - id: guardduty-021
    q: An AWS CloudFormation deployment may target accounts where GuardDuty already exists. How can it avoid a duplicate enablement failure?
    a: Use a Lambda-backed custom resource to check GuardDuty state before enabling it. A suspended detector stays suspended (the pattern reports AlreadyEnabled); a disabled one is recreated without its old findings.
    facts: [conditional-cfn, conditional-limit]
  - id: guardduty-022
    q: A GuardDuty finding is automatically archived by a suppression rule. Will EventBridge receive it?
    a: No. Automatically suppressed findings are not sent to EventBridge; manually archived findings continue to be sent.
    trap: true
    facts: [suppression-events]
  - id: guardduty-037
    q: How can a team deliver Amazon GuardDuty finding events to Amazon S3 through Amazon EventBridge?
    a: Match GuardDuty findings in an EventBridge rule targeting a Firehose stream configured with an S3 destination.
    facts: [event-publication, event-firehose, firehose-s3]
  - id: guardduty-038
    q: A team adds a private RFC 1918 CIDR range to an Amazon GuardDuty trusted IP list, but findings and DNS alerts still appear. Why?
    a: "Trusted lists only cover publicly routable addresses, so a private range has no effect. A legacy trusted IP list also never applies to DNS query log findings; an entity list does."
    trap: true
    facts: [trusted-public-scope, ip-list-format]
  - id: guardduty-039
    q: How many trusted IP lists can an AWS account have active in Amazon GuardDuty per Region?
    a: "One trusted IP list per account per Region."
    facts: [trusted-ip-limit]
  - id: guardduty-040
    q: An administrator with the managed AmazonGuardDutyFullAccess policy cannot manage legacy IP lists in Amazon GuardDuty. Which permissions are missing?
    a: "`iam:PutRolePolicy` and `iam:DeleteRolePolicy` on the GuardDuty service-linked role, plus read access to the list's S3 object."
    facts: [legacy-ip-list-iam, lists-s3-access]
  - id: guardduty-041
    q: After verifying that an Amazon GuardDuty credential-exfiltration finding comes from an expected corporate gateway, how should the team suppress findings for that verified traffic only?
    a: "Create a suppression rule matching both the credential-exfiltration finding type and the gateway's API caller IPv4 address."
    facts: [credential-suppression-rule]
  - id: guardduty-042
    q: "An organization runs workloads in only two AWS Regions. Where should it enable Amazon GuardDuty to detect unauthorized use of other Regions?"
    a: "Every supported Region, including unused Regions. Unexpected activity can occur outside the Regions hosting approved workloads."
    facts: [all-supported-regions]
---
GuardDuty can be managed across an organization and can send findings to automation. The delegated administrator is the account chosen to manage GuardDuty for associated member accounts.

### How it works

1. Enable GuardDuty in every supported Region, including Regions without expected workloads, to detect unauthorized activity there. The Organizations management account designates a delegated GuardDuty administrator. Repeat the setup in each desired Region, using the same administrator account. Designation enables GuardDuty for that administrator in the current Region only.
2. Set auto-enable for GuardDuty and supported protection plans in each Region. Malware Protection for S3 is not included in organization auto-enable.

| Setting | Effect |
| --- | --- |
| `ALL` | Enable for existing and new organization accounts |
| `NEW` | Enable only for new accounts when they join |
| `NONE` | Do not automatically enable new accounts; existing enablement remains |

3. GuardDuty publishes finding events to EventBridge. A rule matches `source: aws.guardduty` and `detail-type: GuardDuty Finding`, optionally filtering finding details, and sends matches to a target such as Lambda or an SNS topic. Lambda can run response code; SNS can deliver notifications.
4. Applicable member findings reach EventBridge in both the member account and the delegated administrator account. Use the finding's `accountId` to identify the originating account. Generate sample findings with placeholder values to test rules and automation.
5. To tailor detection, the administrator manages trusted and threat lists for members. Trusted entries suppress findings; threat entries identify known malicious sources. After changing a list in S3, activate it again and wait for Active status.

Entity lists can contain IP addresses and domains; legacy IP lists contain IPv4 addresses only (one address or CIDR per line in plaintext in S3). SHA-256 file hashes, which identify file contents, are supported only in threat entity lists. Lists apply only to traffic destined for publicly routable addresses and domains; IP address lists skip DNS query log findings while entity lists cover them; a trusted entry takes precedence if an entry is also on a threat list. The administrator needs S3 access to the list object, and managing legacy IP lists also requires `iam:PutRolePolicy` and `iam:DeleteRolePolicy` on the GuardDuty service-linked role.

For infrastructure deployments, an AWS CloudFormation custom resource can invoke Lambda to check GuardDuty state before enabling it. This avoids duplicate enablement failures. A suspended GuardDuty keeps its detector, so the example reports AlreadyEnabled and leaves monitoring off; a disabled GuardDuty has no detector, so the example creates a new one without the old findings.

### Exam cues

- If the question says deliver GuardDuty findings to S3 through EventBridge, think a Firehose target with an S3 destination, because the rule can send matching events to the stream.
- If the question says cover existing and future accounts, think `ALL`, because `NEW` covers only accounts joining after the setting is applied.
- If the question says an existing member opted into a Region after joining, think `ALL` or individual enablement, because `NEW` requires opting in before joining.
- If the question says centralize member alerts, think an administrator-account EventBridge rule, because it can match applicable member findings.
- If the question says quarantine a potentially compromised EC2 instance, think EventBridge and response code, because a finding alone is not an isolation action.
- If the question says a changed S3 threat list has no effect, think reactivation, because GuardDuty uses the updated list only when it is Active.
- If the question says expected gateway traffic triggers credential-exfiltration findings, think a suppression rule matching both the finding type and API caller IPv4 address, because it archives only that verified source.
- If the question says legacy IP list setup fails despite the GuardDuty managed policy, think `iam:PutRolePolicy` and `iam:DeleteRolePolicy` on the service-linked role and S3 object access.
- If the question says test an alert without a real threat, think sample findings, because they contain placeholder values and can exercise the rule.
- If the question says deploy GuardDuty where it may already exist, think a Lambda-backed CloudFormation custom resource, because it can check state before enabling.

### Remember

- Enable GuardDuty in unused supported Regions as well as workload Regions.
- New finding IDs reach EventBridge in near real time. Updates for recurring findings default to 6 hours; 15 minutes and 1 hour are alternatives.
- GuardDuty retains findings for 90 days. Export to S3 for longer retention.
- Automatically suppressed findings are not sent to EventBridge; manually archived findings continue to be sent.
- Changing an EC2 security group does not terminate existing tracked connections.
- In an opt-in Region, an administrator that has opted out cannot auto-enable GuardDuty for disabled members.
- Each account can have at most one active trusted IP list per Region; lists apply only to publicly routable destinations, and legacy IP lists don't apply to DNS findings.

> **Trap:** A GuardDuty finding does not itself quarantine an instance. A separate response must perform isolation; replacing security groups does not end existing tracked connections.
