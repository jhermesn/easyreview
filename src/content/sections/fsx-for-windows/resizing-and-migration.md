---
title: Resizing, redeploying and migrating file systems
level: associate
order: 20
facts:
  - id: capacity-up-only
    text: "The storage capacity of an FSx for Windows File Server file system can be increased but never decreased."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-configuration.html#managing-storage-capacity
  - id: throughput-both-ways
    text: "Throughput capacity can be increased or decreased at any time on an existing file system. A Multi-AZ file system fails over and back during the change; a Single-AZ one is unavailable for a few minutes."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-throughput-capacity.html
  - id: update-fields
    text: "The settings that an update can change on an existing file system include throughput capacity, SSD IOPS, backup retention and Active Directory settings, but not the deployment type."
    source: https://docs.aws.amazon.com/fsx/latest/APIReference/API_UpdateFileSystemWindowsConfiguration.html
  - id: new-for-multi-az
    text: "To move from Single-AZ to Multi-AZ, create a new Multi-AZ file system and migrate the data to it, for example with AWS DataSync."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/migrate-files-to-fsx-datasync.html
  - id: restore-same-type
    text: "A backup can be restored only to a new file system with the same deployment type and storage capacity as the original."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/using-backups.html#restoring-backups
  - id: storage-type
    text: "An FSx for Windows File Server file system can change from HDD to SSD storage in place; going from SSD to HDD takes a backup restored to a new HDD file system."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-configuration.html#managing-storage-type
  - id: datasync-metadata
    text: "AWS recommends DataSync to move data between FSx for Windows File Server file systems; it copies ownership, timestamps and NTFS access control lists with the files."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/migrate-files-to-fsx-datasync.html
  - id: dfs-cutover
    text: "If clients already use a DFS namespace, cutover is a change of the namespace so that it points to the FSx file system instead of the old file server."
    source: https://aws.amazon.com/blogs/storage/migrate-to-amazon-fsx-for-windows-file-server-using-aws-datasync/
  - id: datasync-no-dfs
    text: "DataSync does not support a DFS namespace as a location, so point it at the file server or share behind the namespace."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/create-fsx-location.html#configuring-fsx-windows-location-dfs
  - id: dns-alias
    text: "A DNS alias on the FSx file system, with a CNAME record that resolves to its default DNS name, lets clients keep the DNS name of the old file server."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html
  - id: other-vpcs
    text: "Clients in another VPC, AWS account or Region can reach the file system through VPC peering or a transit gateway."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/supported-fsx-clients.html#different-vpc-account-access
  - id: clients
    text: "Supported AWS clients are EC2 instances, Amazon ECS containers, WorkSpaces and WorkSpaces Applications."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/supported-fsx-clients.html#supported-clients-fsx
  - id: performance
    text: "SSD storage gives sub-millisecond latency and HDD storage single-digit millisecond latency. The largest file systems reach 12 GBps and 400,000 IOPS in some Regions, and 2 GBps and 80,000 IOPS in all Regions that offer FSx."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/performance.html#latency-fsxW
