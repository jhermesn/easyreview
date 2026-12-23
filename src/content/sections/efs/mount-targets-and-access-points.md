---
title: Mount targets and access points
level: associate
order: 20
facts:
  - id: target-endpoint
    text: A mount target provides the NFS endpoint address for an EFS file system in a VPC.
    source: https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html#how-it-works
  - id: target-placement
    text: Regional EFS allows one mount target per AZ, and a file system has mount targets in only one
      VPC at a time.
    source: https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html#how-it-works
  - id: target-port
    text: The client needs outbound TCP 2049, and the mount target needs inbound TCP 2049 from the
      client.
    source: https://docs.aws.amazon.com/efs/latest/ug/network-access.html#network-access
  - id: routed-clients
    text: Clients in connected VPCs or on-premises networks can reach EFS mount targets through suitable
      private connectivity.
    source: https://docs.aws.amazon.com/efs/latest/ug/network-access.html#network-access
  - id: ap-root
    text: An access point can enforce a directory as the client root, restricting that mount to the
      directory and its descendants.
    source: https://docs.aws.amazon.com/efs/latest/ug/enforce-root-directory-access-point.html#enforce-root-directory-access-point
  - id: ap-identity
    text: An access point can replace client user and group IDs with configured POSIX user and group IDs
      for file operations.
    source: https://docs.aws.amazon.com/efs/latest/ug/enforce-identity-access-points.html#enforce-identity-access-points
  - id: ap-target
    text: Access points require at least one mount target; security groups attach to mount targets
      rather than access points.
    source: https://docs.aws.amazon.com/efs/latest/ug/efs-access-points.html#accesspoints-and-mount-targets
  - id: ap-enforce
    text: IAM policies can require a particular access point using elasticfilesystem:AccessPointArn.
    source: https://docs.aws.amazon.com/efs/latest/ug/iam-access-control-nfs-efs.html#efs-condition-keys-for-nfs
  - id: ap-helper
    text: Access-point mounts use the EFS mount helper with tls and accesspoint= options; IAM
      authorization also requires the helper.
    source: https://docs.aws.amazon.com/efs/latest/ug/efs-access-points.html#efs-access-points
  - id: iam-combination
    text: EFS evaluates IAM identity and file system resource policies for NFS client permissions; an
      allow can come from either, subject to applicable explicit denies.
    source: https://docs.aws.amazon.com/efs/latest/ug/iam-access-control-nfs-efs.html#iam-access-control-nfs-efs
  - id: default-policy
    text: Without a user-configured file system policy, the default permits anonymous clients that can
      connect through a mount target; file permissions still apply.
    source: https://docs.aws.amazon.com/efs/latest/ug/iam-access-control-nfs-efs.html#default-filesystempolicy
  - id: lambda-ap
    text: Lambda file-system configuration mounts EFS through an access point so function invocations
      can share files.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem-efs.html#configuration-filesystem-efs
  - id: cross-account-lambda
    text: Lambda can use EFS through a cross-account VPC path when routing, security groups, IAM
      permissions, access-point access, and file permissions permit it.
    source: https://aws.amazon.com/blogs/aws/new-a-shared-file-system-for-your-lambda-functions/
  - id: policy-options
    text: "An EFS file system policy can prevent root access, enforce read-only access, prevent anonymous access and require encryption in transit for all clients."
    source: https://docs.aws.amazon.com/efs/latest/ug/create-file-system-policy.html
  - id: policy-tls
    text: "The aws:SecureTransport condition key in an EFS file system policy requires clients to connect with TLS."
    source: https://docs.aws.amazon.com/efs/latest/ug/iam-access-control-nfs-efs.html
  - id: helper-fstab
    text: "The EFS mount helper, installed with amazon-efs-utils, can mount a file system with TLS and can mount it at every boot through an entry in /etc/fstab on EC2 Linux."
    source: https://docs.aws.amazon.com/efs/latest/ug/efs-mount-helper.html
  - id: launch-mount
    text: "The EC2 launch wizard can generate user data that mounts an EFS file system at first launch and at every restart of the instance."
    source: https://docs.aws.amazon.com/efs/latest/ug/mount-fs-auto-mount-on-creation.html
  - id: netdev
    text: "AWS says to use the _netdev option in automatic EFS mounts, because without it the EC2 instance might stop responding when the mount starts before the network."
    source: https://docs.aws.amazon.com/efs/latest/ug/mount-fs-auto-mount-update-fstab.html
