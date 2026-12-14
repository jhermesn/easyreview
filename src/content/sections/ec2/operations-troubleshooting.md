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
cards:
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
revised:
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

- If the question says a running instance rebooted during AMI creation, think NoReboot=false, because that is the default behavior.
- If the question says an AMI must be created without rebooting, think NoReboot=true, because it skips the reboot but gives no file system integrity guarantee.

- If the question says stop selected EC2 instances on a schedule, think Instance Scheduler tags, because the solution uses tags to identify instances.
- If the question says an AMI is incompatible with the required EC2 instance type, think select a compatible AMI, because launch requires compatibility.
- If the question says use a Capacity Reservation with a Dedicated Host, think unsupported, because Capacity Reservations cannot be used with Dedicated Hosts.
- If the question says another account needs reserved capacity, think sharing an eligible reservation, because reservations cannot be transferred.
- If the question says an instance misses a targeted Capacity Reservation, think explicitly name the reservation, because only instances naming it can use it.

### Remember

- NoReboot defaults to false.
- NoReboot=true skips the reboot.

> **Trap:** Skipping the reboot does not guarantee file system integrity in the resulting image.
