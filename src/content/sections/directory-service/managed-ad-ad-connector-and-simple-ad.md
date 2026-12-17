---
title: Managed AD, AD Connector, and Simple AD
level: associate
order: 10
facts:
  - id: ds-directory
    text: Directories store information about users, groups and devices and help administrators manage access.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html
  - id: ds-managed
    text: AWS Managed Microsoft AD initially creates two domain controllers in different customer VPC subnets, each in a different Availability Zone.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_getting_started_prereqs.html#ms_ad_getting_started
  - id: ds-trust
    text: AWS Managed Microsoft AD can establish a trust with existing Active Directory so users can access resources using their existing credentials.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_microsoft_ad.html
  - id: ds-rds
    text: AWS Managed Microsoft AD supports RDS for SQL Server; AD Connector and Simple AD are not compatible with RDS for SQL Server.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html#directoryoptions
  - id: ds-proxy
    text: AD Connector redirects directory requests to an existing Active Directory without caching directory information in the cloud.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_ad_connector.html
  - id: ds-one-domain
    text: Each on-premises domain that users authenticate against requires its own AD Connector; transitive trusts are not supported.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_ad_connector.html
  - id: ds-mfa
    text: AWS Managed Microsoft AD and AD Connector can use an existing RADIUS-based MFA solution for supported AWS applications.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_mfa.html
  - id: ds-radius
    text: RADIUS is a protocol for authentication, authorization and accounting for network services.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_mfa.html
  - id: ds-simple
    text: Simple AD is a standalone managed directory powered by Samba 4 and supports a subset of Active Directory features.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_simple_ad.html
  - id: ds-simple-limit
    text: Simple AD does not support MFA, domain trusts, schema extensions, IAM Identity Center or RDS for SQL Server.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_simple_ad.html
  - id: ds-simple-availability
    text: As of November 2026, Simple AD is closed to new customers; existing customers can continue to create directories.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/simple-ad-availability-change.html
  - id: ds-identity-center
    text: IAM Identity Center supports an Active Directory identity source but does not support Simple AD.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source.html
  - id: ds-identity-sync
    text: IAM Identity Center synchronizes users, groups and memberships from Active Directory but not passwords; authentication occurs against the source directory.
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/manage-your-identity-source-ad.html#provision-users-from-ad
  - id: ds-hybrid
    text: AWS Managed Microsoft AD Hybrid Edition extends an existing self-managed Active Directory to AWS without synchronizing user identities.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_microsoft_ad.html#choosing_ms_ad
  - id: trusts
    text: "AWS Managed Microsoft AD supports one-way and two-way external and forest trusts with self-managed on-premises Active Directory and with other AWS Managed Microsoft AD directories."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_setup_trust.html#ms_ad_setup_trust
  - id: ds-role-access
    text: IAM roles can be assigned to Directory Service users and groups to grant access to AWS resources.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ms_ad_management_console_access.html
  - id: ds-role-trust
    text: An existing IAM role assigned to Directory Service users or groups must trust Directory Service.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/edit_trust.html
  - id: ds-wildcard
    text: Some Directory Service actions require a wildcard resource in an IAM policy when they do not support resource-level permissions.
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/IAM_Auth_Access_IdentityBased.html
  - id: managed-ad-administration
    text: "AWS Managed Microsoft AD supports schema extensions and Group Policy administration with familiar Active Directory tools on a domain-joined Windows computer."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html#microsoftad
  - id: connector-placement
    text: "AD Connector deploys instances in two Availability Zones and associates an elastic network interface with each instance."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/create_details_ad_connector.html
  - id: connector-service-account
    text: "AD Connector requires credentials for an account in the existing directory with delegated service privileges."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ad_connector_getting_started.html#prereq_connector
  - id: connector-domain-join
    text: "AD Connector supports joining an EC2 instance to an existing Active Directory domain at launch; after joining, the instance communicates with that directory directly."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ad_connector_join_instance.html
  - id: connector-network-path
    text: "AD Connector requires a VPN or Direct Connect connection to an on-premises directory and directory-server access from both of its VPC subnets."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/ad_connector_getting_started.html#prereq_connector
