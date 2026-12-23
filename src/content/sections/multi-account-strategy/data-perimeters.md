---
title: "Data perimeters: trusted identities, resources and networks"
level: professional
order: 50
facts:
  - id: perimeter-goal
    text: A data perimeter is a set of guardrails that allows only trusted identities to access trusted resources from expected networks.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_data-perimeters.html
  - id: perimeter-coarse
    text: Data perimeter guardrails are coarse-grained and do not replace fine-grained access controls or least privilege work.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_data-perimeters.html
  - id: perimeter-identity
    text: The identity perimeter uses aws:PrincipalOrgID and related keys in resource control policies and VPC endpoint policies.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_data-perimeters.html
  - id: perimeter-resource
    text: The resource perimeter uses aws:ResourceOrgID and related keys in service control policies and VPC endpoint policies.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_data-perimeters.html
  - id: perimeter-network
    text: The network perimeter uses keys such as aws:SourceIp, aws:SourceVpc and aws:SourceVpce in service control policies for identities and resource control policies for resources.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_data-perimeters.html
  - id: perimeter-vpce-keys
    text: aws:VpceAccount, aws:VpceOrgPaths and aws:VpceOrgID cover new VPC endpoints without policy updates, but AWS advises them only when every restricted service supports them.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_data-perimeters.html
  - id: perimeter-sourceip
    text: aws:SourceIp works only with public IP ranges and is absent when the request goes through a VPC endpoint.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-sourceip
  - id: perimeter-service-principal
    text: A Deny cannot exempt AWS service principals with NotPrincipal, so perimeter statements use aws:PrincipalIsAWSService, and SCPs never apply to service principals.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-a-data-perimeter-on-aws/perimeter-implementation.html
  - id: perimeter-fas
    text: aws:ViaAWSService lets network guardrails except requests that a service such as CloudFormation or Athena makes for you with forward access sessions.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-a-data-perimeter-on-aws/perimeter-implementation.html
  - id: perimeter-aws-owned
    text: Access to AWS owned resources, such as package buckets, needs exceptions in the resource perimeter.
    source: https://docs.aws.amazon.com/whitepapers/latest/building-a-data-perimeter-on-aws/perimeter-implementation.html
  - id: perimeter-ifexists
    text: In a Deny with a negated operator such as StringNotEqualsIfExists, a request that lacks the condition key is still denied.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html
  - id: perimeter-analyzer
    text: IAM Access Analyzer external access analyzers identify resources shared with principals outside your zone of trust.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html
diagrams:
  - id: multi-account-data-perimeters
    title: Where each perimeter condition sits
    width: 800
    height: 440
    nodes:
      - { id: principal, label: Your principals, sub: "SCP on identities", x: 30, y: 180, w: 180, h: 86, tone: security, icon: res-users }
      - { id: endpoint, label: VPC endpoint, sub: "endpoint policy", x: 310, y: 180, w: 180, h: 86, tone: network, icon: privatelink }
      - { id: resource, label: Your resources, sub: "RCP on resources", x: 590, y: 180, w: 180, h: 86, tone: storage, icon: res-simple-storage-service-bucket }
      - { id: outsider, label: Outside caller, x: 310, y: 30, w: 180, h: 86, tone: user, icon: res-users, sub: "stolen credentials" }
      - { id: foreign, label: Foreign bucket, x: 590, y: 330, w: 180, h: 86, tone: neutral, icon: res-simple-storage-service-bucket, sub: "not your organization" }
    edges:
      - { from: principal, to: endpoint, step: 1 }
      - { from: endpoint, to: resource, step: 2 }
      - { from: outsider, to: resource, step: 3, dashed: true }
      - { from: principal, to: foreign, step: 4, dashed: true }
    steps:
      - "Your principal calls from your VPC. The endpoint policy admits trusted identities and trusted resources."
      - "The resource accepts trusted identities from expected networks through its RCP."
      - "A call from outside your networks fails the network condition in the RCP or SCP."
      - "A copy to a bucket outside the organization fails the `aws:ResourceOrgID` condition in the SCP."
    facts: [perimeter-identity, perimeter-resource, perimeter-network]
