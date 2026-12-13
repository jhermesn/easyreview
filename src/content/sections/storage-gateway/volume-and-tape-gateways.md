---
title: Volume and Tape Gateways
level: associate
order: 20
facts:
  - id: iscsi
    text: Volume Gateway exposes cloud-backed block storage to application servers as iSCSI devices,
      which carry storage commands over IP networks.
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/WhatIsStorageGateway.html
  - id: cached
    text: Cached volumes store primary data in S3 and keep frequently accessed data locally.
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/WhatIsStorageGateway.html
  - id: stored
    text: Stored volumes keep the complete primary dataset on premises and asynchronously back it up to
      S3 as EBS snapshots.
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/StorageGatewayConcepts.html#storage-gateway-stored-volume-concepts
  - id: buffer
    text: An upload buffer stages volume writes before the gateway uploads them to AWS.
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/StorageGatewayConcepts.html
  - id: snapshots
    text: Volume Gateway snapshots are incremental point-in-time EBS backups that can restore gateway
      volumes or create EBS volumes for EC2 recovery.
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/StorageGatewayConcepts.html
  - id: not-objects
    text: Cached Volume Gateway data and snapshots cannot be read with the S3 API or S3 console even
      though they are stored in S3.
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/StorageGatewayConcepts.html
  - id: vtl
    text: Tape Gateway presents a virtual tape library (VTL) with tape drives and a media changer as
      iSCSI devices to existing backup software.
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/StorageGatewayConcepts.html
  - id: tape-upload
    text: Tape Gateway stores writes locally before asynchronously uploading virtual tape data to S3.
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/StorageGatewayConcepts.html
  - id: tape-archive
    text: Ejecting a tape through backup software moves it to an archive backed by S3 Glacier Flexible
      Retrieval or S3 Glacier Deep Archive.
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/StorageGatewayConcepts.html
  - id: tape-retrieve
    text: Archived tapes cannot be read directly; retrieve them to Tape Gateway before reading.
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/StorageGatewayConcepts.html
  - id: tape-time
    text: Archived tape retrieval typically takes 3 to 5 hours from S3 Glacier Flexible Retrieval or 12
      hours from S3 Glacier Deep Archive.
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/StorageGatewayConcepts.html
  - id: cache-disk-change
    text: "Removing or resizing an allocated gateway cache disk can take the gateway offline."
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/troubleshooting-gateway-offline.html
  - id: gateway-vm-recovery
    text: "Storage Gateway does not support restoring a gateway VM from a hypervisor snapshot or an EC2 AMI."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/best-practices.html
  - id: filesystem-fsck
    text: "For a corrupted gateway file system, fsck can check for errors and attempt a repair."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/best-practices.html
  - id: stored-volume-recover
    text: "An irrecoverable stored volume can be recreated using its original local disk and the Preserve existing data option."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/troubleshoot-volume-issues.html
  - id: gateway-tls
    text: "Storage Gateway encrypts data transferred between its appliance and AWS storage with TLS."
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/encryption.html
  - id: gateway-sse
    text: "Storage Gateway defaults to SSE-S3 for data stored in S3 and supports SSE-KMS."
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/encryption.html
  - id: upload-ebs-remove
    text: "Shut down an EC2-hosted gateway before detaching an EBS volume allocated to its upload buffer."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/GatewayInstanceStorage-common.html
  - id: expand-snapshot
    text: "A Storage Gateway volume can be expanded by creating a snapshot and using it to create a larger volume."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/volume-size-increase.html
  - id: expand-cached-clone
    text: "A cached Volume Gateway volume can be cloned into a larger new volume."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/volume-size-increase.html
  - id: backup-plan
    text: "AWS Backup plans can schedule backups of Storage Gateway volumes."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/backing-up-volumes.html
  - id: cache-hit
    text: "CacheHitPercent measures the percentage of read requests served from the gateway cache."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/PerfCache-common.html
  - id: cache-used
    text: "CachePercentUsed measures the percentage of allocated gateway cache storage in use."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/PerfCache-common.html
  - id: cache-add-disk
    text: "To add gateway cache capacity, create a new disk on the host and allocate it as cache."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/ConfiguringLocalDiskStorage.html
