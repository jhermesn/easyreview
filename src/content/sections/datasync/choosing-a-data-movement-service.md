---
title: Choosing a data movement service
level: professional
order: 30
facts:
  - id: timeline
    text: "The minimum transfer time is the data in bits divided by the bandwidth times utilization; 100 TB over 1 Gbps at 80% around the clock takes about 11.6 days before real-world delays."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/datasync-large-migration-timelines.html
  - id: terminal
    text: "At AWS Data Transfer Terminal you reserve a slot at an AWS facility and upload with your own storage devices; it is available only to Enterprise Support customers."
    source: https://docs.aws.amazon.com/datatransferterminal/latest/userguide/what-is-dtt.html
  - id: snowball-closed
    text: "Only existing customers can use AWS Snowball Edge since November 7, 2025."
    source: https://docs.aws.amazon.com/snowball/latest/developer-guide/doc-history.html#doc-history
  - id: dx-lead
    text: "For a dedicated Direct Connect connection, AWS can take up to 72 business hours to provision a port, and a cross connect must then be ordered, often through a partner."
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/dedicated_connection.html
  - id: datasync
    text: "A DataSync task copies files or objects from a source location to a destination location, once or on a schedule."
    source: https://docs.aws.amazon.com/datasync/latest/userguide/how-datasync-transfer-works.html#how-datasync-transfers
  - id: gateway
    text: "Storage Gateway connects an on-premises software appliance to cloud storage, so on-premises environments work with AWS storage."
    source: https://docs.aws.amazon.com/storagegateway/latest/userguide/WhatIsStorageGateway.html
  - id: transfer-family
    text: "Transfer Family is a managed service for file transfers over SFTP, FTPS, FTP, AS2 and browsers into and out of AWS storage."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html
  - id: dms
    text: "AWS DMS migrates data stores, as a one-time migration or with ongoing changes replicated."
    source: https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html
  - id: replication
    text: "S3 Replication copies objects between S3 buckets automatically and asynchronously."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html
  - id: snapmirror
    text: "SnapMirror replicates volumes between FSx for NetApp ONTAP file systems on a schedule."
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/scheduled-replication.html
  - id: refresh
    text: "When objects change in S3 outside an S3 File Gateway, the file share's object cache must be refreshed, on demand or by a time to live setting."
    source: https://docs.aws.amazon.com/filegateway/latest/files3/refresh-cache.html
cards:
  - id: datasync-019
    q: "A team must move 100 TB to AWS with AWS DataSync over a 1 Gbps link, about 80% usable, within one week. Is that feasible?"
    a: "No. It needs about 11.6 days at best.\nAdd bandwidth, move less now, or carry the data to AWS."
    trap: true
    facts: [timeline]
  - id: datasync-020
    q: "A new AWS customer with Enterprise Support has too much data for its link and owns portable storage. Which physical option fits?"
    a: "**AWS Data Transfer Terminal**.\nReserve a slot and upload with your own devices. Snowball Edge is closed to new customers."
    facts: [terminal, snowball-closed]
  - id: datasync-021
    q: "Data must start moving this week, and there is no AWS Direct Connect yet. Should the DataSync migration wait for one?"
    a: "No. Start over the existing internet link or a VPN.\nA dedicated connection needs a port from AWS and then a cross connect."
    facts: [dx-lead, datasync]
  - id: datasync-022
    q: "On-premises applications must keep reading and writing files locally while the data is stored in AWS. Is AWS DataSync enough?"
    a: "No. Use **Storage Gateway**.\nDataSync copies data; a gateway is what applications keep using."
    trap: true
    facts: [gateway, datasync]
  - id: datasync-023
    q: "Business partners already send files with SFTP and AS2, and the files must land in AWS without changing their tools. Which service fits?"
    a: "**AWS Transfer Family**.\nIt accepts those protocols as a managed service."
    facts: [transfer-family]
  - id: datasync-024
    q: "A company must move an on-premises database to AWS and keep applying row changes until cutover. Is AWS DataSync the tool?"
    a: "No. Use **AWS DMS**, which can replicate ongoing changes.\nDataSync copies files and objects."
    trap: true
    facts: [dms, datasync]
  - id: datasync-025
    q: "New objects in one S3 bucket must be copied continuously to another bucket. Should a team schedule DataSync for it?"
    a: "Usually not. Use **S3 Replication**.\nIt copies automatically, while a DataSync schedule waits for the next run."
    facts: [replication, datasync]
  - id: datasync-026
    q: "Volumes on one FSx for NetApp ONTAP file system must be replicated to another. Which ONTAP-native feature fits, rather than a file copy job?"
    a: "**SnapMirror**.\nIt replicates volumes on a schedule."
    facts: [snapmirror]
  - id: datasync-027
    q: "A DataSync task writes objects straight to S3, but users of an S3 File Gateway share do not see them. What is missing?"
    a: "A refresh of the share's object cache.\nRun it on demand or set a time to live."
    facts: [refresh]
  - id: datasync-028
    q: "Two sites edit the same files, and a team proposes two DataSync tasks in opposite directions. What design rule keeps edits from colliding?"
    a: "Give each folder **one writing side**.\nThe two tasks are separate one-way copies."
    trap: true
    facts: [datasync]
---
AWS has several ways to move data. Pick by what moves (files, objects, rows), who drives it (a copy job, an application, a partner) and how long the network would need.

### How it works

1. Estimate the time: terabytes times 8,000, divided by usable gigabits per second, gives seconds.
2. If it misses the deadline, add bandwidth or carry the data.
3. Then match the service to the access pattern.

| Need | Option |
|---|---|
| Scheduled file or object copy | DataSync |
| On-premises apps keep using the storage | Storage Gateway |
| Partners push or pull files | Transfer Family |
| Database rows with ongoing changes | AWS DMS |
| Bucket to bucket | S3 Replication |
| ONTAP to ONTAP | SnapMirror |
| Link too slow | Data Transfer Terminal |

### Exam cues

- If the question says the deadline is shorter than the transfer time, think more bandwidth or a physical transfer, because tuning cannot beat the link.
- If the question says time is short and Direct Connect is not in place, think internet or VPN first, because a connection has provisioning steps.
- If the question says files missing from a gateway share after a direct upload, think cache refresh, because the gateway does not see changes made directly in S3 until its cache is refreshed.

### Remember

- 100 TB at 1 Gbps and 80%: about 12 days.
- Snowball Edge: existing customers only since November 7, 2025.
- Data Transfer Terminal: reservation and Enterprise Support.
- DataSync tasks have a source and a destination.

> **Trap:** A copy service is not a sync of two writers. Decide which side owns each set of files.
