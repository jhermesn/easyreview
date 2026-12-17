---
title: Hibernation, user data and Instance Connect
level: associate
order: 60
facts:
  - id: hibernate
    text: Hibernating an EC2 instance saves RAM to the encrypted EBS root volume; on start, RAM is reloaded, processes resume, data volumes reattach and the instance keeps its ID.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html#Hibernate
  - id: prewarm
    text: Hibernation can pre-warm instances that take a long time to bootstrap or build a memory footprint, so they resume ready to work.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html#Hibernate
  - id: hibernate-cost
    text: A hibernated instance isn't charged for instance usage while stopped; you pay for its EBS volumes, including the stored RAM contents.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html#Hibernate
  - id: hibernate-prereqs
    text: "EC2 hibernation needs an encrypted EBS root volume with room for RAM; Linux instances require less than 150 GiB of RAM and Windows instances at most 16 GiB."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html
  - id: hibernate-launch
    text: Hibernation can't be enabled or disabled after an instance is launched.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/enabling-hibernation.html
  - id: user-data-size
    text: EC2 user data is limited to 16 KB before base64 encoding, and for an EBS-backed instance you can stop it to change the user data.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html
  - id: eic
    text: EC2 Instance Connect authorizes SSH with IAM policies; the API pushes a temporary SSH public key to the instance metadata, where it stays for 60 seconds.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-linux-inst-eic.html#connect-linux-inst-eic
  - id: key-pairs
    text: "An EC2 key pair is a public key that EC2 stores on the instance and a private key you keep; it proves identity for SSH on Linux and decrypts the administrator password on Windows."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html#ec2-key-pairs
  - id: imds
    text: "Instance software can read user data and instance metadata through the Instance Metadata Service. Its address is 169.254.169.254 (or fd00:ec2::254 over IPv6), and requests are free."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html#configuring-instance-metadata-service
  - id: imdsv2
    text: "IMDSv2 requires session tokens, and instance metadata options can require IMDSv2 only or disable the metadata service entirely."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html#configuring-instance-metadata-options
  - id: metadata-not-secret
    text: "Instance metadata and user data are not protected by authentication or encryption inside the instance, so they should not hold passwords or other secrets."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html#ec2-instance-metadata
  - id: eic-prefix-list
    text: "Browser-based EC2 Instance Connect to a public address needs the security group to allow port 22 from the Region EC2 Instance Connect prefix list (com.amazonaws.<region>.ec2-instance-connect)."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-tutorial.html
  - id: eice
    text: "EC2 Instance Connect Endpoint lets users connect from the internet to instances that have no public IP address, without a bastion host and without an internet gateway in the VPC."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-with-ec2-instance-connect-endpoint.html
  - id: address-metadata
    text: EC2 instance metadata includes local IPv4 and, when assigned, public IPv4 addresses.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html
  - id: metadata-identity-key
    text: EC2 instance metadata includes the instance ID and, when supplied at launch, its public key.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html
  - id: imds-role-credentials
    text: The AWS SDKs and AWS CLI on an EC2 instance fetch the instance role's temporary credentials from the instance metadata service without any setup.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-security-credentials.html#instance-metadata-security-credentials
  - id: key-deletion-access
    text: "Deleting an Amazon EC2 key pair removes the public key registered with EC2, but leaves the public key on instances already launched with it; existing SSH access is not revoked."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/delete-key-pair.html
  - id: eice-security-groups
    text: "An EC2 Instance Connect Endpoint security group must permit outbound connections to the target instances; the instance security groups must permit inbound management traffic from the source used by the endpoint."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-with-ec2-instance-connect-endpoint.html#ec2-instance-connect-endpoint-prerequisites
  - id: import-public-key
    text: "Amazon EC2 can register the public key from a key pair generated with an external tool; the private key stays with its owner."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html#how-to-generate-your-own-key-and-import-it-to-aws
  - id: imdsv2-policy-enforcement
    text: "IAM policies and AWS Organizations service control policies can require IMDSv2 for EC2 launches and prevent re-enabling IMDSv1, using instance metadata condition keys including ec2:MetadataHttpTokens."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-transition-to-version-2.html#tools-for-transitioning-to-imdsv2
  - id: ebs-termination-setting
    text: "EC2 deletes an EBS volume at instance termination only when its DeleteOnTermination setting is true; the block-device mapping defaults this to true for the root volume and false for additional volumes."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/block-device-mapping-concepts.html#parts-of-a-block-device-mapping
  - id: metadata-categories
    text: "EC2 instance metadata includes the instance ID and security groups."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html#instancedata-data-categories
  - id: imdsv2-session
    text: "IMDSv2 first creates a session token with a PUT request, then sends that token with metadata GET requests."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html#instance-metadata-ex-2
  - id: metadata-paths
    text: "The IPv4 instance metadata root is http://169.254.169.254/latest/meta-data/; user data is accessed separately at http://169.254.169.254/latest/user-data."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instancedata-data-retrieval.html
  - id: key-region
    text: "An EC2 key pair is available in its Region; an externally generated public key can be imported into another Region."
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateKeyPair.html
  - id: user-data-root
    text: On Linux, EC2 user data scripts run as root on the first boot by default; the instance can be configured to run them again on later restarts.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html#user-data-shell-scripts