cards:
  - id: storage-gateway-002
    q: How do AWS Volume Gateway cached and stored volumes differ?
    a: Cached volumes keep primary data in S3 and frequently accessed data locally. Stored volumes keep
      the entire primary dataset locally and asynchronously back it up as EBS snapshots.
    facts:
      - cached
      - stored
  - id: storage-gateway-003
    q: A datacenter must replace physical tape hardware while retaining supported tape backup software.
      Which AWS Storage Gateway type fits?
    a: Tape Gateway. Its iSCSI virtual tape library accepts backup writes and archives ejected tapes to
      S3 Glacier Flexible Retrieval or Deep Archive.
    facts:
      - vtl
      - tape-archive
  - id: storage-gateway-010
    q: An on-premises block application needs low-latency access to its entire dataset and offsite
      backups. Which AWS Volume Gateway mode fits?
    a: Stored volumes. The complete primary dataset remains local and EBS snapshots back it up
      asynchronously to AWS.
    facts:
      - stored
  - id: storage-gateway-011
    q: An application using AWS Volume Gateway needs less local primary storage and mostly reads a hot
      subset of data. Which volume mode fits?
    a: Cached volumes. Primary data lives in S3 while frequently accessed data stays in the local cache.
    facts:
      - cached
  - id: storage-gateway-012
    q: Can an application use the S3 API to read data from an AWS Volume Gateway cached volume?
    a: No. Use the iSCSI volume interface. The S3 backing data is not directly accessible through the S3
      API or console.
    trap: true
    facts:
      - iscsi
      - not-objects
  - id: storage-gateway-022
    q: "Should an allocated Storage Gateway cache disk be resized to reduce cache capacity?"
    a: "No. Resizing or removing it can take the gateway offline."
    facts: [cache-disk-change]
  - id: storage-gateway-023
    q: "How should a failed Storage Gateway VM be replaced?"
    a: "Activate a new gateway and recover its data, rather than restoring a VM snapshot or AMI."
    facts: [gateway-vm-recovery]
  - id: storage-gateway-024
    q: "How can a corrupted Storage Gateway file system be checked and repaired?"
    a: "Use fsck to check the file system and attempt a repair."
    facts: [filesystem-fsck]
  - id: storage-gateway-025
    q: "How can data on an irrecoverable Storage Gateway stored volume be recovered from its local disk?"
    a: "Create a new volume from the original disk and select Preserve existing data."
    facts: [stored-volume-recover]
  - id: storage-gateway-026
    q: "How is traffic between a Storage Gateway appliance and AWS storage protected?"
    a: "Storage Gateway encrypts it with TLS."
    facts: [gateway-tls]
  - id: storage-gateway-027
    q: "How does Storage Gateway encrypt cloud data by default?"
    a: "It uses SSE-S3 by default and supports SSE-KMS."
    facts: [gateway-sse]
  - id: storage-gateway-028
    q: "What must happen before detaching an EBS upload buffer volume from an EC2-hosted Storage Gateway?"
    a: "Shut down the gateway first. This procedure does not apply to cache volumes."
    facts: [upload-ebs-remove]
  - id: storage-gateway-029
    q: "How can a Storage Gateway stored volume be expanded?"
    a: "Create a snapshot and use it to create a larger volume."
    facts: [expand-snapshot]
  - id: storage-gateway-030
    q: "How can a cached Storage Gateway volume be expanded without using a snapshot?"
    a: "Clone it into a larger new volume."
    facts: [expand-cached-clone]
  - id: storage-gateway-032
    q: "How can Storage Gateway volume backups be scheduled centrally?"
    a: "Use an AWS Backup plan."
    facts: [backup-plan]
  - id: storage-gateway-033
    q: "What do Storage Gateway CacheHitPercent and CachePercentUsed measure?"
    a: "Read requests served from cache and the share of cache storage in use, respectively."
    facts: [cache-hit, cache-used]
  - id: storage-gateway-034
    q: "How should Storage Gateway cache capacity be expanded?"
    a: "Add a new host disk and allocate it as cache."
    facts: [cache-add-disk]
