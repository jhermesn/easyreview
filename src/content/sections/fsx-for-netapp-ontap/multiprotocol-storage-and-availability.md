---
title: Multiprotocol storage and availability
level: associate
order: 10
facts:
  - id: service
    text: FSx for NetApp ONTAP is a managed shared file storage service based on the NetApp ONTAP file system.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/what-is-fsx-ontap.html#what-is-fsx-ontap
  - id: protocols
    text: FSx for ONTAP supports NFS and SMB file access and iSCSI and NVMe over TCP block access.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/supported-fsx-clients.html#supported-fsx-clients
  - id: block-limit
    text: iSCSI is available on file systems with six or fewer high-availability pairs; NVMe over TCP requires a second- or third-generation file system with six or fewer pairs.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/supported-fsx-clients.html#supported-fsx-clients
  - id: shared-volume
    text: FSx for ONTAP supports concurrent NFS and SMB access to the same volume.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-volumes.html#managing-volumes
  - id: volume
    text: A volume is an isolated container for files, directories or iSCSI storage units; its junction path is its location in the storage virtual machine file tree.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-volumes.html#managing-volumes
  - id: single-az
    text: Single-AZ deployments place active and standby file servers in separate fault domains within one Availability Zone and replicate data within that zone.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-AZ.html#single-az
  - id: multi-az
    text: Multi-AZ deployments place standby and active servers in different Availability Zones in the same Region and synchronously replicate writes across them.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-AZ.html#multi-az
  - id: failover
    text: Single-AZ and Multi-AZ deployments automatically fail over to standby; failover typically completes in less than 60 seconds.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-AZ.html#Failover
  - id: client-failover
    text: NFS and SMB failovers are transparent because the endpoint IP remains the same; transparent iSCSI and NVMe over TCP failover requires client multipathing.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-AZ.html#Failover
  - id: single-az-routing
    text: Single-AZ NFS, SMB and management endpoints can be accessed using VPC peering, Direct Connect or Site-to-Site VPN without requiring Transit Gateway.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/supported-fsx-clients.html#access-saz
  - id: latency
    text: SSD storage provides sub-millisecond file-operation latency; capacity pool storage has latency of tens of milliseconds.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/performance.html#latency-fsxW
  - id: tiering
    text: FSx for ONTAP can automatically tier infrequently accessed data to a lower-cost storage tier.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/what-is-fsx-ontap.html#features-overview
  - id: snapshots-clones
    text: FSx for ONTAP supports snapshots, clones and replication.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/what-is-fsx-ontap.html#what-is-fsx-ontap
  - id: snapmirror
    text: NetApp SnapMirror schedules volume replication to or from another file system in the same Region or a different Region, as frequently as every five minutes.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/scheduled-replication.html#scheduled-replication
  - id: asynchronous
    text: FSx for ONTAP supports volume-level SnapMirror but not synchronous SnapMirror or storage virtual machine disaster recovery replication.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/scheduled-replication.html#scheduled-replication
  - id: openzfs
    text: FSx for OpenZFS supports NFS, snapshots and clones, and can move ZFS or Linux file server data to AWS.
    source: https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/what-is-fsx.html#what-is-fsx
  - id: encryption-transparent
    text: "Amazon FSx for NetApp ONTAP automatically encrypts data before writing it to the file system and decrypts it on read without application changes."
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/encryption-at-rest.html
  - id: svm-endpoints
    text: A storage virtual machine provides NFS and SMB endpoints for clients to access its volumes.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/supported-fsx-clients.html#supported-fsx-clients
  - id: mount
    text: A client in the same VPC and account can mount a volume using the storage virtual machine DNS name and the volume junction or SMB share.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/supported-fsx-clients.html#same-vpc-access
  - id: snapmirror-changes
    text: "SnapMirror also replicates from or to an on-premises ONTAP cluster. After the first full transfer it sends only changed blocks."
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/scheduled-replication.html
  - id: flexcache
    text: "A FlexCache volume is a cache of an origin volume in another file system, on AWS or on premises. It starts with metadata only and copies data when clients need it, so it is not a full copy."
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/using-flexcache.html#about-flexcache
  - id: storage-efficiency
    text: "FSx for ONTAP includes data deduplication, compression and compaction, which reduce the storage used."
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/what-is-fsx-ontap.html#features-overview
cards:
  - id: fsx-for-netapp-ontap-001
    q: When should a team choose FSx for NetApp ONTAP or FSx for OpenZFS?
    a: Choose ONTAP for NFS, SMB and iSCSI access and NetApp features. Choose OpenZFS for NFS storage with OpenZFS snapshots and clones.
    facts: [protocols, snapshots-clones, openzfs]
  - id: fsx-for-netapp-ontap-002
    q: An application needs shared SMB and NFS access to storage across Availability Zones. Which FSx for NetApp ONTAP deployment fits?
    a: Multi-AZ. It supports both protocols and synchronously replicates writes to a standby server in another Availability Zone.
    facts: [shared-volume, multi-az]
  - id: fsx-for-netapp-ontap-004
    q: What latency should a team expect from FSx for NetApp ONTAP SSD storage and capacity pool storage?
    a: SSD file operations have sub-millisecond latency; capacity pool storage has tens of milliseconds of latency.
    facts: [latency]
  - id: fsx-for-netapp-ontap-005
    q: A team needs cross-Region disaster recovery for an FSx for NetApp ONTAP volume. Which replication feature should it use?
    a: NetApp SnapMirror volume replication. It can schedule replication to a file system in another Region.
    facts: [snapmirror, asynchronous]
  - id: fsx-for-netapp-ontap-007
    q: What happens when an FSx for NetApp ONTAP Multi-AZ active file server fails?
    a: FSx automatically fails over to the standby. Failover typically completes in less than 60 seconds.
    facts: [multi-az, failover]
  - id: fsx-for-netapp-ontap-008
    q: What must an iSCSI client configure for transparent failover on FSx for NetApp ONTAP?
    a: Client-side multipathing, so the client can switch between file servers.
    facts: [client-failover]
  - id: fsx-for-netapp-ontap-011
    q: "Must an application decrypt data read from an Amazon FSx for NetApp ONTAP file system?"
    a: "No. FSx automatically decrypts file system data on read."
    facts: [encryption-transparent]
  - id: fsx-for-netapp-ontap-003
    q: How does an EC2 client in the same VPC and account mount an FSx for NetApp ONTAP volume over NFS or SMB?
    a: Use the storage virtual machine DNS name and the volume junction for NFS or the SMB share for SMB.
    facts: [svm-endpoints, mount]
  - id: fsx-for-netapp-ontap-006
    q: Does FSx for NetApp ONTAP support synchronous SnapMirror replication between Regions?
    a: No. Synchronous SnapMirror is not supported. Use scheduled volume-level replication.
    trap: true
    facts: [asynchronous, snapmirror]
  - id: fsx-for-netapp-ontap-021
    q: "An on-premises NetApp ONTAP system needs a disaster recovery copy of its volumes on AWS, with a recovery point of minutes. What fits?"
    a: "FSx for NetApp ONTAP with SnapMirror on a schedule.\nIt sends only changed blocks, as often as every five minutes. FlexCache is not a full copy, because it holds only data that clients requested."
    trap: true
    facts: [snapmirror-changes, snapmirror, flexcache]
  - id: fsx-for-netapp-ontap-022
    q: "Users in AWS read a large data set that stays on an on-premises ONTAP system. Which FSx for ONTAP feature speeds up reads without copying everything?"
    a: "A FlexCache volume.\nIt caches the data that clients read. Keep SnapMirror for a complete second copy."
    facts: [flexcache]
