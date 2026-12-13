---
title: "PLACEHOLDER ebs/design-details"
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
