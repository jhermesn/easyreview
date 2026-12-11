---
title: "PLACEHOLDER ec2/operations-in-depth-2"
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