diagrams:
  - id: storage-tape-archive
    title: Tape writes and archival
    width: 800
    height: 190
    nodes:
      - id: backup
        label: Backup software
        icon: res-server
        tone: neutral
        x: 30
        y: 60
        w: 210
        h: 86
      - id: tape
        label: Tape Gateway
        icon: storage-gateway
        tone: storage
        x: 295
        y: 60
        w: 210
        h: 86
      - id: archive
        label: Tape archive
        icon: simple-storage-service
        tone: storage
        x: 560
        y: 60
        w: 210
        h: 86
    edges:
      - from: backup
        to: tape
        step: 1
      - from: tape
        to: archive
        step: 2
    steps:
      - Write virtual tapes
      - Eject to archive

revised:
  - date: 2026-11-23
    note: The card now covers virtual tape limits.
    cards: []
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: []
---
Volume Gateway gives existing servers block storage, which they access as disks. Tape Gateway gives backup software a virtual tape library, a software replacement for tape drives and a tape changer. Both use iSCSI, a protocol that sends storage commands over an IP network.

### How it works

1. For block storage, deploy Volume Gateway and present iSCSI volumes to application servers. Choose where the primary dataset must live.
2. Cached volumes keep primary data in S3 and recently accessed data locally. An upload buffer stages writes before transfer to AWS.
3. Stored volumes keep the entire primary dataset locally and asynchronously create cloud backups as EBS snapshots. A snapshot is a point-in-time backup; incremental snapshots retain changed data.
4. For tape backups, connect existing backup software to Tape Gateway's virtual drives and media changer. The gateway stages writes locally and uploads tape data asynchronously to S3.
5. Eject a virtual tape through the backup software to archive it in S3 Glacier Flexible Retrieval or Deep Archive. Retrieve an archived tape to the gateway before reading it.

| Requirement | Choice | Primary access |
|---|---|---|
| Reduce local block storage | Cached Volume Gateway | iSCSI, hot data cached locally |
| Keep all block data local with cloud backups | Stored Volume Gateway | iSCSI, full local dataset |
| Replace physical tape infrastructure | Tape Gateway | iSCSI virtual tape library |

### Exam cues

- If the question says expand gateway cache, think add and allocate a new host disk, because existing allocated disks should not be resized.

- If the question says compare cache read hits with cache occupancy, think CacheHitPercent and CachePercentUsed, because they measure different aspects of cache use.

- If the question says schedule volume backups centrally, think an AWS Backup plan, because it supports Storage Gateway volumes.

- If the question says expand a cached volume by cloning, think a larger new volume, because cached volumes support this method.

- If the question says expand a stored volume, think snapshot and create a larger volume, because the new volume can be based on the snapshot.

- If the question says detach an EBS upload buffer volume, think shut down the gateway first, because that is the removal procedure.

- If the question says select encryption for gateway data in S3, think SSE-S3 by default or SSE-KMS, because both are supported.

- If the question says protect gateway traffic to AWS storage, think TLS, because Storage Gateway encrypts the transfer.

- If the question says recover an irrecoverable stored volume from its disk, think a new volume with Preserve existing data, because the original local disk can be reused.

- If the question says a gateway file system is corrupted, think fsck, because it can check for errors and attempt repair.

- If the question says recover a failed gateway VM, think activate a new gateway, because hypervisor snapshots and AMIs do not restore a gateway VM.

- If the question says resize an allocated gateway cache disk, think avoid it, because the gateway can go offline.

- If the question says all block data must remain local for low latency, think stored volumes, because only backups move to AWS asynchronously.
- If the question says reduce local block storage while retaining fast hot-data reads, think cached volumes, because S3 holds the primary dataset.
- If the question says preserve tape backup software while removing physical tapes, think Tape Gateway, because it presents a compatible virtual tape library.

### Remember

- EBS snapshots support gateway restoration or EC2 recovery through an EBS volume.
- Typical archived tape retrieval: 3 to 5 hours from Flexible Retrieval, 12 hours from Deep Archive.

> **Trap:** Volume Gateway stores data in S3 but does not expose it as ordinary S3 objects for direct S3 API access. That file-to-object access model belongs to S3 File Gateway.