cards:
  - id: directory-service-010
    q: How can Directory Service users and groups obtain permissions to AWS resources through an existing IAM role?
    a: Assign the IAM role to the directory users or groups and configure the role to trust Directory Service.
    facts: [ds-role-access, ds-role-trust]
  - id: directory-service-011
    q: What resource should an IAM policy specify for a Directory Service action that does not support resource-level permissions?
    a: A wildcard resource, `*`.
    facts: [ds-wildcard]
  - id: directory-service-001
    q: An organization has on-premises Active Directory. How do AWS Managed Microsoft AD, AD Connector and Simple AD differ?
    a: Managed Microsoft AD runs Microsoft AD in AWS and can establish a trust. AD Connector forwards requests to existing AD. Simple AD is a standalone Samba-based directory with fewer features.
    facts: [ds-managed, ds-trust, ds-proxy, ds-simple]
  - id: directory-service-002
    q: Which AWS service provides managed Microsoft Active Directory or connects supported AWS applications to an existing directory?
    a: AWS Directory Service. Choose AWS Managed Microsoft AD for a managed directory or AD Connector to forward requests to an existing directory.
    facts: [ds-managed, ds-proxy]
  - id: directory-service-003
    q: "A company wants IAM Identity Center users to sign in with their existing Active Directory credentials. Where does authentication occur?"
    a: "Against the source Active Directory. IAM Identity Center synchronizes users, groups and memberships, but not passwords."
    facts: [ds-identity-sync]
  - id: directory-service-004
    q: In a hybrid authentication setup, what role does AWS Directory Service AD Connector play between an AWS application and an existing Active Directory?
    a: AD Connector forwards directory requests to the existing AD without caching directory information in the cloud.
    facts: [ds-proxy]
  - id: directory-service-005
    q: Can a new customer create Simple AD directories or use Simple AD as an IAM Identity Center identity source?
    a: No. Simple AD is closed to new customers and is not supported as an IAM Identity Center identity source.
    trap: true
    facts: [ds-simple-availability, ds-identity-center]
  - id: directory-service-006
    q: An organization needs users from two on-premises Active Directory domains to authenticate through AD Connector. How many connectors are required?
    a: One connector per domain, so two. AD Connector does not support transitive trusts.
    facts: [ds-one-domain]
  - id: directory-service-007
    q: When IAM Identity Center uses Active Directory as its identity source, are Active Directory passwords synchronized to the IAM Identity Center identity store?
    a: No. IAM Identity Center synchronizes users, groups and memberships, while authentication happens against the source directory.
    trap: true
    facts: [ds-identity-sync]
  - id: directory-service-008
    q: "Users in an on-premises Active Directory must reach AWS applications joined to AWS Managed Microsoft AD, and the AWS side must trust on-premises identities too. What links the directories?"
    a: "A **two-way forest (or external) trust** between AWS Managed Microsoft AD and the on-premises AD."
    facts: [trusts]
  - id: directory-service-012
    q: "A Windows workload on AWS Managed Microsoft AD needs Group Policy and directory schema changes. Can administrators use familiar Active Directory tools?"
    a: "Yes. Use Active Directory tools on a domain-joined Windows computer for Group Policy administration; the managed directory also supports schema extensions."
    facts: [managed-ad-administration]
  - id: directory-service-013
    q: "How does AWS Directory Service place AD Connector instances for availability, and how do they connect to the VPC?"
    a: "Across two Availability Zones, with an elastic network interface associated with each connector instance."
    facts: [connector-placement]
  - id: directory-service-014
    q: "An organization configures AD Connector for its existing Active Directory. Which directory credentials must it supply?"
    a: "Credentials for a service account in the existing directory with the required delegated privileges."
    facts: [connector-service-account]
  - id: directory-service-015
    q: "An AWS Managed Microsoft AD directory must add a second authentication factor for supported AWS applications. What existing authentication infrastructure can it use?"
    a: "A RADIUS-based MFA solution. AWS Managed Microsoft AD connects to the RADIUS server for the additional authentication check."
    facts: [ds-mfa, ds-radius]
  - id: directory-service-016
    q: "Where must the initial AWS Managed Microsoft AD domain controllers run within the customer VPC?"
    a: "In two different VPC subnets in different Availability Zones."
    facts: [ds-managed]
  - id: directory-service-017
    q: "Can AD Connector help an EC2 instance join an existing Active Directory domain when the instance launches?"
    a: "Yes. After domain join, the instance communicates directly with the existing directory and bypasses AD Connector."
    facts: [connector-domain-join]
  - id: directory-service-018
    q: "AD Connector cannot reach an on-premises Active Directory. What hybrid network path must exist for both connector subnets?"
    a: "VPN or Direct Connect connectivity to the existing network, with directory-server access allowed from both VPC subnets."
    facts: [connector-network-path]
