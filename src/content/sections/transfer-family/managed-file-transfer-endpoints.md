---
title: Managed file transfer endpoints
level: associate
order: 10
facts:
  - id: no-servers
    text: With Transfer Family you get a protocol-enabled server endpoint without running any server infrastructure, and end users keep their existing clients and configurations.
    source: https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html#what-is-aws-transfer-family
  - id: use-cases
    text: Common Transfer Family uses are uploads from vendors and partners into an S3 data lake, data distribution to customers, and AS2 business-to-business exchanges with compliance requirements.
    source: https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html#what-is-aws-transfer-family
  - id: multi-az
    text: Transfer Family supports up to 3 Availability Zones and runs on an auto scaling, redundant fleet.
    source: https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html#how-aws-transfer-works
  - id: workflows
    text: Transfer Family managed workflows automate processing steps such as copying, tagging, scanning and filtering on files after they are uploaded.
    source: https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html#how-aws-transfer-works
  - id: vpc-endpoint
    text: A Transfer Family server endpoint can live in a VPC, reachable only from inside it, or be internet-facing by attaching Elastic IP addresses, with security groups limiting which source addresses can connect.
    source: https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#create-server-in-vpc
  - id: user-role
    text: Each service-managed Transfer Family user gets a user role that Transfer Family assumes for that user, and a session policy can limit the user to their own home folder.
    source: https://docs.aws.amazon.com/transfer/latest/userguide/requirements-roles.html#requirements-roles
  - id: identity-providers
    text: "Transfer Family servers authenticate users as service-managed users, through AWS Directory Service for Microsoft Active Directory, or through a custom identity provider reached with Lambda or an API Gateway method."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/create-server-sftp.html#create-server-sftp
  - id: what
    text: AWS Transfer Family is a fully managed service for transferring files into and out of Amazon S3 or Amazon EFS over SFTP, FTPS, FTP, AS2 and web browser-based transfers.
    source: https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html#what-is-aws-transfer-family
  - id: ftps-vpc-only
    text: "A publicly accessible Transfer Family endpoint does not support FTPS or FTP; servers with those protocols need a VPC hosted endpoint."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/infrastructure-security.html
  - id: ftp-internal
    text: "FTP on Transfer Family works only with the internal access option of a VPC hosted endpoint; traffic over the public network must use SFTP or FTPS."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/create-server-ftp.html
  - id: public-limits
    text: "A Transfer Family endpoint of the public type cannot have fixed IP addresses; use an internet-facing VPC hosted endpoint with Elastic IP addresses."
    source: https://aws.amazon.com/aws-transfer-family/faqs/
  - id: public-no-sg
    text: "A public Transfer Family endpoint cannot restrict traffic with security groups; the endpoint must be hosted in a VPC for that."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/create-server-sftp.html
  - id: service-managed-sftp
    text: "Service-managed users work only on Transfer Family servers enabled for SFTP only; FTPS and FTP servers use Directory Service or a custom identity provider."
    source: https://aws.amazon.com/aws-transfer-family/faqs/
  - id: pricing-protocol
    text: "A Transfer Family server is billed for each hour each protocol is enabled, plus the data uploaded and downloaded."
    source: https://aws.amazon.com/aws-transfer-family/pricing/
  - id: stopped-billing
    text: "A stopped Transfer Family server keeps accruing service charges until it is deleted."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/edit-server-config.html
  - id: pgp-step
    text: "Transfer Family managed workflows have a predefined decrypt step for PGP encrypted files uploaded over SFTP, FTPS or FTP. Users encrypt the files with the PGP key that matches your private key."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/nominal-steps-workflow.html
  - id: pgp-keys
    text: "The PGP private key and its passphrase for a Transfer Family decrypt step are stored in AWS Secrets Manager."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/manage-pgp-keys.html
  - id: workflow-exceptions
    text: "If a step of a Transfer Family workflow fails, the exception-handling steps defined for that workflow run, for example to notify an administrator."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/transfer-workflows.html
  - id: security-policy
    text: "The security policy of a Transfer Family server limits its cryptographic algorithms; FTPS servers use only the TLS cipher list of the policy and SFTP servers only the SSH lists."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html
  - id: avoid-nlb
    text: "AWS recommends against a Network Load Balancer in front of a Transfer Family server: it adds cost, and an FTPS server then sees only the load balancer address and is limited to 300 simultaneous connections instead of 10,000."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/infrastructure-security.html
