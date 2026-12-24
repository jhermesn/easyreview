---
title: Permissions for instance access and key pairs
level: associate
order: 65
facts:
  - id: push-key-action
    text: "With EC2 Instance Connect, the caller needs ec2-instance-connect:SendSSHPublicKey on the instance."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-configure-IAM-role.html
  - id: console-describe
    text: "Connecting from the EC2 console also needs ec2:DescribeInstances. A user with only an SSH client does not need it."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-configure-IAM-role.html#eic-permissions-allow-users-to-connect-to-specific-instances
  - id: open-tunnel
    text: "EC2 Instance Connect Endpoint needs ec2-instance-connect:OpenTunnel to open the TCP connection. Pushing a temporary key still needs SendSSHPublicKey."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/permissions-for-ec2-instance-connect-endpoint.html#iam-OpenTunnel
  - id: endpoint-group-source
    text: "The security group of the target instance can allow SSH with the security group of the EC2 Instance Connect Endpoint as the source."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/eice-security-groups.html#resource-security-group-rules
  - id: preinstalled
    text: "EC2 Instance Connect is already installed on the standard Amazon Linux 2023 AMI. On the minimal AMI you must install it."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-set-up.html#ec2-instance-connect-install
  - id: identity-document
    text: "The instance identity document is JSON with data such as account, Region, Availability Zone, instance ID, instance type, AMI ID and private IP address. Security groups are not part of it."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-identity-documents.html
  - id: cfn-new-key
    text: "AWS::EC2::KeyPair creates a new key pair when PublicKeyMaterial is left out. The private key goes to Parameter Store under /ec2/keypair/ plus the key pair ID."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-ec2-keypair.html
  - id: cfn-key-type
    text: "The KeyType of AWS::EC2::KeyPair is rsa or ed25519. ED25519 does not work for Windows instances."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-ec2-keypair.html#cfn-ec2-keypair-keytype
cards:
  - id: ec2-289
    q: "A user can start EC2 Instance Connect sessions with an SSH client, but the EC2 console cannot show or connect to the instance. Which permission is missing?"
    a: "`ec2:DescribeInstances`, which the console calls.\n`ec2-instance-connect:SendSSHPublicKey` already works, as the SSH client shows."
    trap: true
    facts: [console-describe, push-key-action]
  - id: ec2-290
    q: "A user needs SSH to a private EC2 instance through an EC2 Instance Connect Endpoint with a temporary key. Which two actions does the IAM policy allow?"
    a: "- `ec2-instance-connect:OpenTunnel` on the endpoint.\n- `ec2-instance-connect:SendSSHPublicKey` on the instance."
    facts: [open-tunnel, push-key-action]
  - id: ec2-291
    q: "Which source should the security group of a private instance allow so that SSH works only through an EC2 Instance Connect Endpoint?"
    a: "The security group of the endpoint, on port 22.\nWith no other SSH rule, the instance accepts SSH only from the endpoint."
    facts: [endpoint-group-source]
  - id: ec2-292
    q: "An application reads the EC2 instance identity document to find the security groups of the instance. Why does it fail?"
    a: "The document does not contain them.\nRead the security groups from instance metadata or with `DescribeInstances`."
    trap: true
    facts: [identity-document]
  - id: ec2-293
    q: "A CloudFormation template creates an EC2 key pair. Where does the operator find the private key?"
    a: "In Parameter Store, under `/ec2/keypair/` and the key pair ID.\nThis happens only for a new key pair. With `PublicKeyMaterial` you import a public key and keep the private key yourself."
    facts: [cfn-new-key]
  - id: ec2-294
    q: "Which setting makes `AWS::EC2::KeyPair` create an ED25519 key, and where can you not use it?"
    a: "`KeyType: ed25519`.\nIt is not supported for Windows instances, which need RSA."
    facts: [cfn-key-type]
---

Reaching an EC2 instance needs two things: a network path and a permission. EC2 Instance Connect moves the permission from long-lived SSH keys to IAM.

### How it works

1. The caller asks EC2 Instance Connect to push a temporary public key. IAM checks `ec2-instance-connect:SendSSHPublicKey`.
2. For a private instance, the caller opens a tunnel through an EC2 Instance Connect Endpoint. IAM checks `ec2-instance-connect:OpenTunnel`.
3. The security group of the instance must allow SSH from the endpoint.

| Way in | IAM actions |
| --- | --- |
| SSH client and Instance Connect | `SendSSHPublicKey` |
| EC2 console and Instance Connect | `SendSSHPublicKey`, `ec2:DescribeInstances` |
| Instance Connect Endpoint | `OpenTunnel`, and `SendSSHPublicKey` for a temporary key |

### Exam cues

- If the question says SSH works but the console connection fails, think `ec2:DescribeInstances`, because only the console needs it.
- If the question says allow SSH only through the endpoint, think a security group rule with the endpoint group as the source, because it needs no address range.
- If the question says create a key pair in a template and read the private key later, think Parameter Store, because CloudFormation saves it there.

### Remember

- Standard Amazon Linux 2023 AMIs include EC2 Instance Connect.
- The identity document has the instance ID and AMI ID, but no security groups.

> **Trap:** `OpenTunnel` opens the connection and does not push a key.
