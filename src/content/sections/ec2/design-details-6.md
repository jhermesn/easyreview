---
title: "EC2 access and instance settings"
level: associate
order: 210
facts:
  - id: key-download
    text: "When the EC2 console creates a key pair, its private key is downloaded at creation; that is the only opportunity to save that private key file."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html#having-ec2-create-your-key-pair
  - id: eice-client-ip
    text: "EC2 Instance Connect Endpoint uses its network interface address as the connection source by default. With client IP preservation enabled, instance security groups must allow the client's IP address; preservation requires an IPv4 endpoint and instances in the same VPC."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-with-ec2-instance-connect-endpoint.html#ec2-instance-connect-endpoint-prerequisites
  - id: metadata-default-precedence
    text: "EC2 metadata settings specified at launch take precedence over account defaults, which take precedence over AMI settings; an AMI or account default can require IMDSv2."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html#instance-metadata-options-order-of-precedence
  - id: imdsv1-usage-metric
    text: "The EC2 MetadataNoToken metric in Amazon CloudWatch counts metadata calls made with IMDSv1, helping identify remaining usage before requiring IMDSv2."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-transition-to-version-2.html#tools-for-transitioning-to-imdsv2
  - id: serial-network-independent
    text: "The EC2 Serial Console reaches an instance's serial port for boot and network troubleshooting without requiring working instance networking."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console.html
  - id: serial-access-opt-in
    text: "EC2 Serial Console access starts disabled; an organization must enable account access and grant users access through IAM policies."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console.html
  - id: ami-inherited-ssh-key
    text: "A Linux AMI can retain an instance's SSH public keys, giving their private-key holders access to instances launched from that image. Remove unwanted authorized_keys entries before creating the image."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/building-shared-amis.html#public-amis-install-credentials
cards:
  - id: ec2-118
    q: "An administrator creates a key pair in the EC2 console for Linux SSH access. When must the private key file be saved?"
    a: "At creation, when the browser downloads it. The EC2 console does not offer another chance to save that private key."
    facts: [key-download]
  - id: ec2-154
    q: "A team enables client IP preservation on an IPv4 EC2 Instance Connect Endpoint. What inbound source must the target instance's security group allow?"
    a: "The client's IP address. Without preservation, the connection source is the endpoint's network interface address."
    facts: [eice-client-ip]
  - id: ec2-157
    q: "An EC2 AMI defaults to requiring IMDSv2, but the launch configuration specifies a different metadata setting. Which configuration takes precedence?"
    a: "The launch configuration. Launch settings override account defaults, which override AMI metadata settings."
    facts: [metadata-default-precedence]
  - id: ec2-158
    q: "A team wants to require IMDSv2 on Amazon EC2 instances without breaking applications that still use IMDSv1. Which CloudWatch metric reveals that usage?"
    a: "MetadataNoToken. It counts IMDSv1 calls; use it to identify remaining usage before requiring IMDSv2."
    facts: [imdsv1-usage-metric]
  - id: ec2-164
    q: "An Amazon EC2 instance cannot be reached after a network configuration change. Which access method can help troubleshoot it without working instance networking?"
    a: "The EC2 Serial Console. It provides access through the instance's serial port for boot and network troubleshooting."
    facts: [serial-network-independent]
  - id: ec2-165
    q: "A team wants administrators to use the EC2 Serial Console for recovery. Which access controls must it configure first?"
    a: "Enable serial console access for the account and grant the administrators access through IAM policies. Access is disabled by default."
    facts: [serial-access-opt-in]
  - id: ec2-167
    q: "A team creates a Linux EC2 AMI from an instance used by an administrator. How can it prevent that administrator's SSH key from granting access to new instances?"
    a: "Remove the unwanted public key from authorized_keys before creating the AMI. The image can carry that key into new instances."
    facts: [ami-inherited-ssh-key]
---
EC2 access paths and instance settings affect how administrators connect, how metadata options are chosen, and which SSH keys an image can carry.

### How it works

1. When the EC2 console creates a key pair, save the downloaded private key at creation. That is the only chance to save that file.
2. Metadata settings follow this precedence: launch settings, account defaults, then AMI settings. An account default or AMI can require IMDSv2.
3. Before requiring IMDSv2, use CloudWatch's `MetadataNoToken` metric to count calls made with IMDSv1 and find remaining usage.
4. EC2 Instance Connect Endpoint uses its network interface address as the connection source by default. With client IP preservation, the instance security group must allow the client's IP. Preservation requires an IPv4 endpoint and instances in the same VPC.
5. The EC2 Serial Console reaches an instance's serial port for boot or network troubleshooting without working instance networking. Access starts disabled; enable it for the account and grant users access through IAM policies.
6. A Linux AMI can retain SSH public keys, allowing holders of their private keys to access instances launched from that image. Remove unwanted `authorized_keys` entries before creating the image.

### Exam cues

- If the question says the EC2 console created a key pair, think save the private key at creation, because there is no later opportunity to download it.
- If the question says launch metadata settings conflict with account or AMI settings, think launch settings take precedence, because they are first in the precedence order.
- If the question says a team needs to find remaining IMDSv1 use before requiring IMDSv2, think `MetadataNoToken`, because it counts calls made without a token.
- If the question says client IP preservation is enabled on an EC2 Instance Connect Endpoint, think allow the client's IP in the instance security group, because that becomes the connection source.
- If the question says instance networking is broken during boot or network troubleshooting, think EC2 Serial Console, because it reaches the serial port without instance networking.
- If the question says an SSH key should not grant access to new instances from a Linux AMI, think remove its public key from `authorized_keys` before creating the image, because the AMI can retain those keys.

### Remember

- Save a console-created private key when it is downloaded at creation.
- Metadata precedence: launch settings, account defaults, then AMI settings.
- `MetadataNoToken` counts IMDSv1 calls.
- Client IP preservation requires an IPv4 EC2 Instance Connect Endpoint and instances in the same VPC.
- Serial Console access starts disabled and needs account enablement plus IAM policies.
- Remove unwanted SSH public keys from `authorized_keys` before creating a Linux AMI.

> **Trap:** Client IP preservation is not the default for an EC2 Instance Connect Endpoint. By default, the connection source is the endpoint's network interface address.