cards:
  - id: ec2-233
    q: "How does an application on an EC2 instance make IMDSv2 metadata requests?"
    a: "First obtain a session token with PUT, then include it in metadata GET requests."
    facts: [imdsv2-session]
  - id: ec2-234
    q: "How can an EC2 user reuse an externally generated key pair in another Region?"
    a: "Import its public key in that Region and keep the private key."
    facts: [key-region, import-public-key]
  - id: ec2-235
    q: "Which paths distinguish EC2 instance metadata from user data over IPv4?"
    a: "Use /latest/meta-data/ for metadata and /latest/user-data for user data at 169.254.169.254."
    facts: [metadata-paths]
  - id: ec2-067
    q: A Java application on EC2 takes 20 minutes to load caches after boot. The instances are stopped at night and must resume ready to serve in the morning. Which EC2 feature fits?
    a: "**EC2 hibernation**: RAM is saved to the EBS root volume and restored on start."
    facts: [hibernate, prewarm]
  - id: ec2-068
    q: What does an EC2 instance need to be hibernated?
    a: "Hibernation enabled at launch, an encrypted EBS root volume big enough for the RAM, and (on Linux) less than 150 GiB of RAM."
    facts: [hibernate-prereqs, hibernate-launch]
  - id: ec2-069
    q: Do you pay EC2 instance charges while an instance is hibernated?
    a: "No instance usage charges while it's stopped; you still pay for its EBS volumes, including the saved RAM."
    facts: [hibernate-cost]
  - id: ec2-071
    q: Admins must SSH into Linux EC2 instances without distributing long-lived key pairs, with access controlled by IAM. Which feature fits?
    a: "EC2 Instance Connect, which pushes a one-time public key valid for 60 seconds."
    facts: [eic]
  - id: ec2-072
    q: "An EC2 instance takes a long time to build its in-memory state and is stopped on a schedule. Which feature helps it resume ready to work?"
    a: "Use hibernation. It saves memory to the encrypted EBS root volume and reloads it on start."
    facts: [prewarm, hibernate]
  - id: ec2-100
    q: "A team expects to hibernate an EC2 instance later. When must it enable hibernation?"
    a: "At launch. Hibernation cannot be enabled after the instance is launched."
    facts: [hibernate-launch]
  - id: ec2-101
    q: "An EC2 workload must retain running process state across a stop. Should it stop normally or hibernate?"
    a: "Hibernate the instance. Its RAM is saved to the encrypted EBS root volume and processes resume on start."
    facts: [hibernate]
  - id: ec2-102
    q: "From which IP address does software on an instance read its metadata?"
    a: "169.254.169.254, the link-local IMDS address (fd00:ec2::254 for IPv6)."
    facts: [imds]
  - id: ec2-107
    q: "A team plans to hibernate EC2 instances with large memory. What storage requirement must it account for?"
    a: "The encrypted EBS root volume must have enough space for RAM."
    facts: [hibernate-prereqs]
  - id: ec2-121
    q: "An EC2 application must reject tokenless instance metadata requests, while another instance must expose no metadata endpoint. Which settings fit?"
    a: "Require IMDSv2 on the first instance and disable IMDS on the second through instance metadata options."
    facts: [imdsv2]
  - id: ec2-135
    q: Where can software on an EC2 instance find its local IPv4 address and assigned public IPv4 address?
    a: In instance metadata, under local-ipv4 and public-ipv4.
    facts: [address-metadata]
  - id: ec2-151
    q: After the instance metadata service is turned off on an EC2 instance, AWS CLI calls that relied on the instance's IAM role fail. Why?
    a: The CLI and SDKs read the role's temporary credentials from instance metadata. With the metadata service off, they find no role credentials.
    facts: [imds-role-credentials, imdsv2]
  - id: ec2-152
    q: "An Amazon EC2 SSH private key is exposed. Does deleting its key pair from EC2 stop that key from authenticating to instances already launched with it?"
    a: "No. Deleting the registered EC2 key pair leaves the public key on existing instances, so it does not revoke their SSH access."
    trap: true
    facts: [key-deletion-access]
  - id: ec2-153
    q: "An EC2 Instance Connect Endpoint tunnel cannot reach a target instance's management port. Which security group directions must allow the connection?"
    a: "Outbound from the endpoint and inbound to the instance. The instance's inbound rule must allow the source address used by the endpoint."
    facts: [eice-security-groups]
  - id: ec2-156
    q: "A team generates an SSH key pair with its own tooling for Amazon EC2. Which part should it import into EC2?"
    a: "The public key. Keep the private key with its owner for authentication."
    facts: [import-public-key]
  - id: ec2-159
    q: "A team must prevent Amazon EC2 launches that allow IMDSv1. Which policy control can enforce the metadata requirement?"
    a: "An IAM policy or service control policy using EC2 metadata condition keys, including ec2:MetadataHttpTokens, to require IMDSv2."
    facts: [imdsv2-policy-enforcement]
  - id: ec2-198
    q: "An Amazon EC2 instance will be terminated, and its EBS data must be retained. Which per-volume setting should the operator inspect?"
    a: "DeleteOnTermination. A true value deletes that volume when the instance terminates."
    facts: [ebs-termination-setting]
  - id: ec2-070
    q: A user data script on an EC2 instance uses sudo, and an admin expects it to run on every reboot. What is wrong with both assumptions?
    a: "On Linux, user data runs as root and only on first boot by default. Configure repeated execution if it must run on later restarts."
    trap: true
    facts: [user-data-root]