diagrams:
  - id: directory-connector-authentication
    title: AD Connector authentication
    width: 800
    height: 160
    nodes:
      - { id: application, label: AWS application, x: 30, y: 40, w: 160, h: 72, tone: neutral }
      - { id: connector, label: AD Connector, icon: directory-service, x: 310, y: 40, w: 160, h: 72, tone: security }
      - { id: directory, label: Existing AD, x: 610, y: 40, w: 160, h: 72, tone: neutral }
    edges:
      - { from: application, to: connector, step: 1 }
      - { from: connector, to: directory, step: 2 }
    steps:
      - The AWS application sends a directory request to AD Connector.
      - AD Connector forwards the request to the existing directory.
---
AWS Directory Service offers ways to use directories, which store users, groups and devices, with AWS applications. Choose between a managed directory and a gateway to an existing one.

### How it works

1. AWS Managed Microsoft AD initially creates two domain controllers in different customer VPC subnets and Availability Zones. Administer Group Policy with familiar Active Directory tools on a domain-joined Windows computer; schema extensions are also supported.
2. A trust allows users in an existing Active Directory to access resources in the managed directory with their existing credentials. With Hybrid Edition, an existing self-managed directory is extended without identity synchronization.
3. AD Connector is a proxy, or intermediary, that forwards requests to existing AD without caching directory information in AWS. Its instances span two Availability Zones, each with a VPC network interface. Supply a service account with delegated privileges in the existing directory and allow both connector subnets to reach it through VPN or Direct Connect when it is on premises.
4. Simple AD is a separate Samba-based directory with basic Active Directory features. As of November 2026, it is closed to new customers, but existing customers may create more directories.

IAM Identity Center can use an Active Directory identity source to assign access to accounts and applications. It synchronizes users, groups and memberships to its identity store, but not passwords; sign-in authentication uses the source directory.

AD Connector can join an EC2 instance to the existing domain at launch. After joining, the instance talks directly to the directory. For supported AWS applications, both AD Connector and AWS Managed Microsoft AD can use a RADIUS-based MFA solution for an additional sign-in check.

| Option | Choose it for | Important limit |
| --- | --- | --- |
| AWS Managed Microsoft AD | Microsoft AD features, trusts and RDS for SQL Server | It creates a managed directory. |
| AD Connector | Existing AD credentials for compatible AWS applications | One connector per domain; no RDS for SQL Server. |
| Simple AD | Basic directory features for existing customers | No trusts, MFA, IAM Identity Center or RDS for SQL Server. |

### Exam cues

- If the question says AD Connector cannot authenticate against on-premises AD, think service-account privileges and connectivity from both connector subnets, because the connector depends on the existing directory.
- If the question says add MFA to supported AWS applications using AWS Managed Microsoft AD, think an existing RADIUS solution, because the managed directory can use it for the second factor.
- If the question says assign AWS permissions to directory users, think an IAM role that trusts Directory Service, because directory users and groups can be assigned that role.
- If a Directory Service action does not support resource-level permissions, use a wildcard resource in the policy.
- If the question says use on-premises credentials without copying directory data, think AD Connector, because it forwards requests to the existing directory.
- If the question says RDS for SQL Server needs Active Directory, think AWS Managed Microsoft AD, because the other two options do not support that integration.
- If the question says connect an existing directory to IAM Identity Center, think Managed Microsoft AD or AD Connector, not Simple AD.

### Remember

- AWS Managed Microsoft AD initially creates two domain controllers in different subnets and Availability Zones.
- AD Connector requires one connector per domain and a service account in that directory.
- AWS Managed Microsoft AD and AD Connector support RADIUS-based multi-factor authentication (MFA) for supported AWS applications.
- Simple AD does not support trusts or MFA.

> **Trap:** AD Connector is a proxy, not a new managed Microsoft Active Directory. Simple AD is not an IAM Identity Center identity source.
