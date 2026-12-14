---
title: Cache and Volume Operations
level: associate
order: 40
facts:
  - id: empty-cache-replacement
    text: "An S3 File Gateway replacement can use an empty cache after pending writes are uploaded."
    source: https://docs.aws.amazon.com/filegateway/latest/files3/migrate-data.html
  - id: cache-disk-change
    text: "Removing or resizing an allocated gateway cache disk can take the gateway offline."
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/troubleshooting-gateway-offline.html
  - id: stored-volume-recover
    text: "An irrecoverable stored volume can be recreated using its original local disk and the Preserve existing data option."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/troubleshoot-volume-issues.html
  - id: upload-ebs-remove
    text: "Shut down an EC2-hosted gateway before detaching an EBS volume allocated to its upload buffer."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/GatewayInstanceStorage-common.html
  - id: expand-snapshot
    text: "A Storage Gateway volume can be expanded by creating a snapshot and using it to create a larger volume."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/volume-size-increase.html
  - id: expand-cached-clone
    text: "A cached Volume Gateway volume can be cloned into a larger new volume."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/volume-size-increase.html
  - id: cache-hit
    text: "CacheHitPercent measures the percentage of read requests served from the gateway cache."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/PerfCache-common.html
  - id: cache-used
    text: "CachePercentUsed measures the percentage of allocated gateway cache storage in use."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/PerfCache-common.html
cards:
  - id: storage-gateway-035
    q: "How can an S3 File Gateway be replaced with a fresh cache?"
    a: "Stop writes, wait for pending uploads, and set up a replacement with an empty cache."
    facts: [empty-cache-replacement]

  - id: storage-gateway-022
    q: "Should an allocated Storage Gateway cache disk be resized to reduce cache capacity?"
    a: "No. Resizing or removing it can take the gateway offline."
    facts: [cache-disk-change]
  - id: storage-gateway-025
    q: "How can data on an irrecoverable Storage Gateway stored volume be recovered from its local disk?"
    a: "Create a new volume from the original disk and select Preserve existing data."
    facts: [stored-volume-recover]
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
  - id: storage-gateway-033
    q: "What do Storage Gateway CacheHitPercent and CachePercentUsed measure?"
    a: "Read requests served from cache and the share of cache storage in use, respectively."
    facts: [cache-hit, cache-used]
---
Storage Gateway cache and volume operations help manage gateway replacement, storage capacity and recovery. The right procedure depends on whether the disk holds cache, an upload buffer or a stored volume.

### How it works

1. To replace an S3 File Gateway with an empty cache, wait for pending writes to upload before setting up the replacement.
2. To recover an irrecoverable stored volume, create a volume using the original local disk and select Preserve existing data.
3. To expand a volume, create a snapshot and use it to create a larger volume. A cached volume can also be cloned into a larger new volume.
4. Before detaching an EBS volume allocated to the upload buffer of an EC2-hosted gateway, shut down the gateway.

### Exam cues

- If the question says replace an S3 File Gateway with a fresh cache, think upload pending writes first, because the replacement can start with an empty cache.
- If the question says recover an irrecoverable stored volume from its local disk, think Preserve existing data, because the original disk can be used to recreate the volume.
- If the question says expand a cached volume without a snapshot, think clone it into a larger volume, because cached volumes support cloning.
- If the question says detach an EBS upload buffer volume from an EC2-hosted gateway, think shut down the gateway first, because that is required before detaching it.

### Remember

- `CacheHitPercent` is the percentage of read requests served from the gateway cache.
- `CachePercentUsed` is the percentage of allocated gateway cache storage in use.
- Removing or resizing an allocated cache disk can take the gateway offline.

> **Trap:** Cache hit percentage measures reads served from cache, not how much cache storage is in use.
