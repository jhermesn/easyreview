---
title: IAM operational safeguards
level: professional
order: 130
facts:
  - id: custom-policy-checks
    text: Custom policy checks can compare with a reference policy for new access, check specified actions or
      resources, or check for public access.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-checks-validating-policies.html#access-analyzer-custom-policy-checks-overview
  - id: policy-validation
    text: Policy validation checks grammar and AWS best practices and returns errors, security warnings, warnings
      and suggestions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-validation.html#access-analyzer-policy-validation
  - id: unused-region
    text: Unused access findings do not depend on Region, so an analyzer is not needed in every Region.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html#what-is-access-analyzer-resource-identification
  - id: external-region
    text: External access analysis covers resources in the analyzer Region; create analyzers in each Region with
      supported resources.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html#what-is-access-analyzer-resource-identification
  - id: generation-passrole-gap
    text: Generated policies omit iam:PassRole because it is not a CloudTrail API action.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-generation.html#access-analyzer-policy-generation-know
  - id: generation-data-gap
    text: Policy generation does not identify action-level activity for data events such as S3 object data events.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-policy-generation.html#access-analyzer-policy-generation-know
  - id: credential-vpc
    text: Compare aws:SourceVpc with aws:Ec2InstanceSourceVpc to require EC2 role credentials to be used through
      an endpoint in their original VPC.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-ec2instancesourcevpc
  - id: credential-ip
    text: Compare aws:VpcSourceIp with aws:Ec2InstanceSourcePrivateIPv4 along with the VPC comparison; private
      addresses alone are not globally unique.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-ec2instancesourceprivateip4
  - id: credential-scope
    text: The EC2 credential restriction example checks ec2:SourceInstanceARN for presence and exempts forwarded
      service calls using aws:ViaAWSService.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-ec2instancesourcevpc
  - id: notprincipal-deny
    text: A resource Deny with NotPrincipal denies IAM principals with boundaries regardless of the NotPrincipal
      exceptions; AWS recommends ArnNotEquals on aws:PrincipalArn.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html#access_policies_boundaries
  - id: source-account
    text: aws:SourceAccount is included only when an AWS service principal directly calls a resource on behalf of a resource that triggered the service request; not all service integrations use the key.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourceaccount
  - id: department-mapping
    text: An Identity Center attribute named Department can map to the supported external-identity source value
      ${path:enterprise.department}.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/attributemappingsconcept.html#attributemappingsconcept
  - id: identity-center-abac
    text: IAM Identity Center passes selected access-control attributes to accounts as session tags referenced
      through aws:PrincipalTag.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/attributesforaccesscontrol.html#attributesforaccesscontrol
  - id: identity-center-config
    text: Select attributes for access control, map source values to keys, and add ABAC rules to permission set
      policies or resource policies.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/configure-abac-attributes.html#configure-abac-attributes
  - id: abac-keys
    text: Use aws:PrincipalTag/tag-key and the supported resource-tag condition key to compare principal and
      resource attributes.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-principaltag
  - id: tag-session-permission
    text: Roles receiving session tags from an identity provider need sts:TagSession permission in their trust
      policy.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html#id_session-tags_know
  - id: tag-controls
    text: sts:TagSession permissions can restrict allowed session tag keys and values.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html#id_session-tags_permissions-required
  - id: federation-duration
    text: GetFederationToken for IAM users defaults to twelve hours and supports fifteen minutes to thirty-six
      hours; root-based sessions are capped at one hour.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_GetFederationToken.html#API_GetFederationToken
  - id: sessiontoken-duration
    text: GetSessionToken for IAM users defaults to twelve hours and supports fifteen minutes to thirty-six hours;
      root sessions default to and are capped at one hour.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_GetSessionToken.html#API_GetSessionToken
  - id: arn-condition-matching
    text: "IAM ArnEquals and ArnLike perform the same case-sensitive comparison: they match each ARN component separately and accept * and ? wildcards."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html#Conditions_ARN
  - id: variable-resource-component
    text: "An IAM Resource ARN may substitute policy variables only within its final resource component; variables cannot replace its partition, service, Region, or account fields."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html#policy-vars-resourceelement
  - id: notaction-allow-scope
    text: "With Effect Allow, IAM NotAction grants applicable actions omitted from its list within the statement's resource scope; listed actions receive no decision from that statement."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_notaction.html
  - id: forwarded-service-chain
    text: "For supported services using the caller's credentials, aws:CalledVia records intermediaries in call order but cannot enforce that order; CalledViaFirst and CalledViaLast constrain the first and last services. Calls using service roles do not supply CalledVia."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-calledvia
  - id: principal-userid-format
    text: "The IAM aws:userid value depends on the caller: an IAM user has its unique user ID, while an assumed role has its unique role ID followed by a colon and session name."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html#principaltable
  - id: variable-condition-operators
    text: "IAM policy variables can supply condition values for string and ARN operators; numeric, date, Boolean, binary, IP-address, and Null comparisons do not accept policy variables."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html#policy-vars-conditionelement
  - id: finding-event-fields
    text: An external access finding event in EventBridge carries fields such as isPublic, status and resourceType, which an event pattern can filter on.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-eventbridge.html
  - id: eventbridge-findings
    text: IAM Access Analyzer sends finding and preview state-change events to Amazon EventBridge (source aws.access-analyzer) to trigger notifications or automated remediation.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-eventbridge.html
  - id: power-user-access
    text: The PowerUserAccess AWS managed policy grants broad access across AWS services while excluding most IAM, Organizations, and Account management actions.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/PowerUserAccess.html
  - id: power-user-org-read
    text: PowerUserAccess leaves out most Organizations actions through NotAction, but it still allows organizations:DescribeOrganization and organizations:DescribeEffectivePolicy.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/PowerUserAccess.html
  - id: system-admin
    text: The SystemAdministrator job function policy covers operational services such as EC2, CloudWatch, CloudTrail, RDS and S3, and it contains no AWS Organizations actions.
    source: https://docs.aws.amazon.com/aws-managed-policy/latest/reference/SystemAdministrator.html
  - id: missing-tag
    text: When a tag is missing on the principal or the resource, StringEquals does not match, so an Allow gives nothing; StringNotEquals does match a missing value.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_variables.html
  - id: saml-role-attribute
    text: "A SAML assertion for AWS must carry a Role attribute with at least one pair of ARNs: the IAM role and the IAM SAML provider the identity provider maps the user to."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_saml_assertions.html
  - id: assume-saml-inputs
    text: AssumeRoleWithSAML requires the ARN of the role, the ARN of the SAML provider in IAM and the base64-encoded assertion.
    source: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithSAML.html
