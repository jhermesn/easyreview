---
title: "Directory sizing, resilience and trusts"
level: professional
order: 30
facts:
  - id: more-dcs
    text: "You can add domain controllers to AWS Managed Microsoft AD after creation. AWS places them in different Availability Zones and handles their snapshots and monitoring, and they add redundancy and spread the authentication load."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_deploy_additional_dcs.html
  - id: dcs-regional
    text: "Additional domain controllers are a Regional feature of AWS Managed Microsoft AD, so with multi-Region replication you add them separately in each Region."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_deploy_additional_dcs.html
  - id: editions
    text: "AWS Managed Microsoft AD Standard Edition targets small and midsize businesses with up to about 30,000 directory objects. Enterprise Edition targets up to about 500,000 objects."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html#choosing_an_option
  - id: connector-sizes
    text: "AD Connector comes in small and large sizes for a lower or higher number of operations per second. It has no enforced user or connection limit, and you can spread the load over several connectors."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_ad_connector.html
  - id: connector-link
    text: "With AD Connector in front of an on-premises directory, users cannot sign in to WorkSpaces while the link to the data center is down, because authentication happens on premises."
    source: https://docs.aws.amazon.com/whitepapers/latest/best-practices-deploying-amazon-workspaces/scenario-1-using-ad-connector-to-proxy-authentication-to-on-premises-active-directory-service.html
  - id: managed-independent
    text: "A deployment that keeps its users in AWS Managed Microsoft AD does not rely on a link to the on-premises network for authentication."
    source: https://docs.aws.amazon.com/whitepapers/latest/best-practices-deploying-amazon-workspaces/ad-ds-deployment-scenarios.html
  - id: seamless-join
    text: "Seamless domain join adds a Windows or Linux EC2 instance to AWS Managed Microsoft AD at launch, so nobody has to join it by hand."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_join_instance.html
  - id: join-role
    text: "For seamless domain join, the instance profile of a Windows instance needs the managed policies AmazonSSMManagedInstanceCore and AmazonSSMDirectoryServiceAccess."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/launching_instance.html
  - id: sharing
    text: "One AWS Managed Microsoft AD directory can be shared with other AWS accounts, inside or outside the organization, so that EC2 instances there can join the same domain."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_directory_sharing.html
  - id: trust-prereqs
    text: "A trust with a self-managed domain needs a network connection with the Active Directory ports open, matching rules in the directory's security group, user accounts with Kerberos pre-authentication enabled, and DNS conditional forwarders."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_setup_trust.html#trust_prereq
  - id: trust-both-sides
    text: "A trust is created in both domains with the same trust password. In AWS you give the trust type, the domain name of the other side, the direction and the addresses of its DNS servers."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_setup_trust.html#trust_steps
  - id: trust-direction
    text: "Amazon EC2, Amazon RDS and Amazon FSx work with a one-way or a two-way trust. AWS applications such as IAM Identity Center, WorkSpaces and AWS Quick, and the AWS Management Console, need a two-way trust."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_setup_trust.html
  - id: admin-scope
    text: "AWS keeps the Domain Administrator and Enterprise Administrator accounts of AWS Managed Microsoft AD. You get an Admin account with rights over your own organizational unit and a short list of domain-wide tasks."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_getting_started_admin_account.html
  - id: delegated-groups
    text: "AWS creates groups such as AWS Delegated Administrators, whose members can manage the directory."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_getting_started_what_gets_created.html