cards:
  - id: efs-003
    q: What controls can an EFS access point enforce, and does it replace the mount target?
    a: An application root directory and optional POSIX user and group identity. It still uses a mount
      target for connectivity. Use the EFS mount helper with tls and accesspoint= options; IAM can
      require the chosen access point.
    facts:
      - ap-root
      - ap-identity
      - ap-target
      - ap-helper
      - ap-enforce
  - id: efs-013
    q: Two applications share EFS but must use separate directories and fixed Unix identities. How
      should access be configured?
    a: Give each application an access point with its own enforced root and POSIX identity. Require the
      appropriate access point in IAM policies.
    facts:
      - ap-root
      - ap-identity
      - ap-enforce
  - id: efs-014
    q: An EFS client has IAM permission and an access point but its mount connection times out. What
      should the team check?
    a: Private connectivity to a mount target, outbound TCP 2049 from the client, and inbound TCP 2049
      at the target. An access point does not supply network connectivity.
    facts:
      - target-endpoint
      - target-port
      - routed-clients
      - ap-target
  - id: efs-017
    q: A Lambda function must share persistent files through EFS in a connected account. Are
      access-point permissions alone sufficient?
    a: No. It also needs routed VPC connectivity, security-group access, appropriate IAM permissions,
      and file permissions. Configure the Lambda EFS access point.
    trap: true
    facts:
      - cross-account-lambda
      - lambda-ap
  - id: efs-040
    q: "Every NFS client of an Amazon EFS file system must encrypt data in transit, whatever its mount options. How is that enforced?"
    a: "With a **file system policy** that denies clients without TLS, using `aws:SecureTransport`.\nMounting with the `tls` option encrypts one client; it does not stop others from connecting without it."
    trap: true
    facts: [policy-options, policy-tls, helper-fstab]
  - id: efs-041
    q: "EC2 Linux instances mount Amazon EFS by hand and lose the mount after a reboot. What makes the mount persistent?"
    a: "An `/etc/fstab` entry that uses the EFS mount helper from amazon-efs-utils, with the `_netdev` option.\nFor new instances, put the mount commands in user data."
    facts: [helper-fstab, netdev, launch-mount]
  - id: efs-042
    q: "By default, any client that reaches an Amazon EFS mount target can mount the file system anonymously. Which control prevents that and can also remove root access?"
    a: "An EFS **file system policy**. It can prevent anonymous access, remove root access and enforce read-only access.\nA security group limits the network path, not what a client may do."
    facts: [policy-options, default-policy, target-port]
---

An EFS mount target provides network connectivity; an access point defines how an application sees and identifies itself to the shared file system. A root directory is the top folder visible through that mount. A POSIX identity is a Unix-style user and group used for file operations.

### How it works

1. Create mount targets in the file system's VPC. Regional file systems allow one per AZ, and all targets for one file system belong to one VPC at a time.
2. Establish private connectivity. The client security group allows outbound TCP 2049 and the target group allows inbound TCP 2049 from clients. Connected VPCs and on-premises networks need suitable private paths.
3. Configure the access point's root directory and optional enforced user and group.
4. Mount using the EFS helper with `tls` and `accesspoint=`. TLS encrypts the connection in transit. IAM authorization also uses the helper.
5. Evaluate identity and file system policies, then file permissions. Require the intended access point with `elasticfilesystem:AccessPointArn` when applications must not bypass that entry point.
6. Use the file system policy to block anonymous clients, remove root access, enforce read-only access or require TLS for everyone.
7. For a mount that survives reboots, add an `/etc/fstab` entry for the mount helper with `_netdev`, so the mount waits for the network. Put the mount in user data for new instances.

| Control | What it controls |
|---|---|
| Mount target and security group | The network path and permitted clients |
| Access point | Application root directory and optional enforced POSIX identity |
| IAM client authorization | NFS client permissions |
| File permissions | Access to files |

### Exam cues

- If the question says applications share EFS but need different visible directories, think access points plus IAM enforcement, because each mount can expose its own root and identity.
- If the question says mounting times out despite permissions, think the mount target's private network path and TCP 2049, because authorization cannot create connectivity.
- If the question says every client must encrypt in transit, think a file system policy with `aws:SecureTransport`, because a mount option covers only the client that uses it.
- If the question says a Lambda function needs shared persistent files across a connected account, think EFS access-point configuration plus network and permission checks, because each layer is required.

### Remember

- Security groups attach to mount targets, not access points.
- EFS evaluates both identity and file system policies; permission does not universally need an allow in both.
- Without a user-configured file system policy, the default permits reachable anonymous clients. POSIX file permissions still apply.

> **Trap:** An access point does not replace a mount target. Both the network path and application authorization must work.
