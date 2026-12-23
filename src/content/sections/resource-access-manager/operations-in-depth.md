---
title: Organization sharing and permission versions
level: professional
order: 20
facts:
  - id: ram-org-enable
    text: Organization sharing requires enabling sharing through AWS RAM from the management account with all Organizations features enabled; enabling trusted access only in Organizations does not create the required service-linked role.
    source: https://docs.aws.amazon.com/ram/latest/userguide/getting-started-sharing.html#getting-started-sharing-orgs
  - id: ram-retain
    text: RetainSharingOnAccountLeaveOrganization can be enabled when creating an individual account share that allows external principals; it sends an invitation and preserves access if the account leaves the organization.
    source: https://docs.aws.amazon.com/ram/latest/userguide/getting-started-sharing.html#getting-started-sharing-orgs
  - id: ram-retain-limits
    text: The retention option does not apply to organization or OU shares and cannot be used with resources shareable only within an organization.
    source: https://docs.aws.amazon.com/ram/latest/userguide/getting-started-sharing.html#getting-started-sharing-orgs
  - id: ram-version
    text: A new share uses the default version of its managed permission, and existing shares do not automatically update when a new default version is released.
    source: https://docs.aws.amazon.com/ram/latest/userguide/security-ram-permissions.html#security-ram-permissions
  - id: participant-view
    text: "In a shared VPC, participants can describe the route tables and network ACLs but cannot create, delete or replace them."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-share-limitations.html
  - id: participant-gateways
    text: "In a shared VPC subnet, participants cannot create or attach internet gateways, and they cannot create, delete or even describe NAT gateways."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-share-limitations.html
  - id: participant-quota
    text: "Participants can create network interfaces and security groups in a shared VPC, and these count against the VPC quotas of the participant account, not of the owner."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-share-limitations.html
  - id: participant-tags
    text: "Tags on a shared VPC and on the resources in it are not shared with the participants."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-share-limitations.html
  - id: unshare-keeps
    text: "The owner can stop sharing a subnet at any time: existing participant resources keep running and participants can still modify or delete them, but they cannot create new ones there."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing-share-subnet-working-with.html
  - id: unshare-delete
    text: "The owner cannot delete an unshared subnet or its VPC until the participants delete all their resources in it."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing-share-subnet-working-with.html
  - id: unshare-managed
    text: "After a subnet is unshared, AWS managed services with automated workflows, such as Elastic Load Balancing, may still need access to it to scale or replace nodes."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-sharing-share-subnet-working-with.html
cards:
  - id: resource-access-manager-005
    q: Does enabling trusted access only in AWS Organizations complete setup for organization sharing in AWS RAM?
    a: No. Enable sharing through AWS RAM so the required service-linked role is created.
    facts: [ram-org-enable]
    trap: true
  - id: resource-access-manager-007
    q: An account must retain an AWS RAM share after leaving its organization. What option can the owner use?
    a: When creating an eligible individual-account share, enable RetainSharingOnAccountLeaveOrganization and allow external principals. The recipient must accept an invitation. Organization-only resources are not eligible.
    facts: [ram-retain, ram-retain-limits]
  - id: resource-access-manager-008
    q: Does an existing AWS RAM resource share automatically switch to a new default managed permission version?
    a: No. Existing shares are not automatically updated.
    facts: [ram-version]
    trap: true
  - id: resource-access-manager-015
    q: "An application account that uses a shared VPC sees no NAT gateway in its console, yet its instances reach the internet. Is something broken?"
    a: "No. The VPC owner runs the NAT gateway, and participants cannot describe NAT gateways in a shared subnet.\nThey can describe the route tables, but not change them."
    trap: true
    facts: [participant-gateways, participant-view]
  - id: resource-access-manager-016
    q: "A network account stops sharing a subnet through AWS RAM while other accounts still run instances in it. What happens?"
    a: "The instances keep running, and their owners can still modify or delete them, but cannot create new resources there.\nThe network account cannot delete the subnet until those resources are gone."
    trap: true
    facts: [unshare-keeps, unshare-delete]
  - id: resource-access-manager-017
    q: "Subnets shared through AWS RAM appear without their Name tags in the participant accounts. Why?"
    a: "Tags on a shared VPC and its resources are not shared with participants.\nEach account sees the subnets, but not the tags that the owner set."
    facts: [participant-tags]
  - id: resource-access-manager-018
    q: "Many accounts create security groups in one VPC shared through AWS RAM. Whose quota do they use?"
    a: "The quota of the account that creates them. Network interfaces and security groups of a participant count against the participant account, not the owner."
    facts: [participant-quota]
---
AWS Resource Access Manager (AWS RAM) has specific setup and retention options for sharing within an organization. Managed permission versions also determine whether a new default affects an existing share. For shared subnets, the rules of Amazon VPC decide what each side can see, create and delete.

### How it works

1. Enable sharing with AWS Organizations through AWS RAM from the management account, with all Organizations features enabled. Enabling trusted access only in Organizations does not create the required service-linked role.
2. To preserve access for an individual account that leaves the organization, enable `RetainSharingOnAccountLeaveOrganization` when creating its share and allow external principals. AWS RAM sends the account an invitation.
3. A new share uses the default version of its managed permission. Existing shares do not automatically move to a new default version.

### Exam cues

- If the question says trusted access is enabled only in Organizations, think enable sharing through AWS RAM, because the required service-linked role is not created by that step alone.
- If the question says an account must retain access after leaving its organization, think an eligible new individual-account share with retention enabled, because the option preserves access after departure.
- If the question says a managed permission has a new default version, think existing shares retain their current version, because they do not update automatically.
- If the question says a participant must change a route or see the NAT gateway in a shared VPC, think the VPC owner, because participants can only describe route tables and network ACLs.
- If the question says end subnet sharing without an outage, think unshare and then wait for the participants to remove their resources, because running resources stay in place.

### Remember

- The retention option requires external principals to be allowed and sends an invitation.
- The option does not apply to organization or organizational unit shares, or to resources shareable only within an organization.
- New shares use the managed permission's default version.
- Shared VPC participants: own network interfaces and security groups, on their own quotas.
- Tags in a shared VPC are not visible to participants.

> **Trap:** Enabling trusted access only in Organizations does not complete AWS RAM organization sharing setup. Enable sharing through AWS RAM from the management account.
