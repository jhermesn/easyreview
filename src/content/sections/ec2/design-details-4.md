---
title: Instance operations and launch issues
level: associate
order: 170
facts:
  - id: stop-start-host
    text: "Starting a stopped EBS-backed instance typically migrates it to a new underlying host; public IPv4 assignment depends on its configuration."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Stop_Start.html
  - id: restart-address
    text: A manual stop releases an automatically assigned public IPv4 address; restart assigns a new one only when configured and eligible.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-ec2-instance-stop-start-works.html
  - id: managed-checks
    text: "EC2 manages system, instance, attached EBS and performance status checks and does not allow them to be disabled or deleted."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
  - id: application-checks
    text: "Application status checks are optional and are created, associated and managed by the customer."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
  - id: resize-ebs
    text: "Changing a compatible EBS-backed EC2 instance to another instance type requires stopping it, changing its type and starting it again, with workload downtime."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/change-instance-type-of-ebs-backed-instance.html
  - id: resize-store
    text: "Changing the type of an EC2 instance with an instance store root volume requires migration to a new instance."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html#choose-instance-resize-instructions
  - id: launch-volume-limit
    text: "Exceeding an EBS volume quota can cause an EC2 instance to terminate immediately after launch."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshooting-launch.html#troubleshooting-launch-internal
  - id: launch-kms
    text: "An EC2 instance can terminate immediately if it cannot access the KMS key needed to decrypt its root EBS volume."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshooting-launch.html#troubleshooting-launch-internal
  - id: launch-image-part
    text: "An EC2 instance can terminate immediately if its S3-backed AMI is missing a required image part."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshooting-launch.html#troubleshooting-launch-internal
  - id: launch-quota-error
    text: "An instance quota error means that launching the requested EC2 instances would exceed the account quota."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshooting-launch.html#troubleshooting-launch-limit
  - id: launch-capacity-error
    text: "InsufficientInstanceCapacity indicates that EC2 lacks available On-Demand capacity for a launch or restart."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshooting-launch.html#troubleshooting-launch-capacity
  - id: launch-another-zone
    text: "For InsufficientInstanceCapacity, retry the EC2 launch without specifying an Availability Zone or use another zone."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshooting-launch.html#troubleshooting-launch-capacity
  - id: event-windows
    text: "An event window is a set of weekly time ranges for scheduled EC2 events that reboot, stop or terminate instances. AWS then runs a planned event for the associated instances inside the window. It applies to these events only."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html
cards:
  - id: ec2-125
    q: "An EBS-backed EC2 instance has a scheduled retirement event for its degraded host. What simple action moves it to healthy hardware, and what changes?"
    a: "Stop and start it. It typically starts on a new host and releases its automatic public IPv4 address; a replacement is assigned only when configured and eligible."
    facts: [stop-start-host, restart-address]
  - id: ec2-176
    q: "Can an operator disable EC2 system status checks and manage application status checks separately?"
    a: "EC2 managed system checks cannot be disabled. Application checks are optional and customer managed."
    facts: [managed-checks, application-checks]
  - id: ec2-180
    q: "How does changing an EC2 instance type differ for EBS and instance store root volumes?"
    a: "Stop a compatible EBS-backed instance before changing its type. An instance store root requires migration to a new instance."
    facts: [resize-ebs, resize-store]
  - id: ec2-182
    q: "An EC2 instance terminates immediately after launch. Which storage issues should be checked?"
    a: "Check EBS volume quota, access to the root volume KMS key, and missing image parts for an S3-backed AMI."
    facts: [launch-volume-limit, launch-kms, launch-image-part]
  - id: ec2-183
    q: "How should an operator distinguish an EC2 instance quota error from InsufficientInstanceCapacity?"
    a: "A quota error means the account limit is exceeded. InsufficientInstanceCapacity means EC2 lacks capacity; retry without a zone or in another zone."
    facts: [launch-quota-error, launch-capacity-error, launch-another-zone]
  - id: ec2-194
    q: "An operator must change the instance type of a compatible EBS-backed Amazon EC2 instance. What sequence and availability impact should be planned?"
    a: "Stop the instance, change its type and start it again. Plan a downtime window."
    facts: [resize-ebs]
  - id: ec2-296
    q: "What does an EC2 event window control?"
    a: "The weekly times when scheduled AWS events may reboot, stop or terminate the associated instances.\nIt does not cover other events, such as a launch."
    trap: true
    facts: [event-windows]
revised:
  - date: 2026-12-13
    note: A stop releases an automatic public IPv4 address, and restart replaces it only when the instance is eligible.
    cards: [ec2-125]
  - date: 2026-12-14
    note: "Clarified the stop, change and restart sequence for EBS-backed resizing."
    cards: []
---
EC2 instance operations include managing status checks, changing instance types and diagnosing launch failures. The root volume type and the reported error help determine what to do next.

### How it works

1. EC2 manages system, instance, attached EBS and performance status checks. Application status checks are optional and managed by the customer.
2. To change a compatible EBS-backed instance's type, stop it first and plan for downtime. An instance with an instance store root volume must migrate to a new instance to change type.
3. Starting a stopped EBS-backed instance typically moves it to a new host. A manual stop releases an automatically assigned public IPv4 address; a new one is assigned at start only if the instance is configured and eligible.
4. If an instance terminates immediately after launch, check the EBS volume quota, access to the KMS key for the root EBS volume and whether the S3-backed AMI is missing an image part.
5. If a launch reports a quota error, the requested instances would exceed the account quota. `InsufficientInstanceCapacity` means EC2 lacks available On-Demand capacity; retry without specifying an Availability Zone or use another zone.

### Exam cues

- If the question says disable EC2 system status checks, think unavailable, because EC2 manages them and does not allow them to be disabled.
- If the question says change the type of an instance with an instance store root, think migration to a new instance, because that root volume requires it.
- If the question says an instance terminates immediately after launch, think EBS quota, root volume KMS key access or a missing S3-backed AMI image part, because each can cause termination.
- If the question says `InsufficientInstanceCapacity`, think another Availability Zone or no specified zone, because the error reports a lack of available On-Demand capacity.

### Remember

- Application status checks are optional; EC2 managed checks cannot be disabled or deleted.
- Stop a compatible EBS-backed instance before changing its type and allow for downtime.
- A manual stop releases an automatically assigned public IPv4 address. A replacement depends on configuration and eligibility.
- Event windows: when scheduled maintenance happens.

> **Trap:** An instance quota error and `InsufficientInstanceCapacity` have different causes. The first means the request would exceed the account quota; the second means EC2 lacks available On-Demand capacity.