cards:
  - id: iam-061
    q: A CI pipeline must reject an IAM policy that adds access beyond an approved baseline. Which Access Analyzer
      capability fits?
    a: A custom policy check against a reference policy. Grammar validation alone does not compare permission
      scope with your baseline.
    facts:
      - custom-policy-checks
      - policy-validation
  - id: iam-063
    q: Should an IAM unused access analyzer be created in every AWS Region like an external access analyzer?
    a: No. Unused access findings do not vary by Region; external analysis is Regional.
    trap: true
    facts:
      - unused-region
      - external-region
  - id: iam-064
    q: An IAM policy generated from CloudTrail omits iam:PassRole and S3 data-event actions. Does that prove the
      application does not need them?
    a: No. Policy generation does not include PassRole or identify action-level data-event activity. Review and
      customize the template.
    trap: true
    facts:
      - generation-passrole-gap
      - generation-data-gap
  - id: iam-029
    q: A security team wants stolen EC2 role credentials rejected outside their original VPC and private address.
      Which IAM context keys should it compare?
    a: Compare aws:SourceVpc with aws:Ec2InstanceSourceVpc and aws:VpcSourceIp with
      aws:Ec2InstanceSourcePrivateIPv4. Scope the restriction to EC2 credentials and account for forwarded
      service calls.
    facts:
      - credential-vpc
      - credential-ip
      - credential-scope
  - id: iam-038
    q: A resource Deny with NotPrincipal lists an exception for an IAM role, but attaching a boundary makes the
      role lose access. What should the policy author inspect?
    a: The NotPrincipal Deny. For principals with boundaries it denies regardless of those exceptions. AWS
      recommends ArnNotEquals with aws:PrincipalArn.
    trap: true
    facts:
      - notprincipal-deny
  - id: iam-065
    q: An IAM policy expects aws:SourceAccount on a direct request made by an IAM user. Will that key be present?
    a: No. The key is available only for qualifying direct AWS service principal calls on behalf of a triggering resource, and not every service integration uses it.
    facts:
      - source-account
    trap: true
  - id: iam-059
    q: An Identity Center team wants access based on a populated external Department attribute. What should it
      configure?
    a: Map an access-control key such as Department to ${path:enterprise.department}, then use its session tag
      through aws:PrincipalTag/Department in ABAC policies that compare resource attributes.
    facts:
      - department-mapping
      - identity-center-abac
      - identity-center-config
      - abac-keys
  - id: iam-060
    q: A SAML provider starts sending IAM session tags and role assumption fails. Which trust permission may be
      missing?
    a: sts:TagSession. Roles receiving provider session tags need it in their trust policy. Restrict tag keys and
      values to the intended attributes.
    facts:
      - tag-session-permission
      - tag-controls
  - id: iam-055
    q: An IAM-user broker calls GetFederationToken without requesting a duration. What are its default and maximum
      durations?
    a: Twelve hours by default and thirty-six hours maximum for IAM user credentials. Root-based sessions are
      limited to one hour.
    facts:
      - federation-duration
  - id: iam-056
    q: Does the IAM user GetSessionToken operation have the same one-hour default as AssumeRole?
    a: No. GetSessionToken for IAM users defaults to twelve hours and supports fifteen minutes to thirty-six
      hours. Root-based sessions default to and cannot exceed one hour.
    trap: true
    facts:
      - sessiontoken-duration
  - id: iam-164
    q: "An IAM policy uses ArnEquals with an ARN pattern containing a wildcard. Must the author switch to ArnLike for wildcard matching?"
    a: "No. ArnEquals and ArnLike have identical wildcard behavior and compare each ARN component separately, with case sensitivity."
    facts: [arn-condition-matching]
  - id: iam-165
    q: "An IAM policy author wants a principal tag to supply the account field of a Resource ARN. Is that a valid policy-variable location?"
    a: "No. Resource ARN variables belong after the fifth colon, within the resource component. The account field cannot be substituted."
    facts: [variable-resource-component]
  - id: iam-166
    q: "An IAM Allow uses NotAction to exclude s3:DeleteBucket. Does that prevent a separate policy from allowing bucket deletion?"
    a: "No. The exclusion leaves DeleteBucket unaffected by that statement. It is not an explicit Deny; another applicable Allow can grant it."
    facts: [notaction-allow-scope]
  - id: iam-167
    q: "An IAM policy must require a supported forwarded request to start with AWS CloudFormation. Is checking membership in aws:CalledVia sufficient?"
    a: "Use aws:CalledViaFirst to constrain the first intermediary. CalledVia tests services in the chain but cannot enforce their order; it is absent for calls made using a service role."
    facts: [forwarded-service-chain]
  - id: iam-168
    q: "An Amazon S3 policy condition compares aws:userid with an IAM role name, but assumed-role requests fail. What identifier format should the author account for?"
    a: "The unique role ID followed by :session-name. An assumed-role aws:userid is not simply the role name or the IAM user ID."
    facts: [principal-userid-format]
  - id: iam-169
    q: "An IAM policy compares a resource tag with a principal tag supplied as a policy variable. Which condition-operator families accept that variable?"
    a: "String or ARN operators. Policy variables cannot supply values for numeric, date, Boolean, binary, IP-address, or Null comparisons."
    facts: [variable-condition-operators]
  - id: iam-229
    q: A team wants an alert only when IAM Access Analyzer reports an S3 bucket that is open to the public. How can Amazon EventBridge ignore the other findings?
    a: "Match on the event detail: `isPublic` true, `status` ACTIVE and `resourceType` AWS::S3::Bucket, with source `aws.access-analyzer`.\nThe rule then sends only those findings to its target."
    facts: [finding-event-fields, eventbridge-findings]
  - id: iam-226
    q: A developer must create resources in most AWS services and also read the ID of the organization the account belongs to, but must not manage IAM. Which AWS managed policy fits?
    a: "`PowerUserAccess`. It leaves out IAM and Organizations management but still allows `organizations:DescribeOrganization`.\n`SystemAdministrator` has no Organizations actions."
    trap: true
    facts: [power-user-access, power-user-org-read, system-admin]
  - id: iam-228
    q: An ABAC policy in IAM compares principal and resource tags with StringEquals. A user has no team tag. Does an untagged resource match that user?
    a: "No. A missing tag has no equal value, so the Allow does not apply.\nBe careful with StringNotEquals: it does match a missing value."
    trap: true
    facts: [missing-tag]
  - id: iam-224
    q: Users sign in to a corporate SAML 2.0 identity provider, but AWS gives them no role. The IAM SAML provider and the role trust are correct. What should be checked in the assertion?
    a: "The Role attribute. The identity provider must map the user or group to a pair of ARNs, the IAM role and the IAM SAML provider.\nWithout that pair, AWS does not know which role to give."
    facts: [saml-role-attribute]
  - id: iam-225
    q: An application calls AWS STS AssumeRoleWithSAML itself. Besides the assertion, which two values must it pass?
    a: "The ARN of the role and the ARN of the SAML provider in IAM.\nThe SAML provider ARN tells AWS which identity provider issued the assertion."
    facts: [assume-saml-inputs]
