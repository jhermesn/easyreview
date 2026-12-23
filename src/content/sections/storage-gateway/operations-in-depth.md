---
title: Uploads, cache and volume limits
level: professional
order: 30
facts:
  - id: notify-scope
    text: NotifyWhenUploaded requests an EventBridge notification after all files written to a file
      share up to the request time have uploaded to S3.
    source: https://docs.aws.amazon.com/storagegateway/latest/APIReference/API_NotifyWhenUploaded.html
  - id: notify-async
    text: NotifyWhenUploaded returns a NotificationId and does not wait synchronously for file upload
      completion.
    source: https://docs.aws.amazon.com/storagegateway/latest/APIReference/API_NotifyWhenUploaded.html
  - id: notify-targets
    text: EventBridge can route the upload completion notification to targets such as SNS or Lambda.
    source: https://docs.aws.amazon.com/storagegateway/latest/APIReference/API_NotifyWhenUploaded.html
  - id: refresh-inventory
    text: RefreshCache updates the cached inventory of S3 objects after changes outside the gateway; it
      does not import file contents into local cache storage.
    source: https://docs.aws.amazon.com/filegateway/latest/files3/refresh-cache.html
  - id: ttl-refresh
    text: TTL-based cache refresh runs when a directory is accessed after its time to live has expired;
      it is non-recursive and blocks that directory access while refreshing.
    source: https://docs.aws.amazon.com/filegateway/latest/files3/refresh-cache.html
  - id: upload-notification
    text: NotificationPolicy requests individual file upload notifications, whereas NotifyWhenUploaded
      tracks a working file set.
    source: https://docs.aws.amazon.com/filegateway/latest/files3/monitoring-file-gateway.html#get-notification
  - id: cached-limit
    text: Cached volumes support 1 GiB to 32 TiB per volume and up to 32 volumes per gateway.
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/StorageGatewayConcepts.html#storage-gateway-cached-concepts
  - id: stored-limit
    text: Stored volumes support 1 GiB to 16 TiB per volume and up to 32 volumes per gateway.
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/StorageGatewayConcepts.html#storage-gateway-stored-volume-concepts
  - id: refresh-complete
    text: "S3 File Gateway RefreshCache starts an asynchronous refresh; a completion notification indicates when it finishes."
    source: https://docs.aws.amazon.com/storagegateway/latest/APIReference/API_RefreshCache.html
  - id: tape-limits
    text: "Virtual tapes range from 100 GiB to 15 TiB, and one Tape Gateway holds at most 1,500 of them, up to 1 PiB altogether."
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/resource-gateway-limits.html
  - id: volume-totals
    text: "The volumes of one gateway can total 1,024 TiB when cached and 512 TiB when stored."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/resource-gateway-limits.html
  - id: tape-archive-limit
    text: "The Tape Gateway archive has no limit on the number or total size of tapes; the 1,500 tapes and 1 PiB quotas apply only to tapes assigned to a gateway."
    source: https://docs.aws.amazon.com/storagegateway/latest/tgw/resource-gateway-limits.html
