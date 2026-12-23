---
title: File gateways
level: associate
order: 10
facts:
  - id: file-protocols
    text: S3 File Gateway exposes S3 objects as files through Network File System (NFS) or Server
      Message Block (SMB) shares.
    source: https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html
  - id: file-object-mapping
    text: A file maps to an S3 object and its file path maps to the object key; gateway changes are
      uploaded asynchronously.
    source: https://docs.aws.amazon.com/filegateway/latest/files3/file-gateway-concepts.html
  - id: local-cache
    text: S3 File Gateway keeps recently accessed data in a local cache for low-latency access.
    source: https://docs.aws.amazon.com/filegateway/latest/files3/file-gateway-concepts.html
  - id: deployment
    text: S3 File Gateway can run as an on-premises virtual appliance or as an EC2 image.
    source: https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html
  - id: s3-access
    text: S3 File Gateway data is directly accessible through S3 and can use S3 versioning, replication
      and lifecycle management.
    source: https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html
  - id: fsx-availability
    text: FSx File Gateway closed to new customers in October 2024; existing customers can continue
      using it.
    source: https://docs.aws.amazon.com/filegateway/latest/filefsxw/DocumentHistory.html
  - id: smb-ad
    text: "An S3 File Gateway SMB file share authenticates users with Microsoft Active Directory (on-premises or AWS Managed Microsoft AD) after the gateway joins the domain, or with guest access."
    source: https://docs.aws.amazon.com/filegateway/latest/files3/CreatingAnSMBFileShare.html#CreatingAnSMBFileShare
  - id: private-endpoints
    text: "S3 File Gateway can use private VPC endpoints for its AWS connections and data transfers without requiring public internet access."
    source: https://docs.aws.amazon.com/filegateway/latest/files3/Requirements.html#allow-firewall-gateway-access
  - id: hardware-end
    text: "AWS stopped offering the Storage Gateway Hardware Appliance on May 12, 2025; existing appliances receive support until May 2028."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/appliance-quick-start.html
  - id: managed-appliance
    text: "AWS advises against changing the Storage Gateway appliance installation or software yourself: treat it as a managed virtual machine that updates through its own mechanism."
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/MaintenanceManagingUpdate-common.html#MaintenanceManagingUpdate-common
  - id: cache-eviction
    text: "S3 File Gateway evicts cached data using a least recently used algorithm."
    source: https://docs.aws.amazon.com/filegateway/latest/files3/decide-local-disks-and-sizes.html
  - id: glacier-restore
    text: "An S3 File Gateway client can read an object in S3 Glacier Flexible Retrieval after the object is restored."
    source: https://docs.aws.amazon.com/filegateway/latest/files3/troubleshooting-file-gateway-issues.html
  - id: one-writer
    text: "When several gateways or file shares write to the same S3 bucket, the results can be unpredictable. AWS advises one writing file share per bucket, enforced with a bucket policy, or a separate prefix for each share."
    source: https://docs.aws.amazon.com/filegateway/latest/files3/best-practices.html
  - id: share-class
    text: "An S3 File Gateway file share has a storage class setting for its objects: S3 Standard, Standard-IA, One Zone-IA or Intelligent-Tiering. An S3 Lifecycle policy can later move them to Glacier Flexible Retrieval."
    source: https://docs.aws.amazon.com/filegateway/latest/files3/storage-classes.html