revised:
  - date: 2026-12-14
    note: "Added Windows hibernation limits, instance-family eligibility, SSH troubleshooting and metadata request guidance."
    cards: [ec2-068]
---
Three EC2 features help manage instance state and access: hibernation keeps memory across a stop, user data can be changed on a stopped EBS-backed instance, and Instance Connect uses temporary SSH keys.

### How it works

1. Hibernation: enable it at launch; on hibernate, the OS writes RAM to the encrypted EBS root volume and the instance stops.
2. On start, the root volume is restored, RAM reloads and processes continue where they were.
3. User data: keep it within 16 KB before base64 encoding. Stop an EBS-backed instance to change its user data.
4. Instance Connect: an IAM-authorized API call pushes a temporary public key; you SSH in within 60 seconds.
5. Set metadata options to require IMDSv2 tokens or disable the metadata service entirely.
6. Use IAM policies or service control policies to enforce IMDSv2 for launches and prevent re-enabling IMDSv1.
7. For private-address administration, use EC2 Instance Connect Endpoint. Permit outbound management traffic in the endpoint security group and inbound traffic in the instance security group.

Before termination, inspect `DeleteOnTermination` on each EBS volume. The block-device mapping defaults to deleting the root volume and retaining additional volumes; the configured setting controls the outcome.

Hibernation memory limits differ by operating system: Linux requires less than 150 GiB of RAM, while Windows allows at most 16 GiB.

### Exam cues

- If the question says read the instance ID or security groups from EC2, think instance metadata, because these are metadata categories.
- If the question says read EC2 metadata with IMDSv2, think session token first, because subsequent requests include it.
- If the question says reuse an EC2 key pair in another Region, think import its public key there, because key pairs are Regional.
- If the question says Instance Connect Endpoint access fails, think outbound endpoint rules and inbound instance rules, because both security groups must allow management traffic.
- If the question says code on an EC2 instance lost its role credentials after IMDS was turned off, think instance metadata, because the SDKs and CLI read role credentials from it.
- If the question says an EC2 application needs its own addresses, think instance metadata, because it exposes local and assigned public IPv4 addresses.
- If the question says long warm-up time and instances stopped on a schedule, think hibernation.
- If the question says change user data on an EBS-backed EC2 instance, think stop the instance, because its user data can be edited while it is stopped.
- If the question says SSH with IAM control and no shared keys, think EC2 Instance Connect, because it authorizes access with IAM and pushes a temporary key.
- If the question says a user data script must run on every restart, think configuring repeated execution, because Linux user data runs as root only on first boot by default.

### Remember

- Hibernation: enable at launch, encrypted EBS root, Linux RAM under 150 GiB or Windows RAM at most 16 GiB.
- User data is limited to 16 KB before base64 encoding; stop an EBS-backed instance to change it.
- Instance Connect key lives 60 seconds in instance metadata.

> **Trap:** Hibernation can't be added to a running instance that was launched without it. It must be enabled at launch.
