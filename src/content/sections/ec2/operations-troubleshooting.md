---
title: EC2 operations and troubleshooting
level: associate
order: 180
facts:
  - id: image-reboot
    text: "For EC2 CreateImage, NoReboot defaults to false, so EC2 reboots a running instance before taking snapshots."
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html
  - id: image-no-reboot
    text: "EC2 CreateImage normally reboots a running instance so snapshots capture data at rest; NoReboot=true skips that reboot without guaranteeing file system integrity."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html#how-to-create-ebs-ami
  - id: scheduled-tagged-instances
    text: Instance Scheduler on AWS uses tags to identify EC2 instances for scheduled start and stop actions.
    source: https://docs.aws.amazon.com/solutions/latest/instance-scheduler-on-aws/solution-overview.html
  - id: compatible-type
    text: An AMI must be compatible with the instance type selected for launch.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html#AMIs
  - id: cr-no-hosts
    text: EC2 Capacity Reservations cannot be used with Dedicated Hosts.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
  - id: cr-placement
    text: "Capacity Reservations support cluster and Precision Time placement groups."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cr-cpg.html#cr-pg-supported-strategies
  - id: cr-sharing
    text: EC2 Capacity Reservations cannot be transferred between accounts, but eligible reservations can be shared.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
  - id: cr-matching
    text: "An open Capacity Reservation serves running or new instances whose instance type, platform, Availability Zone and tenancy match, unless the instance opts out; a targeted one serves only instances that target it by ID or through a resource group, and future-dated reservations start as targeted."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cr-concepts.html#cr-instance-eligibility
  - id: attached-ebs-check
    text: "On Nitro instances, StatusCheckFailed_AttachedEBS reports whether one or more attached EBS volumes cannot be reached or complete I/O; prolonged impairment can justify failover to another instance or Availability Zone."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html#attached-ebs-status-checks
  - id: ami-volume-snapshots
    text: "Creating an EBS-backed EC2 AMI snapshots the root and attached EBS volumes; the new AMI starts pending and becomes available when creation finishes."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html#how-to-create-ebs-ami
  - id: user-data-interpretation
    text: "EC2 returns user data as supplied; software inside the instance must interpret that data."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html#user-data
  - id: ssh-ami-username
    text: "The default SSH username depends on the Linux AMI: Amazon Linux uses ec2-user and Ubuntu uses ubuntu."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html#TroubleshootingInstancesCommonCauses
  - id: ssh-private-key-access
    text: "An SSH client can reject an EC2 private key file when other users can access it; restrict the file permissions to its owner."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html#troubleshoot-unprotected-key
  - id: hibernate-prereqs
    text: "EC2 hibernation needs an encrypted EBS root volume with room for RAM; Linux instances require less than 150 GiB of RAM and Windows instances at most 16 GiB."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html
  - id: connect-timeout
    text: "An EC2 SSH connection timeout can result from blocked security group or network ACL rules, a missing internet gateway route, or an overloaded instance; check CPU load as well as the network path."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html#TroubleshootingInstancesConnectionTimeout
  - id: reserved
    text: "EC2 Reserved Instances discount matching On-Demand usage for a one- or three-year commitment; instance attributes include type, Region, platform and tenancy, with flexibility depending on the reservation scope."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html#ri-pricing-variable-instance-attributes
  - id: sp-rates
    text: "EC2 Instance Savings Plans save up to 72% for one family in one Region while allowing changes of size, operating system and tenancy; Compute Savings Plans save up to 66% across families and Regions and also cover Fargate and Lambda."
    source: https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
  - id: instance-id-not-found
    text: "EC2 InvalidInstanceID.NotFound can occur because a recently created instance ID has not yet propagated through the system."
    source: https://docs.aws.amazon.com/ec2/latest/devguide/errors-overview.html
  - id: cli-region
    text: "The AWS CLI uses its configured default Region unless another Region is selected for the request."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones-setup.html