cards:
  - id: multi-account-strategy-034
    q: Stolen IAM role credentials of an AWS account are used from an attacker's own computer against S3. Which data perimeter stops this?
    a: "The **network perimeter**.\nSCP or RCP conditions such as `aws:SourceIp` or `aws:SourceVpc` allow only expected networks. The identity is still yours, so identity checks pass."
    trap: true
    facts: [perimeter-network, perimeter-identity]
  - id: multi-account-strategy-035
    q: An employee with valid corporate AWS credentials tries to copy company data into a personal S3 bucket. Which data perimeter control blocks it?
    a: "The **resource perimeter**: an SCP or endpoint policy requiring `aws:ResourceOrgID` to be your organization."
    facts: [perimeter-resource]
  - id: multi-account-strategy-036
    q: Which AWS policy types enforce the identity perimeter, and which condition key is central?
    a: "Resource control policies and VPC endpoint policies, with `aws:PrincipalOrgID`."
    facts: [perimeter-identity]
  - id: multi-account-strategy-037
    q: An AWS network perimeter lists VPC endpoint IDs and must be edited for every new endpoint. Which keys avoid this, and what is the catch?
    a: "`aws:VpceOrgID`, `aws:VpceOrgPaths` or `aws:VpceAccount`.\nUse them only if all restricted services support them; otherwise use `aws:SourceVpc` or `aws:SourceVpce`."
    facts: [perimeter-vpce-keys]
  - id: multi-account-strategy-038
    q: An AWS network perimeter denies requests outside an `aws:SourceIp` range. Traffic from a VPC through an endpoint is now denied, even from private addresses in that range. Why?
    a: "`aws:SourceIp` is only for public addresses and is absent through a VPC endpoint.\nAllow that path with a VPC key such as `aws:SourceVpc`."
    trap: true
    facts: [perimeter-sourceip, perimeter-network]
  - id: multi-account-strategy-039
    q: A data perimeter SCP allows only corporate networks, and CloudFormation then fails to create resources with the user's permissions. Which AWS condition key provides the exception?
    a: "`aws:ViaAWSService`, for calls a service makes on your behalf through forward access sessions."
    facts: [perimeter-fas]
  - id: multi-account-strategy-040
    q: An AWS resource perimeter breaks software installs that read packages from buckets AWS owns. What is wrong and how is it fixed?
    a: "Those buckets are outside your organization.\nAdd an exception for the required AWS owned resources to the perimeter policies."
    facts: [perimeter-aws-owned]
  - id: multi-account-strategy-041
    q: A Deny statement in an AWS policy uses StringNotEqualsIfExists on `aws:PrincipalOrgID`. Does a request without that key slip through?
    a: "No. With a negated operator in a Deny, a missing key still matches and the request is denied.\nAdd exceptions for legitimate callers that lack it."
    trap: true
    facts: [perimeter-ifexists]
  - id: multi-account-strategy-042
    q: A team has deployed AWS data perimeter guardrails. Can it stop reviewing IAM permissions and external sharing?
    a: "No. Perimeters are coarse guardrails beside least privilege.\nUse IAM Access Analyzer external access findings to see what is still shared outside."
    trap: true
    facts: [perimeter-coarse, perimeter-analyzer]
---

A data perimeter is a set of organization-wide guardrails that keeps company data between your own identities, your own resources and your expected networks. It protects against stolen credentials, copies to outside accounts and over-shared resources, even when one account writes a loose policy.

### How it works

1. Define what is trusted: your organization and the AWS services that act for you, your resources, and your data centers and VPCs.
2. Guard identities with service control policies (SCPs), which limit what your principals reach.
3. Guard resources with resource control policies (RCPs), which limit who reaches them.
4. Guard networks with VPC endpoint policies, which limit what passes through your VPCs.
5. Write exceptions for AWS service principals, forward access sessions, AWS owned resources and known partners.
6. Keep fine-grained permissions, and watch for external sharing with Access Analyzer.

| Perimeter | Objective | Policies | Key |
| --- | --- | --- | --- |
| Identity | Only trusted identities | RCP, endpoint policy | `aws:PrincipalOrgID` |
| Resource | Only trusted resources | SCP, endpoint policy | `aws:ResourceOrgID` |
| Network | Only expected networks | SCP, RCP | `aws:SourceIp`, `aws:SourceVpc`, `aws:SourceVpce` |

A forward access session is when a service makes a further request with your identity, so it arrives from an AWS network.

### Exam cues

- If the question says credentials used from outside the company, think network perimeter, because the identity itself is valid.
- If the question says data copied to an external bucket, think resource perimeter, because it checks who owns the target.
- If the question says outsiders must never read your data, think identity perimeter in an RCP, because it checks the caller's organization.
- If the question says an AWS service breaks under a network guardrail, think `aws:ViaAWSService` or `aws:PrincipalIsAWSService`, depending on whether it uses your identity or its own.

### Remember

- Three perimeters: identity, resource, network.
- SCPs do not apply to service principals.
- `aws:SourceIp` is absent through a VPC endpoint.

> **Trap:** A perimeter grants nothing and does not replace least privilege. It only rules out access paths you never want.
