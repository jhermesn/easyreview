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
  - id: gateway-vm-recovery
    text: "Storage Gateway does not support restoring a gateway VM from a hypervisor snapshot or an EC2 AMI."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/best-practices.html
  - id: gateway-tls
    text: "Storage Gateway encrypts data transferred between its appliance and AWS storage with TLS."
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/encryption.html
  - id: gateway-sse
    text: "Storage Gateway defaults to SSE-S3 for data stored in S3 and supports SSE-KMS."
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/encryption.html
  - id: backup-plan
    text: "AWS Backup plans can schedule backups of Storage Gateway volumes."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/backing-up-volumes.html
  - id: cache-add-disk
    text: "To add gateway cache capacity, create a new disk on the host and allocate it as cache."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/ConfiguringLocalDiskStorage.html
  - id: chap
    text: "Volume Gateway uses CHAP credentials, set for each volume target, to authenticate iSCSI connections and protect them against playback attacks."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/GettingStartedConfigureChap.html
  - id: private-activation
    text: "A Volume or Tape Gateway can be activated through a VPC endpoint for Storage Gateway, so that it transfers data to AWS without using the public internet. The endpoint and the activation must be in the same Region."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/gateway-private-link.html
  - id: ec2-gateway
    text: "Volume and Tape Gateways can also run on an EC2 instance in AWS, for uses such as disaster recovery and data mirroring."
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/WhatIsStorageGateway.html
  - id: auto-tapes
    text: Tape Gateway can create new virtual tapes automatically when fewer than the configured minimum number are available.
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/CreateTapesAutomatically.html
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
  - id: storage-gateway-023
    q: "How should a failed Storage Gateway VM be replaced?"
    a: "Activate a new gateway and recover its data, rather than restoring a VM snapshot or AMI."
    facts: [gateway-vm-recovery]
  - id: storage-gateway-026
    q: "How is traffic between a Storage Gateway appliance and AWS storage protected?"
    a: "Storage Gateway encrypts it with TLS."
    facts: [gateway-tls]
  - id: storage-gateway-027
    q: "How does Storage Gateway encrypt cloud data by default?"
    a: "It uses SSE-S3 by default and supports SSE-KMS."
    facts: [gateway-sse]
  - id: storage-gateway-032
    q: "How can Storage Gateway volume backups be scheduled centrally?"
    a: "Use an AWS Backup plan."
    facts: [backup-plan]
  - id: storage-gateway-034
    q: "How should Storage Gateway cache capacity be expanded?"
    a: "Add a new host disk and allocate it as cache."
    facts: [cache-add-disk]
  - id: storage-gateway-036
    q: "A data center uses AWS Volume Gateway. Security requires every server to prove its identity before it can use an iSCSI volume. What should be configured?"
    a: "CHAP credentials on the volume target.\nCHAP authenticates the iSCSI connection. TLS and SSE protect the data between the gateway and AWS, which is a different need."
    facts: [chap, gateway-tls]
  - id: storage-gateway-037
    q: "An AWS Volume Gateway must send its data to AWS over a private link, never the public internet. What does the gateway need?"
    a: "Activation through a **VPC endpoint for Storage Gateway**.\nCreate the endpoint in the Region where you activate the gateway."
    facts: [private-activation]
  - id: storage-gateway-038
    q: "A company closes its data center but must still restore from tapes in the AWS Tape Gateway archive. Where can the gateway run?"
    a: "On an EC2 instance, next to the backup software.\nRetrieve the archived tape to that gateway, then restore."
    facts: [ec2-gateway, tape-retrieve]
  - id: storage-gateway-043
    q: Nightly backups to AWS Storage Gateway Tape Gateway fail when no empty virtual tape is left. How can this be avoided without a script?
    a: Turn on automatic tape creation with a minimum number of available tapes.
    facts: [auto-tapes]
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

- If the question says expand gateway cache, think add and allocate a new host disk, because it adds cache capacity.

- If the question says schedule volume backups centrally, think an AWS Backup plan, because it supports Storage Gateway volumes.

- If the question says select encryption for gateway data in S3, think SSE-S3 by default or SSE-KMS, because both are supported.

- If the question says protect gateway traffic to AWS storage, think TLS, because Storage Gateway encrypts the transfer.

- If the question says recover a failed gateway VM, think activate a new gateway, because hypervisor snapshots and AMIs do not restore a gateway VM.

- If the question says authenticate servers that connect to a volume, think CHAP, because it authenticates iSCSI connections.
- If the question says gateway traffic must avoid the public internet, think a VPC endpoint for Storage Gateway, because the gateway can be activated through it.
- If the question says restore tapes in AWS without a data center, think Tape Gateway on EC2, because the gateway does not have to be on premises.
- If the question says all block data must remain local for low latency, think stored volumes, because only backups move to AWS asynchronously.
- If the question says reduce local block storage while retaining fast hot-data reads, think cached volumes, because S3 holds the primary dataset.
- If the question says preserve tape backup software while removing physical tapes, think Tape Gateway, because it presents a compatible virtual tape library.

### Remember

- EBS snapshots support gateway restoration or EC2 recovery through an EBS volume.
- Typical archived tape retrieval: 3 to 5 hours from Flexible Retrieval, 12 hours from Deep Archive.

> **Trap:** Volume Gateway stores data in S3 but does not expose it as ordinary S3 objects for direct S3 API access. That file-to-object access model belongs to S3 File Gateway.