cards:
  - id: ec2-238
    q: "An EC2 API request cannot find a recently launched instance ID. What should be checked?"
    a: "Allow time for the new ID to propagate through EC2, then retry the request."
    facts: [instance-id-not-found, cli-region]
  - id: ec2-177
    q: "How does NoReboot affect EC2 AMI creation from a running instance?"
    a: "False is the default and reboots the instance. True skips the reboot, so file system integrity is not guaranteed."
    facts: [image-reboot, image-no-reboot]
  - id: ec2-186
    q: How can a team schedule selected Amazon EC2 instances to stop outside business hours without maintaining a list of instance IDs?
    a: Tag the selected instances and configure Instance Scheduler on AWS to apply the schedule.
    facts: [scheduled-tagged-instances]
  - id: ec2-185
    q: "An EC2 launch fails because its AMI is incompatible with the required instance type. The instance type must remain unchanged. What should the operator select?"
    a: "An AMI compatible with that instance type."
    facts: ["compatible-type"]
  - id: ec2-187
    q: Can an EC2 Capacity Reservation be used with a Dedicated Host?
    a: No. Capacity Reservations support cluster placement groups but cannot be used with Dedicated Hosts.
    trap: true
    facts: [cr-no-hosts, cr-placement]
  - id: ec2-188
    q: Can an EC2 Capacity Reservation be transferred to another AWS account?
    a: No. Eligible Capacity Reservations can be shared with other accounts.
    facts: [cr-sharing]
  - id: ec2-171
    q: "An EC2 instance is not using a targeted Capacity Reservation. Which launch setting should the operator check?"
    a: "Check that the instance targets the reservation, by its ID or through a Capacity Reservation resource group that contains it. Targeted reservations serve only instances that target them."
    facts: ["cr-matching"]
  - id: ec2-210
    q: "An operator wants an Amazon EC2 AMI to capture data in a consistent state. Why keep the default reboot during image creation?"
    a: "The reboot lets EC2 take snapshots with data at rest. Skipping it removes the file system integrity guarantee."
    facts: [image-no-reboot]
  - id: ec2-213
    q: "An Amazon EC2 Nitro instance reports a prolonged StatusCheckFailed_AttachedEBS failure. What does it indicate, and what availability response can an operator consider?"
    a: "An attached EBS volume is unreachable or cannot complete I/O. Consider failover to another instance or Availability Zone."
    facts: [attached-ebs-check]
  - id: ec2-199
    q: "An Amazon EC2 EBS-backed AMI is still pending after image creation was requested. Which state should the operator wait for before using it?"
    a: "Available. AMI creation first snapshots the instance's EBS volumes."
    facts: [ami-volume-snapshots]
  - id: ec2-189
    q: "An Amazon EC2 instance receives user data that does not configure the guest as expected. Which component interprets the supplied data?"
    a: "Software inside the instance. EC2 treats user data as an opaque payload."
    facts: [user-data-interpretation]
  - id: ec2-190
    q: "SSH to an Ubuntu Amazon EC2 instance fails with authentication errors when the client uses ec2-user. Which login setting should the operator change?"
    a: "Use ubuntu, the default username for an Ubuntu AMI. Amazon Linux uses ec2-user."
    facts: [ssh-ami-username]
  - id: ec2-191
    q: "An SSH client reports an unprotected private key file while connecting to Amazon EC2. What should the operator correct?"
    a: "Restrict access to the private key file to its owner, then retry SSH."
    facts: [ssh-private-key-access]
  - id: ec2-209
    q: "An Amazon EC2 Windows instance has 32 GiB of RAM. Does it meet the memory prerequisite for hibernation?"
    a: "No. Windows hibernation requires at most 16 GiB of RAM; Linux requires less than 150 GiB."
    facts: [hibernate-prereqs]
  - id: ec2-197
    q: "SSH to an Amazon EC2 instance times out even though its security group, network ACL and subnet route allow the connection. What instance condition should the operator investigate?"
    a: "High CPU load or instance overload. Check CloudWatch metrics alongside network connectivity."
    facts: [connect-timeout]
  - id: ec2-216
    q: "An Amazon EC2 operator investigates why On-Demand usage does not receive a Reserved Instance discount. Which configuration attributes should be compared?"
    a: "Instance type, Region, platform and tenancy, accounting for the reservation's scope and flexibility."
    facts: [reserved]
  - id: ec2-226
    q: "An Amazon EC2 workload changes operating system and instance size within the same family and Region. Can its EC2 Instance Savings Plan still apply?"
    a: "Yes. The plan allows size, operating-system and tenancy changes within its committed family and Region."
    facts: [sp-rates]
