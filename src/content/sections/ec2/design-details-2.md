---
title: Launch defaults and AMI snapshots
level: associate
order: 120
facts:
  - id: user-data-root
    text: On Linux, EC2 user data scripts run as root on the first boot by default; the instance can be configured to run them again on later restarts.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html#user-data-shell-scripts
  - id: ami-volume-snapshots
    text: "Creating an EBS-backed EC2 AMI snapshots the root and attached EBS volumes; the new AMI starts pending and becomes available when creation finishes."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html#how-to-create-ebs-ami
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
  - id: ec2-199
    q: "An Amazon EC2 EBS-backed AMI is still pending after image creation was requested. Which state should the operator wait for before using it?"
    a: "Available. AMI creation first snapshots the instance's EBS volumes."
    facts: [ami-volume-snapshots]
revised:
  - date: 2026-12-14
    note: "Added the AMI readiness check after EBS snapshots are requested."
    cards: []
---
EC2 applies default behaviors when you launch an instance or create an EBS-backed Amazon Machine Image (AMI). Knowing which subnet AWS picks, how Linux user data scripts run, and which volumes are captured in an AMI prevents configuration and backup surprises.

### How it works

1. When you launch an EC2 instance without specifying a subnet in a Region that has a default VPC, AWS selects a default subnet.
2. On Linux, EC2 user data scripts run as root on the first boot by default. If a script must run on later restarts, configure the instance to run user data again.
3. When you create an EBS-backed AMI from an EC2 instance, EC2 creates snapshots of both the root volume and any attached EBS volumes.

Wait for the AMI state to change from `pending` to `available` before using the image. Submitting the image request does not finish the snapshot work immediately.

### Exam cues

- If the question says an EC2 launch omits a subnet in a Region with a default VPC, think a default subnet, because AWS selects one automatically.
- If the question says a Linux user data script needs to run on every reboot, think configuring repeated execution, because user data runs only on first boot by default.
- If the question says creating an EBS-backed AMI from an instance with attached data volumes, think snapshots of all attached EBS volumes, because EC2 snapshots the root volume and attached EBS volumes.

### Remember

- On Linux, user data scripts run as root and only on the first boot by default.
- Creating an EBS-backed AMI snapshots the root volume and attached EBS volumes.
- Omitting a subnet at launch in a Region with a default VPC causes AWS to select a default subnet.

> **Trap:** On Linux, user data scripts do not need sudo because they already run as root, and they do not run on subsequent reboots unless you configure the instance to run them again.
