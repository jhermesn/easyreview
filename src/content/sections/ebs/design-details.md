---
title: Volume resizing and device names
level: associate
order: 100
facts:
  - id: resize-filesystem
    text: "After enlarging an EBS volume, extend its partition if present and its file system to use the extra capacity."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html
  - id: windows-resize
    text: "On Windows, rescan disks and extend the volume with Disk Management or use PowerShell after enlarging an EBS volume."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html
  - id: windows-space
    text: "Windows Disk Management requires unallocated space immediately to the right of the volume to extend it."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html
  - id: windows-mbr
    text: "A Windows volume using MBR partitioning cannot exceed 2 TB."
    source: https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html
  - id: device-name-availability
    text: "Check that an EC2 device name is available before attaching an EBS volume."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/device_naming.html
cards:
  - id: ebs-079
    q: "An EBS volume was enlarged but the instance still sees the old file system size. What should the operator do?"
    a: "Extend the partition if present, then extend the file system inside the operating system."
    facts: [resize-filesystem]
  - id: ebs-081
    q: "Windows cannot extend an enlarged EBS volume in Disk Management. What should the operator check?"
    a: "Rescan disks, check for adjacent unallocated space on the right, and check the partition style. MBR volumes are limited to 2 TB."
    facts: [windows-resize, windows-space, windows-mbr]
  - id: ebs-093
    q: "An EBS volume cannot attach because a device name is already in use. What should the operator check?"
    a: "Check the instance disk devices and choose an available device name."
    facts: [device-name-availability]
---
After enlarging an Amazon EBS volume, extend its partition and file system to use the extra capacity. When attaching a volume, check that its EC2 device name is available.

### How it works

1. After enlarging the volume, extend its partition if it has one, then extend its file system.
2. On Windows, rescan disks and extend the volume using Disk Management or PowerShell.
3. Before attaching another volume, check the instance's devices and choose an available device name.

### Exam cues

- If the question says an enlarged EBS volume still has the old file system size, think partition and file system extension, because the extra capacity must be made usable.
- If the question says Windows cannot extend a volume in Disk Management, think disk rescan, adjacent unallocated space and partition style, because the space must be immediately to the right and MBR has a size limit.
- If the question says an EBS device name is already in use, think an available device name, because the volume needs an available name for attachment.

### Remember

- Windows Disk Management requires unallocated space immediately to the right of a volume to extend it.
- A Windows volume using MBR partitioning cannot exceed 2 TB.

> **Trap:** Enlarging the EBS volume alone does not extend its file system. Extend the partition if present, then extend the file system.
