---
title: Instance store lifecycle
level: associate
order: 20
facts:
  - id: local-storage
    text: Instance store provides temporary disk storage physically attached to the EC2 host computer.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html#InstanceStorage
  - id: type-dependent
    text: Instance store availability and capacity depend on the EC2 instance type and size.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html#InstanceStorage
  - id: launch-only
    text: Instance store volumes can be attached only when an instance launches.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html#instance-store-lifetime
  - id: no-reattach
    text: An instance store volume cannot be detached and attached to a different instance.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html#instance-store-lifetime
  - id: reboot-persists
    text: Instance store data survives an instance reboot.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html#instance-store-lifetime
  - id: stop-loss
    text: Stopping, hibernating or terminating an instance erases its instance store data.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html#instance-store-lifetime
  - id: disk-loss
    text: Failure of an underlying instance store disk loses the data on that disk.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html#instance-store-lifetime
  - id: type-change-loss
    text: Changing an EC2 instance type does not transfer instance store data to the new instance configuration.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html#instance-store-lifetime
  - id: ami-excludes-data
    text: Creating an EBS-backed AMI does not include the source instance's instance store data.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html#instance-store-lifetime
  - id: copy-durable
    text: To preserve instance store data beyond the instance lifetime, copy it to persistent storage such as EBS, S3 or EFS.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html#instance-store-lifetime
  - id: recovery-loss
    text: CloudWatch action based EC2 recovery loses data on attached instance store volumes.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/cloudwatch-recovery.html#cloudwatch-recovery
  - id: recovery-reboot
    text: Successful automatic EC2 recovery appears to the instance as an unplanned reboot.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#ec2-instance-recover
  - id: hibernation
    text: EC2 hibernation saves the instance's working memory to its EBS root volume before stopping.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Hibernate.html#Hibernate
  - id: ebs-backed-image
    text: An EBS-backed AMI uses EBS snapshots for its disk image data.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIEncryption.html#AMIEncryption
  - id: replicated-fleet-data
    text: "Instance store also suits temporary data copied among instances in a fleet, for example web servers in a load-balanced pool."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html
  - id: nvme-iops
    text: On storage optimized types, NVMe instance store can reach millions of random read IOPS in total, for example up to 7.2 million on i7i.48xlarge.
    source: https://docs.aws.amazon.com/ec2/latest/instancetypes/so.html
  - id: ebs-iops-max
    text: The highest IOPS a single EBS volume can reach is 256,000, on a Provisioned IOPS SSD (io2a or io2) volume.
    source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html
  - id: no-charge
    text: Instance store volumes have no additional charge; they are part of the usage cost of the instance.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html
cards:
  - id: ec2-013
    q: An EC2 application keeps disposable cache files on instance store. Does a normal instance reboot erase the files?
    a: No. Instance store data survives a reboot. Stopping, hibernating or terminating the instance erases it.
    facts: [reboot-persists, stop-loss]
    trap: true
  - id: ec2-014
    q: A team creates an EBS-backed AMI from an EC2 instance with instance store data. Will a replacement launched from the AMI contain that data?
    a: No. The AMI excludes instance store data. Copy required data to persistent storage before replacing the instance.
    facts: [ami-excludes-data, copy-durable]
    trap: true
  - id: ec2-015
    q: Can an operator detach an EC2 instance store volume and attach it to a replacement instance?
    a: No. Instance store volumes are attached only at launch and cannot move between instances.
    facts: [launch-only, no-reattach]
  - id: ec2-016
    q: An EC2 instance changes to another instance type that also has instance store. Does the previous local disk data transfer?
    a: No. Changing the instance type does not transfer instance store data. Copy required data to persistent storage first.
    facts: [type-change-loss, copy-durable]
    trap: true
  - id: ec2-017
    q: A supported EC2 instance with instance store undergoes CloudWatch action based recovery. Is its local disk data retained?
    a: No. Recovery loses the instance store data, even though an ordinary instance reboot would preserve it.
    facts: [recovery-loss, reboot-persists]
    trap: true
  - id: ec2-124
    q: "A load-balanced web fleet keeps a cache that every instance can rebuild from its peers. Is EC2 instance store a reasonable place for it?"
    a: "Yes. Instance store suits temporary data replicated across a fleet; losing one instance's copy does not lose the data."
    facts: [replicated-fleet-data]
  - id: ec2-264
    q: A self-managed distributed database on EC2 replicates its own data and needs over a million random read IOPS on each node. Which storage fits?
    a: "NVMe instance store on a storage optimized instance type.\nOne EBS volume stops at 256,000 IOPS. The replicas protect the data, because instance store is lost when an instance stops."
    facts: [nvme-iops, ebs-iops-max, stop-loss, replicated-fleet-data]
  - id: ec2-265
    q: An EC2 instance type already includes instance store, and its job writes only scratch files. What is the lowest cost place for them?
    a: "The included instance store. It has no additional charge, while an extra EBS volume is billed.\nThis holds only while the files can be lost."
    facts: [no-charge, stop-loss]
---
Instance store is temporary disk storage on the physical computer, or host, running an EC2 instance. It suits caches, which hold replaceable copies of data, and scratch files, which hold temporary working data. Think of it as storage tied to that instance's local disks.

### How it works

1. Choose an instance type and size that provide the required instance store capacity. Not every type includes it.
2. Attach instance store volumes at launch. A volume is a disk device the instance can use; you cannot attach these volumes later or move them to another instance.
3. Use the volumes for temporary data. A reboot restarts the instance without erasing this data.
4. Copy data that must survive to persistent storage such as EBS, S3 or EFS before stopping or replacing the instance. An EBS-backed AMI, a launch image built from EBS storage, does not capture instance store data.
5. Rebuild temporary data after a stop, hibernation, termination, disk failure or CloudWatch recovery. Hibernation saves working memory to the EBS root volume before stopping; it still erases instance store data. Changing the instance type also does not carry the data over.

| Event | Instance store data |
|---|---|
| Normal instance reboot | Retained |
| Stop, hibernation or termination | Erased |
| Underlying disk failure | Lost on the failed disk |
| Change instance type | Does not transfer |
| Create an EBS-backed AMI | Not included in the image |
| CloudWatch action based recovery | Lost |

### Exam cues

- If the question says replaceable cache or temporary working files, think instance store, because its disks provide temporary storage on the instance's host.
- If the question says millions of random IOPS on one instance, think NVMe instance store on a storage optimized type, because a single EBS volume reaches at most 256,000.
- If the question says local files must survive a stop or replacement, think copying to persistent storage, because instance store cannot preserve them through those events.
- If the question says an AMI will back up every attached disk, think instance store exclusion, because an EBS-backed AMI does not include local instance store data.

### Remember

- Attach at launch only; you cannot detach and reattach instance store volumes elsewhere.
- Reboot preserves the data. Stop, hibernation and termination erase it.
- Instance store capacity depends on the instance type and size.
- Instance store: host-attached disks, included in the instance price.
- NVMe instance store: up to millions of random read IOPS on storage optimized types. One EBS volume: at most 256,000.
- Instance store also fits temporary data replicated across a fleet.

> **Trap:** Automatic recovery can look like a reboot to the operating system, but CloudWatch action based recovery loses instance store data. Ordinary reboot persistence does not imply recovery persistence.