revised:
  - date: 2026-12-17
    note: "A not-found error for a new instance ID is explained by ID propagation."
    cards: [ec2-238]
  - date: 2026-12-14
    note: "Clarified why image creation reboots the instance by default."
    cards: []
---
Creating an EC2 AMI from a running instance involves a choice between rebooting before snapshots and skipping the reboot without a file system integrity guarantee.

### How it works

1. Leave CreateImage NoReboot at its default false value to reboot the running instance before taking snapshots.
2. Set NoReboot to true only with the understanding that EC2 skips the reboot and does not guarantee file system integrity.

3. Use tags with Instance Scheduler on AWS for scheduled start and stop actions.
4. Check that the AMI is compatible with the instance type selected for launch.
5. Check Capacity Reservation eligibility. Dedicated Hosts cannot use reservations; eligible reservations can be shared across accounts.
6. Explicitly name a targeted Capacity Reservation when launching an instance that must use it.

The default reboot gives image creation a consistent, at-rest disk state. Skip it only after accounting for the missing file system integrity guarantee.

### Exam cues

- If the question says an EC2 instance ID is not found, think the request Region and eventual consistency, because the instance may be elsewhere or its new ID may not have propagated.
- If the question says a running instance rebooted during AMI creation, think NoReboot=false, because that is the default behavior.
- If the question says an AMI must be created without rebooting, think NoReboot=true, because it skips the reboot but gives no file system integrity guarantee.
- If the question says stop selected EC2 instances on a schedule, think Instance Scheduler tags, because the solution uses tags to identify instances.
- If the question says an AMI is incompatible with the required EC2 instance type, think select a compatible AMI, because launch requires compatibility.
- If the question says use a Capacity Reservation with a Dedicated Host, think unsupported, because Capacity Reservations cannot be used with Dedicated Hosts.
- If the question says another account needs reserved capacity, think sharing an eligible reservation, because reservations cannot be transferred.
- If the question says an instance misses a targeted Capacity Reservation, think explicitly name the reservation, because only instances naming it can use it.
- If the question says a Nitro instance fails only its attached EBS status check, think StatusCheckFailed_AttachedEBS, because it reports unreachable or stalled attached volumes.
- If the question says a new AMI is still pending, think wait for available, because creation first snapshots the volumes.
- If the question says user data did not configure the guest, think the software inside the instance, because EC2 passes user data through unchanged.
- If the question says SSH to Ubuntu fails as ec2-user, think the AMI login name ubuntu.
- If the question says the SSH client rejects an unprotected key file, think restrict the key file to its owner.
- If the question says SSH times out although the network path allows it, think an overloaded instance and check CPU in CloudWatch.
- If the question says a 32 GiB Windows instance cannot hibernate, think the Windows limit of 16 GiB of RAM.
- If the question says usage gets no Reserved Instance discount, think compare instance type, Region, platform and tenancy with the reservation.
- If the question says an Instance Savings Plan after a size or OS change, think it still applies within the same family and Region.

### Remember

- NoReboot defaults to false.
- NoReboot=true skips the reboot.

> **Trap:** Skipping the reboot does not guarantee file system integrity in the resulting image.
