---
title: "WorkSpaces directories, networking and operations"
level: associate
order: 20
facts:
  - id: running-always-on
    text: "The AlwaysOn running mode of WorkSpaces Personal charges a fixed monthly fee for unlimited use and suits people who use the desktop full time."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/running-mode.html
  - id: running-auto-stop
    text: "The AutoStop running mode bills WorkSpaces Personal by the hour and stops the desktop after a period of disconnection, one hour by default; where hibernation is supported, open applications and documents return to their saved state."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/running-mode.html
  - id: running-switch
    text: "You can switch a WorkSpace between AlwaysOn and AutoStop at any time; AutoStop also has fixed infrastructure costs, and removing them means deleting the WorkSpace."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/running-mode.html
  - id: directory-options
    text: "WorkSpaces Personal keeps its users in a directory: AD Connector to an existing on-premises Active Directory, AWS Managed Microsoft AD, or a directory based on IAM Identity Center for Microsoft Entra ID or another identity provider."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/manage-workspaces-directory.html
  - id: directory-trust
    text: "WorkSpaces Personal can also use an AWS Managed Microsoft AD directory that has a trust relationship with the on-premises domain."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/manage-workspaces-directory.html
  - id: directory-register
    text: "You register a directory with WorkSpaces before launching desktops in it, and choose two subnets of the VPC in different Availability Zones for the desktops."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/register-deregister-directory.html
  - id: az-subset
    text: "WorkSpaces is available only in some Availability Zones of each supported Region, so subnets must be created in supported zones."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/azs-workspaces.html
  - id: two-interfaces
    text: "Each WorkSpace has a management network interface, on a WorkSpaces management network, that streams the desktop to clients, and a primary interface that gives it access to the resources in your VPC and to the internet."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-port-requirements.html
  - id: internet-access
    text: "WorkSpaces in private subnets reach the internet through a NAT gateway in a public subnet; WorkSpaces in public subnets need a public or Elastic IP address."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-vpc.html
  - id: volume-encryption
    text: "The root and user volumes of a WorkSpace can be encrypted with the AWS managed key for WorkSpaces or a symmetric customer managed KMS key, only when the WorkSpace is launched."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/encrypt-workspaces.html
  - id: bundles
    text: "A WorkSpaces bundle combines an operating system with storage, compute and software; a custom bundle adds a custom image, so new desktops all get the same configuration."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-bundles.html
  - id: maintenance
    text: "During its maintenance window, a WorkSpace installs WorkSpaces updates and available operating system updates, reboots as necessary, and might be unavailable."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html
  - id: windows-updates
    text: "Windows WorkSpaces use Windows Update by default, which needs internet access; a company can configure its own update mechanism, such as Windows Server Update Services."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html
  - id: cross-region
    text: "Cross-Region redirection uses a domain name as the registration code and DNS failover routing to send users to WorkSpaces in another Region; it does not create those WorkSpaces or replicate data."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html
  - id: multi-region
    text: "Multi-Region Resilience creates standby WorkSpaces in a secondary Region; optional one-way data replication copies volume snapshots taken every 12 hours."
    source: https://docs.aws.amazon.com/workspaces/latest/adminguide/multi-region-resilience.html