cards:
  - id: directory-service-021
    q: "Sign-ins to an AWS Managed Microsoft AD directory slow down at peak hours. How can the directory take more load without a new directory?"
    a: "Add **domain controllers**. AWS spreads them over Availability Zones and handles their monitoring and snapshots."
    facts: [more-dcs]
  - id: directory-service-022
    q: "Which AWS Managed Microsoft AD edition fits a directory of about 200,000 objects?"
    a: "**Enterprise Edition**, which targets up to about 500,000 objects. Standard Edition targets up to about 30,000."
    facts: [editions]
  - id: directory-service-023
    q: "Workloads in AWS must keep authenticating users when the VPN to the data center fails. AD Connector or AWS Managed Microsoft AD?"
    a: "**AWS Managed Microsoft AD**, with the users kept in that directory.\nAD Connector sends each sign-in to the on-premises directory, so it fails with the link."
    facts: [managed-independent, connector-link]
  - id: directory-service-024
    q: "An AD Connector handles too many operations per second for its size. What are the options, and is there a user limit?"
    a: "Use the **large** size or spread applications over several connectors. AD Connector enforces no user or connection limit."
    facts: [connector-sizes]
  - id: directory-service-025
    q: "New EC2 instances must join an AWS Managed Microsoft AD domain at launch, also in other AWS accounts. What makes this work?"
    a: "**Seamless domain join**, with an instance profile that allows it. Share the directory with the other accounts so that their instances join the same domain."
    facts: [seamless-join, join-role, sharing]
  - id: directory-service-026
    q: "A trust between AWS Managed Microsoft AD and an on-premises domain cannot be established, although the VPN is up. What should the team check?"
    a: "- Active Directory ports in the firewall and in the directory's security group\n- DNS conditional forwarders\n- Kerberos pre-authentication on the accounts\n- the same trust password on both sides"
    facts: [trust-prereqs, trust-both-sides]
  - id: directory-service-027
    q: "AWS Managed Microsoft AD has a one-way trust with an on-premises domain. RDS for SQL Server works, but on-premises users do not appear in Amazon WorkSpaces. Why?"
    a: "WorkSpaces needs a **two-way trust**, so that AWS can query the users of the other domain.\nEC2, RDS and FSx work with a one-way trust too."
    trap: true
    facts: [trust-direction]
  - id: directory-service-028
    q: "An administrator asks for Domain Admin rights in AWS Managed Microsoft AD. Can AWS grant them?"
    a: "No. AWS keeps the Domain and Enterprise Administrator accounts. Use the **Admin** account for your organizational unit, or add users to the AWS Delegated groups."
    trap: true
    facts: [admin-scope, delegated-groups]
---

Once a directory type is chosen, three questions remain: how large it must be, what happens when the hybrid link fails, and how it trusts the directory you already run. Mental model: AWS Managed Microsoft AD is a directory of its own, and a trust is a bridge. AD Connector is only a bridge.

### How it works

1. Pick the edition by the number of directory objects. Add domain controllers later for more load or redundancy.
2. Join EC2 instances at launch with seamless domain join. Share the directory for instances in other accounts.
3. For a trust, connect the networks, open the Active Directory ports, set DNS conditional forwarders on both sides and keep Kerberos pre-authentication on.
4. Create the trust in both domains with the same password. Choose external or forest, and one-way or two-way.
5. Manage the directory with the Admin account and the delegated groups. AWS keeps the top administrator accounts.

| Need | Choice |
|---|---|
| Sign-in must work without the hybrid link | Users in AWS Managed Microsoft AD |
| No directory in AWS, and the link is reliable | AD Connector |
| On-premises users reach EC2, RDS or FSx in the managed domain | One-way or two-way trust |
| On-premises users reach WorkSpaces, Quick or IAM Identity Center | Two-way trust |

### Exam cues

- If the question says authentication must survive a lost link, think AWS Managed Microsoft AD, because AD Connector depends on the on-premises directory.
- If the question says a trust and an AWS application such as WorkSpaces, think two-way, because AWS must query the other domain.
- If the question says more sign-in throughput in a managed directory, think additional domain controllers, because they share the load.

### Remember

- Standard Edition: about 30,000 objects. Enterprise Edition: about 500,000.
- AD Connector: small or large, with no enforced user limit.
- The trust password must match on both sides.

> **Trap:** A one-way trust that serves EC2 and RDS is not enough for WorkSpaces, Quick or IAM Identity Center. Those need a two-way trust.