cards:
  - id: transfer-family-001
    q: Must vendors replace their existing SFTP clients when a company moves its file transfer endpoint to AWS Transfer Family?
    a: "No. Vendors can keep their existing clients and configurations with a Transfer Family protocol-enabled endpoint."
    facts: [no-servers]
  - id: transfer-family-002
    q: An AWS Transfer Family SFTP endpoint must be reachable from the internet only from a list of partner IP addresses. How?
    a: "Host the endpoint in a VPC, make it internet-facing with Elastic IP addresses, and allow only the partner addresses in its security group."
    facts: [vpc-endpoint]
  - id: transfer-family-003
    q: After each upload to an AWS Transfer Family server, files must be scanned, tagged and copied to another location automatically. Which feature fits?
    a: "Transfer Family managed workflows, which run processing steps after upload."
    facts: [workflows]
  - id: transfer-family-007
    q: Each vendor using an AWS Transfer Family SFTP server must see only its own prefix in a shared S3 bucket. What limits that?
    a: "The user's IAM user role plus a session policy scoped to the user's home folder."
    facts: [user-role]
  - id: transfer-family-006
    q: Is an AWS Transfer Family server a single point of failure in one Availability Zone?
    a: "No. It supports up to 3 Availability Zones on an auto scaling, redundant fleet."
    trap: true
    facts: [multi-az]
  - id: transfer-family-008
    q: "An SFTP endpoint on Transfer Family must authenticate partners against an existing Okta or LDAP directory. How?"
    a: "Use a custom identity provider: a Lambda function, or an API Gateway method backed by Lambda, that checks the credentials."
    facts: [identity-providers]
  - id: transfer-family-005
    q: "Which file transfer protocols and access method does AWS Transfer Family support?"
    a: "SFTP, FTPS, FTP, AS2 and web browser-based transfers."
    facts: [what]
  - id: transfer-family-010
    q: "Partners on the internet must send files to AWS Transfer Family over FTPS. Can the server use the publicly accessible endpoint type?"
    a: "No. The public endpoint type supports SFTP, not FTPS or FTP.\nHost the endpoint in a VPC and make it internet-facing with Elastic IP addresses."
    trap: true
    facts: [ftps-vpc-only, vpc-endpoint]
  - id: transfer-family-011
    q: "A legacy client supports only plain FTP and must send files to AWS Transfer Family. Where can that server be reached from?"
    a: "Only privately, through the **internal** access option of a VPC hosted endpoint.\nTransfers over the public network need SFTP or FTPS."
    facts: [ftp-internal]
  - id: transfer-family-012
    q: "An AWS Transfer Family server must offer both SFTP and FTPS. Can it store its users as service-managed users?"
    a: "No. Service-managed users work only when the server is enabled for SFTP only.\nUse Directory Service or a custom identity provider."
    trap: true
    facts: [service-managed-sftp]
  - id: transfer-family-013
    q: "Partners upload PGP encrypted files to AWS Transfer Family, and the files must be decrypted on arrival without custom code. What is needed?"
    a: "A managed workflow with the predefined **decrypt** step.\nStore the PGP private key and passphrase in AWS Secrets Manager."
    facts: [pgp-step, pgp-keys]
  - id: transfer-family-014
    q: "An AWS Transfer Family server is stopped between monthly file exchanges to save money. Does that stop its hourly charges?"
    a: "No. A stopped server still accrues charges; only deleting it ends them.\nEach enabled protocol is billed per hour, so also turn off protocols nobody uses."
    trap: true
    facts: [stopped-billing, pricing-protocol]
  - id: transfer-family-015
    q: "An audit requires stronger ciphers on an AWS Transfer Family FTPS server. What is the smallest change?"
    a: "Choose a newer security policy for the server. It sets the allowed algorithms, so no proxy or load balancer is needed."
    facts: [security-policy]
  - id: transfer-family-016
    q: "Should a Network Load Balancer be placed in front of an AWS Transfer Family FTPS server to get fixed IP addresses?"
    a: "No. Use a VPC endpoint with Elastic IP addresses. Behind a load balancer the server loses the client address and drops to 300 simultaneous connections."
    trap: true
    facts: [avoid-nlb]
revised:
  - date: 2026-11-23
    note: The vendor transfer card now tests existing client compatibility.
    cards: [transfer-family-001]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [transfer-family-005]
---
AWS Transfer Family endpoints build on managed file transfers with endpoint networking, user access controls and workflows.

### How it works

1. Choose the endpoint: public, VPC-only, or VPC internet-facing with Elastic IP addresses and security groups.

| Endpoint | Protocols for clients | Fixed IP addresses | Security groups |
|---|---|---|---|
| Public | SFTP | No | No |
| VPC, internet-facing | SFTP, FTPS | Elastic IP addresses | Yes |
| VPC, internal | SFTP, FTPS, FTP | Private only | Yes |

2. Give each user an IAM user role, and a session policy that limits them to their home folder.
3. Optionally attach a managed workflow that processes each uploaded file.
4. For PGP encrypted uploads, add the predefined decrypt step and keep the private key and passphrase in Secrets Manager. Add exception-handling steps to react when a step fails.

### Exam cues

- If the question says allow only known partner IP addresses, think a VPC endpoint with Elastic IP addresses and a security group.
- If the question says process each file right after upload with no servers, think a managed workflow (or S3 event notifications).
- If the question says FTPS from the internet, think an internet-facing VPC endpoint, because the public endpoint type does not support FTPS.
- If the question says plain FTP, think an internal VPC endpoint, because FTP cannot be exposed to the public network.
- If the question says decrypt PGP files on arrival, think the workflow decrypt step with keys in Secrets Manager.
- If the question says disallow weak ciphers on a file transfer server, think the server security policy, because it defines the accepted algorithms.

### Remember

- Up to 3 Availability Zones.
- A user role per user; a session policy can lock a user to their home folder.
- Service-managed users: SFTP-only servers. FTPS and FTP need Directory Service or a custom identity provider.
- Billing: hours per enabled protocol, plus data uploaded and downloaded. Stopping a server does not stop the charges.

> **Trap:** To limit a user to a home folder, use a session policy with the user's role.