cards:
  - id: workspaces-005
    q: "Contractors use Amazon WorkSpaces desktops a few hours a week, and their open applications should still be there next time. Which running mode costs less?"
    a: "**AutoStop**. It bills by the hour and stops the desktop after it is disconnected, one hour later by default.\nAlwaysOn charges a fixed monthly fee and suits full-time users."
    facts: [running-auto-stop, running-always-on]
  - id: workspaces-006
    q: "All AutoStop WorkSpaces of a finished project are stopped. Does Amazon WorkSpaces still charge for them?"
    a: "Yes. The hourly charge stops, but fixed infrastructure costs remain.\nDelete the WorkSpaces to end them."
    trap: true
    facts: [running-switch, running-auto-stop]
  - id: workspaces-007
    q: "Employees must sign in to Amazon WorkSpaces with their on-premises Active Directory credentials, and no directory may be created in AWS. Which option fits?"
    a: "**AD Connector**. It uses the existing on-premises Active Directory.\nAWS Managed Microsoft AD with a trust also lets on-premises users sign in, but it creates a directory in AWS."
    facts: [directory-options, directory-trust]
  - id: workspaces-008
    q: "Which subnets does Amazon WorkSpaces need when you register a directory?"
    a: "Two subnets of the VPC in different Availability Zones.\nCheck the zones first, because WorkSpaces supports only some zones in each Region."
    facts: [directory-register, az-subset]
  - id: workspaces-009
    q: "Amazon WorkSpaces desktops in private subnets can be reached by their users, but they cannot open internet sites. What is missing?"
    a: "A route to the internet from the VPC, such as a **NAT gateway** in a public subnet.\nUsers connect through the WorkSpaces management network; internet and VPC traffic uses the interface in your VPC."
    trap: true
    facts: [two-interfaces, internet-access]
  - id: workspaces-010
    q: "An audit finds running Amazon WorkSpaces with unencrypted volumes. Can an administrator turn encryption on for them?"
    a: "No. Root and user volumes can be encrypted only at launch.\nLaunch new WorkSpaces with a symmetric KMS key."
    trap: true
    facts: [volume-encryption]
  - id: workspaces-011
    q: "Every new Amazon WorkSpaces desktop must start with the same approved applications and hardware size. What should the team build?"
    a: "A custom image and a **custom bundle**.\nThe image holds the operating system, software and settings; the bundle adds the compute and storage configuration."
    facts: [bundles]
  - id: workspaces-012
    q: "Windows desktops in Amazon WorkSpaces run in a VPC with no internet access and miss their operating system updates. Which design fixes this without opening the internet?"
    a: "Point them to an internal update server, such as Windows Server Update Services.\nBy default Windows WorkSpaces use Windows Update, which needs internet access."
    facts: [windows-updates, maintenance]
  - id: workspaces-013
    q: "Amazon WorkSpaces users must keep working, with a recent copy of their volumes, when a whole Region fails. Is cross-Region redirection alone enough?"
    a: "No. Redirection only sends users to desktops you already have in another Region.\nAdd **Multi-Region Resilience** standby WorkSpaces with data replication. Snapshots are taken every 12 hours, so the newest changes can be lost."
    trap: true
    facts: [cross-region, multi-region]
---

Amazon WorkSpaces Personal places each desktop between two networks: AWS manages the connection of the user, and your VPC gives the desktop its access to everything else. A directory decides who can sign in, and the running mode decides how you pay.

### How it works

1. Choose the directory. AD Connector uses an on-premises Active Directory, AWS Managed Microsoft AD hosts one in AWS and can trust the on-premises domain, and IAM Identity Center covers other identity providers.
2. Register the directory with WorkSpaces and select two subnets in different Availability Zones that WorkSpaces supports.
3. Pick a bundle, which sets the operating system, software and hardware. Use a custom bundle for a standard desktop.
4. Select volume encryption at launch. It cannot be added later.
5. Choose AlwaysOn or AutoStop for each desktop. You can switch later.
6. Give the VPC the routes the desktops need: a NAT gateway for the internet, or a VPN or AWS Direct Connect connection for on-premises resources.

| Need | Choice |
|---|---|
| Full-time user | AlwaysOn, monthly fee |
| Part-time user | AutoStop, hourly |
| Send users to desktops in another Region | Cross-Region redirection |
| Standby desktops with replicated data | Multi-Region Resilience |

### Exam cues

- If the question says occasional desktop use at the lowest cost, think AutoStop, because billing is by the hour.
- If the question says reuse the on-premises Active Directory without a new directory in AWS, think AD Connector. If it wants a directory in AWS that accepts on-premises users, think AWS Managed Microsoft AD with a trust.
- If the question says desktops cannot reach the internet, think the routes of your VPC, because the desktop uses its interface in your VPC.
- If the question says encrypt existing desktops, think new WorkSpaces, because encryption is a launch setting.
- If the question says survive a Region failure with user data, think Multi-Region Resilience with data replication, because redirection alone copies nothing.

### Remember

- AutoStop stops one hour after disconnection by default.
- Two subnets in different Availability Zones, in zones that support WorkSpaces.
- KMS keys for WorkSpaces must be symmetric.
- Standby data replication: one way, snapshots every 12 hours.
- Maintenance windows install updates and can reboot the desktop.

> **Trap:** Stopping an AutoStop desktop ends the hourly charge, not the fixed infrastructure cost. Delete it to stop paying.
