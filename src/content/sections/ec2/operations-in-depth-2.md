---
title: Instance access recovery and local controls
level: professional
order: 130
facts:
  - id: lost-linux-key
    text: An EBS-backed Linux instance with a lost private key can regain SSH access by adding a new public key to authorized_keys on its root volume while the volume is attached to a temporary instance.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html#replacing-lost-key-pair
  - id: imds-linux-owner
    text: Linux iptables owner rules can restrict IMDS access by process user and allow selected users to reach it.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-limiting-access.html#instance-metadata-limiting-access-linux
  - id: ssh-host-fingerprint
    text: Comparing the SSH host fingerprint shown at connection with the fingerprint obtained from the instance helps verify its identity.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connection-prereqs-general.html#connection-prereqs-fingerprint
  - id: windows-reset-agent
    text: Before resetting a Windows administrator password with EC2Launch v2, verify that its agent is installed and running.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ResettingAdminPassword_EC2Launchv2.html#resetting-password-ec2launchv2-step1
  - id: windows-reset-volume
    text: To reset the password with EC2Launch v2, stop the instance and detach its root volume.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ResettingAdminPassword_EC2Launchv2.html#resetting-password-ec2launchv2-step2
  - id: windows-reset-helper
    text: Attach the original root volume as a secondary volume to a temporary instance in the same Availability Zone.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ResettingAdminPassword_EC2Launchv2.html#resetting-password-ec2launchv2-step3
  - id: windows-reset-once
    text: Deleting the EC2Launch v2 .run-once file on the attached volume makes once tasks run again.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ResettingAdminPassword_EC2Launchv2.html#resetting-password-ec2launchv2-step4
  - id: windows-reset-restart
    text: After deleting the .run-once file, reattach the root volume, start the original instance and retrieve its new administrator password using the instance key pair.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ResettingAdminPassword_EC2Launchv2.html#resetting-password-ec2launchv2-step5
  - id: windows-reset-version
    text: The temporary Windows instance must use a different Windows version to avoid disk signature collisions.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ResettingAdminPassword_EC2Launchv2.html#resetting-password-ec2launchv2-step3
  - id: eice-vpc-limit
    text: "A VPC can have only one EC2 Instance Connect Endpoint, and this quota cannot be increased."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/eice-quotas.html
  - id: serial-linux-os-login
    text: "At the Linux login prompt reached through EC2 Serial Console, use an operating-system account with a password configured on the instance."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console-prerequisites.html#configure-sysrq
cards:
  - id: ec2-147
    q: How can an administrator recover SSH access to an EBS-backed Linux EC2 instance after losing its private key?
    a: Stop the instance and attach its root volume to a temporary instance. Add a new public key to authorized_keys, then return the volume and start the original instance.
    facts: [lost-linux-key]
  - id: ec2-148
    q: How can an administrator restrict EC2 instance metadata access to trusted Linux users while blocking another process user?
    a: Use local iptables owner rules to restrict access by the process user, with rules allowing the trusted users.
    facts: [imds-linux-owner]
  - id: ec2-149
    q: How can an administrator check the identity of an EC2 instance when connecting over SSH?
    a: Compare the displayed SSH host fingerprint with the fingerprint obtained from the instance console output.
    facts: [ssh-host-fingerprint]
  - id: ec2-150
    q: How can an administrator reset a Windows EC2 password using EC2Launch v2 and a temporary instance?
    a: Verify the agent runs, stop the instance, and attach its root volume to a temporary instance in the same Availability Zone using a different Windows version. Delete .run-once, reattach the root volume, start the original instance, and retrieve the password with its key pair.
    facts: [windows-reset-agent, windows-reset-volume, windows-reset-helper, windows-reset-once, windows-reset-restart, windows-reset-version]
  - id: ec2-155
    q: "A team plans an EC2 Instance Connect Endpoint in each Availability Zone of one VPC. Can it deploy that design?"
    a: "No. Only one EC2 Instance Connect Endpoint is allowed per VPC, and the quota is not adjustable."
    trap: true
    facts: [eice-vpc-limit]
  - id: ec2-168
    q: "An administrator reaches a Linux login prompt through EC2 Serial Console. Which credentials are needed at that prompt?"
    a: "A Linux account username and its configured password. Reaching the serial console does not log the user into the operating system."
    facts: [serial-linux-os-login]
---
Operating EC2 instances at scale requires procedures to recover locked-out hosts and controls to verify identity and limit local access. Lost key pairs or administrator credentials can require offline root-volume edits. A Linux login prompt reached through EC2 Serial Console requires an operating-system account with a configured password.

### How it works

1. Linux SSH key recovery: stop the EBS-backed instance, detach its root volume, and mount that volume on a temporary helper instance. Add a new public key to `authorized_keys` on that volume, then reattach the root volume and start the original instance.
2. Windows password reset (EC2Launch v2): verify that the EC2Launch v2 agent is installed and running, then stop the instance and detach its root volume. Attach the volume as a secondary volume to a temporary instance in the same Availability Zone that runs a different Windows version to avoid disk signature collisions.
3. Delete the EC2Launch v2 `.run-once` file on the attached volume so once tasks run again. Reattach the root volume, start the original instance, and retrieve the new administrator password using the instance key pair.
4. Host identity and IMDS filtering: compare the SSH host fingerprint shown during connection with the fingerprint obtained from the instance to verify its identity. On Linux, configure `iptables` owner rules to restrict Instance Metadata Service (IMDS) access by process user and allow only selected users.
5. Serial console and endpoint limits: at a Linux login prompt reached through the EC2 Serial Console, sign in with an operating-system account that has a password configured on the instance. When planning private connectivity with EC2 Instance Connect Endpoint, account for the limit of one endpoint per VPC.

### Exam cues

- If the question says a Linux EC2 private key is lost, think temporary instance and root volume, because adding a new public key to `authorized_keys` restores SSH access on EBS-backed instances.
- If the question says reset a Windows EC2 password with EC2Launch v2, think verify the agent and delete `.run-once` on a temporary instance of a different Windows version, because once tasks run again after the root volume is reattached.
- If the question says verify an EC2 SSH host before trusting the connection, think compare the displayed SSH host fingerprint with the fingerprint obtained from the instance, because matching fingerprints help verify host identity.
- If the question says restrict EC2 instance metadata access to specific Linux users, think `iptables` owner rules, because they filter local IMDS requests by process user.
- If the question says deploy an EC2 Instance Connect Endpoint in each Availability Zone of a VPC, think one endpoint per VPC, because the per-VPC quota is fixed at one and cannot be increased.
- If the question says a Linux login prompt appears in the EC2 Serial Console, think an OS account with a configured password, because reaching the serial console does not log you into the operating system.

### Remember

- Only one EC2 Instance Connect Endpoint is allowed per VPC, and this quota cannot be increased.
- For EC2Launch v2 password resets, the temporary Windows instance must be in the same Availability Zone and use a different Windows version to avoid disk signature collisions.
- Linux IMDS access can be restricted per process user with `iptables` owner rules.
- EC2 Serial Console Linux login requires an OS account with a configured password on the instance.

> **Trap:** You cannot deploy one EC2 Instance Connect Endpoint per Availability Zone inside the same VPC; the limit is one endpoint per VPC and is not adjustable. Also, for Windows EC2Launch v2 password resets, using a temporary instance with the same Windows version risks disk signature collisions.
