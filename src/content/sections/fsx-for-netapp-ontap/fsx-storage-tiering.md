---
title: Storage tiering in FSx for NetApp ONTAP
level: professional
order: 30
facts:
  - id: policies
    text: Each ONTAP volume has a tiering policy, None, Snapshot Only, Auto or All, that decides what moves from SSD to the capacity pool; Auto and Snapshot Only use a cooling period of 2 to 183 days.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/volume-storage-capacity.html
  - id: policy-scope
    text: "Auto tiers cold user data and snapshots, Snapshot Only tiers only snapshot data, All marks all data as cold, and None keeps the whole volume on SSD."
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/volume-storage-capacity.html
  - id: reads
    text: With Auto, random reads bring cold blocks back to SSD while sequential reads leave them in the capacity pool; with All, read blocks stay cold.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/volume-storage-capacity.html
  - id: retrieval
    text: A cloud retrieval policy, Default, Never, On-read or Promote, can override when tiered data returns to SSD.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/volume-storage-capacity.html
  - id: all-write
    text: Data written to a volume with the All policy still lands on SSD first and is tiered to the capacity pool by a background process.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/volume-storage-capacity.html
  - id: thresholds
    text: AWS recommends keeping SSD use at or below 80 percent. At 50 percent or less, Auto and Snapshot Only volumes do not tier, and at 90 percent or more their reads no longer bring data back to SSD.
    source: https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/volume-storage-capacity.html
  - id: pool-cost
    text: Capacity pool storage is billed for the space used, plus charges per read and write request.
    source: https://aws.amazon.com/fsx/netapp-ontap/pricing/
  - id: datasync
    text: AWS DataSync can transfer data between FSx file systems and Amazon S3, including Glacier storage classes.
    source: https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html
cards:
  - id: fsx-for-netapp-ontap-012
    q: An FSx for NetApp ONTAP volume holds archive data that should go to the capacity pool at once and stay there when read. Which tiering policy fits?
    a: "All.\nData is marked cold, and reads do not move it back to SSD. New writes still pass through SSD."
    facts: [policies, reads, all-write]
  - id: fsx-for-netapp-ontap-013
    q: An FSx for NetApp ONTAP team wants only snapshot data moved off SSD, with user files kept there. Which policy fits?
    a: "Snapshot Only."
    facts: [policies, policy-scope]
  - id: fsx-for-netapp-ontap-014
    q: A nightly antivirus scan reads an FSx for NetApp ONTAP volume that uses the Auto policy. Will the scan pull all cold data back to SSD?
    a: "No. Sequential reads leave cold blocks in the capacity pool.\nRequest charges for reading them still matter."
    trap: true
    facts: [reads, pool-cost]
  - id: fsx-for-netapp-ontap-015
    q: An FSx for NetApp ONTAP job runs monthly over data in the capacity pool and needs SSD speed while it runs. Which setting helps?
    a: "The Promote cloud retrieval policy.\nIt marks pool data to return to SSD at the next tiering scan."
    facts: [retrieval]
  - id: fsx-for-netapp-ontap-016
    q: An FSx for NetApp ONTAP file system shows SSD use above 90 percent. Why might reads stop becoming faster for tiered data?
    a: "At that level cold data is no longer moved back to SSD for Auto and Snapshot Only volumes.\nAdd SSD capacity and stay at or below 80 percent."
    facts: [thresholds]
  - id: fsx-for-netapp-ontap-020
    q: Files on an FSx for NetApp ONTAP file system are rarely read and do not need file access anymore. How can they move to cheaper S3 archive classes?
    a: "Transfer them with AWS DataSync.\nThe price is that applications then use S3 and not the file share."
    facts: [datasync]
---
Tiering keeps active data on fast storage and moves cold data to cheaper storage inside the same file system, so paths and mounts stay the same. In FSx for NetApp ONTAP the fast tier is SSD and the cheaper one is the capacity pool.

### How it works

1. New ONTAP data lands on the SSD tier.
2. A volume policy and cooling period mark data cold, and it moves to the capacity pool.
3. Reads may bring it back, depending on the policy.
4. Watch SSD use, because it changes how tiering behaves.

| Tiering policy | Moves to the capacity pool | Choose it when |
|---|---|---|
| Auto | Cold user data and snapshots | Part of the data goes cold over time |
| Snapshot Only | Snapshot data | User files must stay on SSD |
| All | All data, marked cold at once | Archives and copies that are rarely read |
| None | Nothing | All data needs SSD |

### Exam cues

- If the question says cold data on ONTAP with the same access path, think tiering policy, because data moves without changing paths.
- If the question says steady low latency for all data, think SSD storage rather than tiering.
- If the question says archive outside the file system, think DataSync to S3, because it is cheaper but changes how data is accessed.

### Remember

- Auto and Snapshot Only cooling: 2 to 183 days.
- Keep ONTAP SSD use at or below 80 percent.
- Capacity pool: storage plus request charges.

> **Trap:** `All` sends data to the capacity pool but writes still land on SSD first, so SSD space is still needed.