cards:
  - id: storage-gateway-005
    q: A workflow must run only after an AWS S3 File Gateway working file set reaches S3. What should it
      use?
    a: Call NotifyWhenUploaded after writing the file set and handle the later EventBridge completion
      notification. The API response itself is not upload completion.
    facts:
      - notify-scope
      - notify-async
      - notify-targets
  - id: storage-gateway-006
    q: An application writes objects directly into the S3 bucket backing an S3 File Gateway share. How
      should the gateway discover those changes?
    a: Refresh the cached inventory with RefreshCache, or configure TTL-based refresh for directory
      access. Refreshing inventory does not preload file contents.
    facts:
      - refresh-inventory
      - ttl-refresh
  - id: storage-gateway-007
    q: Does AWS S3 File Gateway TTL-based cache refresh scan every directory periodically?
    a: No. It refreshes only the directory accessed after its TTL expires, without recursively
      refreshing subdirectories. Access waits for the refresh.
    trap: true
    facts:
      - ttl-refresh
  - id: storage-gateway-008
    q: How do NotificationPolicy and NotifyWhenUploaded differ in AWS S3 File Gateway?
    a: NotificationPolicy requests a notification for each completed file upload. NotifyWhenUploaded
      requests completion for all files written to the share up to the request time.
    facts:
      - upload-notification
      - notify-scope
  - id: storage-gateway-014
    q: What are the per-volume size ranges for AWS Volume Gateway cached and stored volumes?
    a: "Cached: 1 GiB to 32 TiB. Stored: 1 GiB to 16 TiB. Each mode supports up to 32 volumes per
      gateway."
    facts:
      - cached-limit
      - stored-limit
  - id: storage-gateway-018
    q: "Does a successful AWS Storage Gateway RefreshCache response mean the S3 File Gateway refresh has completed?"
    a: "No. The call starts the refresh. Use the completion notification to tell when it finishes."
    facts: [refresh-complete]
  - id: storage-gateway-013
    q: "For Tape Gateway in AWS Storage Gateway, what is the size range per virtual tape and the maximum tape count and total tape capacity per gateway?"
    a: "One gateway holds at most 1,500 virtual tapes and 1 PiB in total, so a larger archive needs more gateways. Each tape is 100 GiB to 15 TiB."
    facts: [tape-limits]
  - id: storage-gateway-039
    q: "An on-premises application needs 700 TiB of iSCSI storage from AWS Volume Gateway. Can one gateway serve it, and in which mode?"
    a: "Yes, with cached volumes, which go up to 1,024 TiB per gateway.\nStored volumes stop at 512 TiB per gateway."
    facts: [volume-totals, cached-limit, stored-limit]
  - id: storage-gateway-040
    q: "An AWS Tape Gateway library holds close to 1,500 virtual tapes. Is a second gateway the only way to keep adding tapes?"
    a: "No. Eject tapes to the archive, which has no limit on number or size.\nOnly tapes assigned to the gateway count toward 1,500 tapes and 1 PiB."
    trap: true
    facts: [tape-archive-limit, tape-limits]
revised:
  - date: 2026-11-23
    note: The card now covers virtual tape limits.
    cards: [storage-gateway-013]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [storage-gateway-013]
---
S3 File Gateway upload notifications and cache refreshes help coordinate file workflows with S3. Volume Gateway limits determine the size and number of volumes available in each mode.

### How it works

1. After writing a working file set to a share, call `NotifyWhenUploaded`. The response returns a notification ID without waiting for the uploads to finish.
2. Once all files written to the share up to the request time have reached S3, EventBridge sends a completion notification. It can route the event to SNS or Lambda.
3. For changes made directly in S3, use `RefreshCache` to update the gateway's cached object inventory. This does not load file contents into the local cache.
4. Alternatively, configure a time to live (TTL) for cache refresh. After it expires, access to a directory triggers a refresh of that directory and waits until the refresh finishes. The refresh does not include subdirectories.

### Exam cues

- If the question says check whether an S3 File Gateway refresh has finished, think refresh completion notification, because a successful API response only starts the operation.
- If the question says a workflow must wait for a working file set to reach S3, think `NotifyWhenUploaded` and the EventBridge completion notification, because the API response does not wait for the uploads.
- If the question says each file upload needs its own notification, think `NotificationPolicy`, because it reports individual uploads rather than a working file set.
- If the question says objects changed outside the gateway are missing from a share, think `RefreshCache` or TTL-based refresh, because they update the cached inventory.

### Remember

- Cached volumes: 1 GiB to 32 TiB per volume, up to 32 volumes per gateway.
- Stored volumes: 1 GiB to 16 TiB per volume, up to 32 volumes per gateway.
- Total per gateway: 1,024 TiB cached, 512 TiB stored.
- Tapes: 1,500 and 1 PiB per gateway, no limit in the archive.

> **Trap:** A `NotifyWhenUploaded` response is not upload completion. Wait for the EventBridge notification. TTL refresh also does not scan every directory: it refreshes only an accessed directory after its TTL expires, and access waits for the refresh.