---

IAM operational safeguards help teams review policies and control how temporary credentials are used. The right check depends on the policy, the request context and the source of the session.

### How it works

1. To detect added access, use a custom policy check against a reference policy. Grammar validation does not compare permission scope with the baseline.
2. Create external access analyzers in each Region with supported resources. Unused access findings do not depend on Region.
3. To restrict EC2 role credentials to their original network, compare `aws:SourceVpc` with `aws:Ec2InstanceSourceVpc`, and `aws:VpcSourceIp` with `aws:Ec2InstanceSourcePrivateIPv4`. AWS's example checks for `ec2:SourceInstanceARN` and exempts forwarded service calls with `aws:ViaAWSService`.
4. For IAM Identity Center attribute-based access control (ABAC), select and map access-control attributes. For example, map `Department` to `${path:enterprise.department}`. Identity Center passes selected attributes as session tags; policies can compare `aws:PrincipalTag/Department` with a supported resource tag.
5. A role receiving provider session tags needs `sts:TagSession` in its trust policy. Restrict the permitted tag keys and values.
6. For policy variables, substitute only inside the resource component of a `Resource` ARN, after its fifth colon. Condition values accept variables with string or ARN operators.

| Policy element or key | Evaluation rule |
|---|---|
| `ArnEquals`, `ArnLike` | Identical case-sensitive matching, with wildcards in each ARN component |
| `Allow` with `NotAction` | Allows applicable unlisted actions within the resource scope; leaves listed actions unaffected |
| `aws:CalledVia` | Identifies services forwarding the caller's credentials; cannot enforce their order |
| `aws:CalledViaFirst`, `aws:CalledViaLast` | Constrain the first or last service in that forwarded chain |
| `aws:userid` | Unique user ID for a user; unique role ID plus session name for an assumed role |