diagrams:
  - id: ontap-multi-az-failover
    title: Multi-AZ storage and failover
    width: 800
    height: 210
    groups:
      - { label: Availability Zone A, x: 220, y: 25, w: 230, h: 160, tone: neutral }
      - { label: Availability Zone B, x: 530, y: 25, w: 230, h: 160, tone: neutral }
    nodes:
      - { id: client, label: Client, x: 25, y: 75, w: 140, h: 72, tone: compute, icon: res-ec2-instance }
      - { id: active, label: Active server, x: 250, y: 75, w: 170, h: 72, tone: storage, icon: fsx-for-netapp-ontap }
      - { id: standby, label: Standby server, x: 560, y: 75, w: 170, h: 72, tone: storage, icon: fsx-for-netapp-ontap }
    edges:
      - { from: client, to: active, step: 1 }
      - { from: active, to: standby, step: 2 }
    steps:
      - The client accesses data through the storage virtual machine endpoint.
      - Writes are synchronously replicated to the standby in another Availability Zone; FSx fails over to it if needed.
---
Amazon FSx for NetApp ONTAP provides managed shared storage for applications that need NetApp features and multiple access protocols. A volume is an isolated container for files, directories or block storage units.

### How it works

1. Choose Single-AZ or Multi-AZ. Both use active and standby file servers. Single-AZ keeps them in one Availability Zone; Multi-AZ places them in different zones and synchronously replicates writes.
2. Create volumes for the data. A volume is an isolated container for files, directories or iSCSI storage units.
3. Use Network File System (NFS) or Server Message Block (SMB) for file access; both can access the same volume at once. Internet Small Computer Systems Interface (iSCSI) and NVMe over TCP provide block access, where clients see storage devices rather than shared files.
4. When a server fails, FSx automatically promotes the standby. NFS and SMB clients retain the endpoint IP; iSCSI and NVMe clients need multipathing, meaning multiple client paths to the servers, for transparent failover.
5. For a separate disaster recovery copy, schedule NetApp SnapMirror volume replication to another file system, including in another Region.

| Access or storage choice | Use |
|---|---|
| SSD | Sub-millisecond file-operation latency. |
| Capacity pool | Lower-cost tier with latency of tens of milliseconds. |
| SnapMirror | Scheduled volume replication to another ONTAP file system. |

### Exam cues

- If the question says an application reads encrypted FSx for ONTAP data, think transparent decryption, because FSx decrypts data as it is read.
- If the question says Windows and Linux clients need shared SMB and NFS access across zones, think Multi-AZ FSx for ONTAP, because it supports both protocols and replicates writes across zones.
- If the question says recover a volume in another Region, think SnapMirror, because it schedules cross-Region volume replication.
- If the question says replicate ONTAP volumes for recovery, think SnapMirror; if it says speed up remote reads, think FlexCache, because a cache does not hold all the data.

### Remember

- Failover typically completes in less than 60 seconds.
- SnapMirror volume replication can run every five minutes. Synchronous SnapMirror and storage virtual machine disaster recovery replication are unsupported.
- iSCSI supports file systems with up to six high-availability pairs; NVMe over TCP also requires a second- or third-generation file system.
- SnapMirror is a copy on a schedule. FlexCache is a cache filled on demand.

> **Trap:** Multi-AZ synchronous replication is within one Region. It is not synchronous cross-Region SnapMirror replication.