cards:
  - id: fsx-for-windows-015
    q: "An Amazon FSx for Windows File Server file system was created far too large. How do you cut its storage capacity?"
    a: "**Create a smaller file system and move the data to it**, for example with AWS DataSync.\nStorage capacity can only grow. A restored backup keeps the original capacity."
    trap: true
    facts: [capacity-up-only, restore-same-type, datasync-metadata]
  - id: fsx-for-windows-016
    q: "An FSx for Windows File Server file system needs more speed for one week each quarter. Must it be replaced?"
    a: "**No. Raise its throughput capacity for that week, then lower it again.**\nOnly storage capacity cannot be lowered."
    facts: [throughput-both-ways, capacity-up-only]
  - id: fsx-for-windows-017
    q: "A Single-AZ FSx for Windows File Server file system must survive the loss of an Availability Zone. How do you make it Multi-AZ?"
    a: "**Create a new Multi-AZ file system and copy the data with AWS DataSync.**\nThe deployment type of an existing file system cannot be updated."
    trap: true
    facts: [new-for-multi-az, update-fields]
  - id: fsx-for-windows-018
    q: "Can a backup of a Single-AZ FSx for Windows File Server file system be restored as Multi-AZ?"
    a: "**No.** A restore keeps the deployment type and the storage capacity of the original.\nCreate a Multi-AZ file system and copy the files instead."
    trap: true
    facts: [restore-same-type, new-for-multi-az]
  - id: fsx-for-windows-019
    q: "Users open files through a DFS namespace. The file server behind it moves to Amazon FSx for Windows File Server. How do you avoid a new path on every client?"
    a: "**Copy the data, then point the namespace at the FSx file share.**\nClients keep the same namespace path. AWS DataSync must read from the real server, because it does not accept a DFS namespace as a location."
    facts: [dfs-cutover, datasync-no-dfs]
  - id: fsx-for-windows-020
    q: "Applications have the DNS name of an old Windows file server in their settings and there is no DFS namespace. How can they keep that name on FSx for Windows File Server?"
    a: "**Add the old name as a DNS alias of the file system** and point a CNAME record at the default DNS name of FSx."
    facts: [dns-alias]
  - id: fsx-for-windows-021
    q: "Windows servers in another AWS account and Region need a share on FSx for Windows File Server. Does each account need its own file system?"
    a: "**No.** Connect the VPCs with VPC peering or a transit gateway and use the same DNS name.\nSecurity groups and the directory still control access."
    facts: [other-vpcs]
  - id: fsx-for-windows-022
    q: "Which AWS compute clients besides EC2 can mount an FSx for Windows File Server share?"
    a: "**Amazon ECS containers, WorkSpaces and WorkSpaces Applications.**"
    facts: [clients]
  - id: fsx-for-windows-023
    q: "A team creates FSx for Windows File Server on SSD and later wants cheaper HDD storage. Can it change the type in place?"
    a: "**No.** Restore a backup to a new HDD file system.\nOnly HDD to SSD is a direct change."
    trap: true
    facts: [storage-type]
---
Some settings of an FSx for Windows File Server file system change in place, and others need a new file system and a data copy. Plan the copy so that clients keep the path they already use.

### How it works

1. Change throughput capacity up or down, or raise storage capacity, on the existing file system.
2. For a smaller size or another deployment type, create a new file system.
3. Copy the files with DataSync, which also copies ownership, timestamps and NTFS access control lists. Run it again to pick up the changes.
4. Stop writes on the old file system and run the last copy.
5. Point the DFS namespace or the DNS name at the new file system.

| Change | In place? | Otherwise |
|---|---|---|
| Throughput capacity, up or down | Yes | |
| Storage capacity, up | Yes | |
| Storage capacity, down | No | New file system and data copy |
| Single-AZ to Multi-AZ | No | New file system and data copy |
| Storage type, HDD to SSD | Yes | |
| Storage type, SSD to HDD | No | Backup restored to a new HDD file system |

### Exam cues

- If the question says pay for less storage on an oversized file system, think new file system plus DataSync, because capacity never goes down.
- If the question says convert Single-AZ to Multi-AZ, think new file system plus DataSync, because an update or a restore keeps the deployment type.
- If the question says keep user paths during a file server migration, think a DFS namespace or a DNS alias, because both hide the change of server.
- If the question says shared Windows files for virtual desktops, think FSx for Windows File Server with WorkSpaces, because WorkSpaces is a supported client.

### Remember

- Storage capacity only grows; throughput capacity goes both ways.
- A backup restores with the same deployment type and capacity.
- SSD storage gives sub-millisecond latency; HDD gives single-digit milliseconds.

> **Trap:** Restoring a Single-AZ backup does not produce a Multi-AZ file system.