### Exam cues

- If the question says an IAM policy must require a particular first intermediary, think `aws:CalledViaFirst`, because membership in `aws:CalledVia` cannot enforce order.
- If the question says an `Allow` excludes an action through `NotAction`, think unaffected action, because another applicable statement can still allow it.
- If the question says a pipeline must reject access beyond a baseline, think custom policy check against a reference policy, because grammar validation does not compare access.
- If the question says generated permissions omit `iam:PassRole` or S3 data-event actions, think generation limits, because `iam:PassRole` is not a CloudTrail API action and data-event activity is not identified at action level.
- If the question says EC2 credentials must stay at their original private address, think both VPC and IP comparisons, because private addresses alone are not globally unique.
- If the question says an IAM user request lacks `aws:SourceAccount`, think request context, because the key applies to qualifying direct service principal calls and not every service integration uses it.
- If the question says a resource Deny with `NotPrincipal` blocks a role with a boundary, think `ArnNotEquals` with `aws:PrincipalArn`, because the Deny applies to principals with boundaries regardless of its exceptions.
- If the question says alert only on public resources, think an EventBridge pattern on `isPublic` and `status`, because the Access Analyzer finding event carries both fields.
- If the question says broad service access plus reading the organization details, think `PowerUserAccess`, because it keeps `organizations:DescribeOrganization` and `SystemAdministrator` has no Organizations actions.
- If the question says SAML users sign in but get no role, think the Role attribute of the assertion, because it must pair the IAM role with the IAM SAML provider.

### Remember

- Policy variables cannot replace an ARN's service, Region, or account fields.
- Variables work with string and ARN conditions, not numeric, date, Boolean, binary, IP-address, or Null operators.
- `aws:CalledVia` is absent when the service uses a service role rather than the caller's credentials.
- IAM user sessions from `GetFederationToken` and `GetSessionToken` default to twelve hours and support fifteen minutes to thirty-six hours.
- Root sessions from either operation are capped at one hour. `GetSessionToken` also defaults to one hour for root.
- Missing tag on the principal or the resource: `StringEquals` does not match, `StringNotEquals` does.
- `AssumeRoleWithSAML` inputs: role ARN, SAML provider ARN and the base64-encoded assertion.

> **Trap:** A generated policy omitting an action does not prove the application does not need it. Review the template and its generation limits.
