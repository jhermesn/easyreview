---
title: "PLACEHOLDER ec2/design-details-2"
level: associate
order: 120
facts:
  - id: user-data-root
    text: On Linux, EC2 user data scripts run as root on the first boot by default; the instance can be configured to run them again on later restarts.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html#user-data-shell-scripts
  - id: ami-volume-snapshots
    text: Creating an EBS-backed AMI from an EC2 instance creates snapshots of its root volume and attached EBS volumes.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html
  - id: default-subnet
    text: If a Region has a default VPC and no subnet is specified for an EC2 launch, AWS selects a default subnet.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html
cards:
  - id: ec2-070
    q: A user data script on an EC2 instance uses sudo, and an admin expects it to run on every reboot. What is wrong with both assumptions?
    a: "On Linux, user data runs as root and only on first boot by default. Configure repeated execution if it must run on later restarts."
    trap: true
    facts: [user-data-root]
  - id: ec2-141
    q: What happens to attached EBS volumes when EC2 creates an EBS-backed AMI from an instance?
    a: EC2 creates snapshots of the root and attached EBS volumes.
    facts: [ami-volume-snapshots]
  - id: ec2-144
    q: What subnet can EC2 select when a launch does not specify one and a default VPC exists?
    a: A default subnet in the Region's default VPC.
    facts: [default-subnet]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