cards:
  - id: storage-gateway-004
    q: An on-premises application must keep using SMB while AWS applications read its files as S3
      objects. Which Storage Gateway type fits?
    a: S3 File Gateway. It maps files to S3 objects and retains recently accessed data locally. Uploads
      happen asynchronously.
    facts:
      - file-protocols
      - file-object-mapping
      - local-cache
      - s3-access
  - id: storage-gateway-009
    q: "How does S3 File Gateway map a file path to Amazon S3?"
    a: "The file becomes an S3 object, and its path becomes the object key."
    facts: [file-object-mapping]
  - id: storage-gateway-015
    q: "Windows users must reach an S3 File Gateway share with their corporate logins. What is required?"
    a: "An SMB file share with Active Directory authentication, with the gateway joined to the domain."
    facts: [smb-ad]
  - id: storage-gateway-017
    q: "An on-premises S3 File Gateway must connect to AWS and transfer data without public internet access. Which service connectivity option fits?"
    a: "Private VPC endpoints configured for the gateway's AWS connections and data transfers."
    facts: [private-endpoints]
  - id: storage-gateway-019
    q: "An on-premises application needs NFS or SMB file access to data stored in Amazon S3. Which AWS Storage Gateway option fits?"
    a: "Use S3 File Gateway. It exposes S3 objects through NFS or SMB file shares and can run as an on-premises virtual appliance."
    facts: [file-protocols, deployment]
  - id: storage-gateway-020
    q: "A team runs an AWS Storage Gateway as an on-premises virtual machine and wants to customize it with extra software. What does AWS advise?"
    a: "Do not change the appliance software. Treat it as a managed virtual machine that updates through the gateway's own update mechanism."
    facts: [managed-appliance]
  - id: storage-gateway-021
    q: "Does the size of an S3 File Gateway cache guarantee that files stay cached for a fixed time?"
    a: "No. The gateway evicts cached data using a least recently used algorithm."
    facts: [cache-eviction]
  - id: storage-gateway-031
    q: "How can an S3 File Gateway client read an object moved to S3 Glacier Flexible Retrieval?"
    a: "Restore the object first, then read it through the file share."
    facts: [glacier-restore]
  - id: storage-gateway-041
    q: "Two offices each run an S3 File Gateway with a share on the same bucket, and users in both edit the same files. Changes get lost. What is the correct design?"
    a: "Let only one share write to those objects, and make the other share read-only.\nIf both must write, give each share its own prefix. Shares do not coordinate their writes."
    trap: true
    facts: [one-writer]
  - id: storage-gateway-042
    q: "Files written through an S3 File Gateway should start in Standard-IA and move to Glacier Flexible Retrieval later. Which two settings do this?"
    a: "The storage class of the file share for new objects, and an S3 Lifecycle rule on the bucket for the later move."
    facts: [share-class]
diagrams:
  - id: storage-file-upload
    title: Files become asynchronously uploaded S3 objects
    width: 800
    height: 190
    nodes:
      - id: client
        label: NFS or SMB client
        icon: res-server
        tone: neutral
        x: 30
        y: 60
        w: 210
        h: 86
      - id: gateway
        label: File Gateway
        icon: storage-gateway
        tone: storage
        x: 295
        y: 60
        w: 210
        h: 86
      - id: s3
        label: S3 objects
        icon: simple-storage-service
        tone: storage
        x: 560
        y: 60
        w: 210
        h: 86
    edges:
      - from: client
        to: gateway
        step: 1
      - from: gateway
        to: s3
        step: 2
    steps:
      - Write files
      - Upload asynchronously

revised:
  - date: 2026-11-23
    note: The card now covers file path to object key mapping.
    cards: [storage-gateway-009]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [storage-gateway-020]
  - date: 2026-12-11
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [storage-gateway-019]
---
S3 File Gateway lets existing applications use shared files while storing their data as S3 objects. Network File System (NFS) and Server Message Block (SMB) are protocols for accessing files over a network. Think of the gateway as a file interface backed by an S3 bucket.

### How it works

1. Deploy and activate the gateway as a virtual appliance on premises or an EC2 image. Associate a file share with an S3 bucket.
2. Clients access the NFS or SMB share. Each file becomes an S3 object, and its path becomes the object key, the object's name within the bucket.
3. The gateway uploads changes asynchronously, after the local file operation. A local cache keeps recently accessed data nearby.
4. For an SMB share, join the gateway to the domain to authenticate users with Microsoft Active Directory, or use guest access.

### Exam cues

- If the question says a file share cannot read an archived object, think restore the object, because Glacier Flexible Retrieval objects require restoration.

- If the question says install software inside a Storage Gateway appliance, think the managed update mechanism, because other changes can cause malfunction.
- If the question says cache size guarantees a fixed retention period, think least recently used eviction, because cached data can be removed as the workload changes.
- If the question says retain NFS or SMB access while storing accessible S3 objects, think S3 File Gateway, because it maps files to objects.
- If the question says Windows users need corporate logins for an SMB share, think Active Directory authentication, because the gateway can join the domain.
- If the question says two sites write to one bucket through file gateways, think one writer or a prefix per share, because simultaneous writes give unpredictable results.
- If the question says block volumes or virtual tape library, think Volume Gateway or Tape Gateway, because both expose iSCSI interfaces.

### Remember
- The Storage Gateway Hardware Appliance stopped being offered on May 12, 2025; existing appliances are supported until May 2028.
- Private VPC endpoints allow gateway connections and data transfers to AWS without public internet access.
- S3 data can use versioning, replication and lifecycle management.
- FSx File Gateway closed to new customers in October 2024. Existing customers can continue using it.

> **Trap:** FSx File Gateway is closed to new customers, although existing customers can continue using it.
