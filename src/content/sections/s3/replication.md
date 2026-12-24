---
title: Replication
level: associate
order: 20
facts:
  - id: replication-async
    text: S3 Replication copies objects asynchronously between buckets in the same or different accounts.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html#replication
  - id: crr-srr
    text: "Cross-Region Replication copies objects between AWS Regions, including copies in Regions closer to geographically distributed readers to reduce access latency."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html#crr-scenario
  - id: crr-srr-srr
    text: "Same-Region Replication copies objects between buckets in one AWS Region, such as consolidating logs or keeping a copy of data in another account in the same Region."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html#srr-scenario
  - id: replication-new
    text: Live replication covers new matching objects and does not copy objects that predate the rule.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html#replication
  - id: replication-versions
    text: Both source and destination buckets must have versioning enabled.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html#replication-requirements
  - id: replication-role
    text: S3 needs an IAM role granting permission to read source versions and replicate them to the
      destination.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-perm-overview
  - id: replication-account
    text: A cross-account destination requires a bucket policy granting the source account replication
      permissions.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html#replication-requirements
  - id: replication-owner
    text: "For cross-account S3 replication, Bucket owner enforced on the destination gives that account ownership without an owner override. Otherwise, replicas retain source-object ownership unless an owner override assigns them to the destination account."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-change-owner.html#replication-change-owner
  - id: replication-delete
    text: Version-specific deletions are not replicated to the destination.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html#replication-what-is-replicated
  - id: replication-markers
    text: V2 rules with a Filter element do not replicate delete markers by default; marker replication
      can be enabled for rules without tag filters.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html#replication-what-is-replicated
  - id: replication-v1
    text: V1 rules without a Filter element replicate delete markers caused by user actions.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html#replication-what-is-replicated
  - id: replication-exclusions
    text: Live replication does not copy replicas created by another rule.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html#replication-what-is-not-replicated
  - id: replication-archive
    text: Objects stored in Glacier Flexible Retrieval, Glacier Deep Archive, and Intelligent-Tiering
      archive access tiers are not copied by live replication.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html#replication-what-is-not-replicated
  - id: replication-lifecycle
    text: Lifecycle actions and bucket-level configurations are not replicated.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html#replication-what-is-not-replicated
  - id: replication-kms-opt-in
    text: Replication of SSE-KMS and DSSE-KMS objects requires explicit opt-in and a destination KMS key
      in the destination Region.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-config-for-kms-objects.html#replication-kms-extra-config
  - id: replication-kms-permissions
    text: SSE-KMS replication requires kms:Decrypt permission on the source key.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-config-for-kms-objects.html#replication-kms-permissions
  - id: replication-kms-permissions-destination
    text: SSE-KMS replication requires kms:Encrypt permission on the destination key.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-config-for-kms-objects.html#replication-kms-permissions
  - id: replication-sse
    text: SSE-S3 and SSE-C replication do not require the SSE-KMS opt-in.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-config-for-kms-objects.html#replication-config-for-kms-objects
  - id: replication-kms-types
    text: SSE-KMS uses AWS KMS keys for server-side encryption; DSSE-KMS applies two layers of
      encryption.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-config-for-kms-objects.html#replication-config-for-kms-objects
  - id: replication-rtc
    text: S3 Replication Time Control replicates within 15 minutes for 99.9 percent of uploaded objects and enables replication metrics.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-time-control.html#replication-time-control
  - id: replication-batch-retry
    text: S3 Batch Replication uses an existing replication configuration and a manifest to retry failed objects or copy existing and previously replicated objects.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-batch-replication-batch.html#batch-replication-considerations
  - id: replication-cross-account-kms
    text: For cross-account SSE-KMS replication, use a customer managed key owned by the destination account and grant the replication role access in its key policy.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html#troubleshoot-replication-tips
  - id: replication-two-way
    text: "Synchronizing buckets that both receive writes requires two-way replication rules; a rule from one source bucket to a destination does not configure the reverse direction."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html#two-way-replication-scenario
  - id: replication-storage-class
    text: "A replication rule can choose a storage class for replicas independently of the source; without that setting, replicas use the source storage class."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-add-config.html#storage-class-configuration
  - id: replication-filter
    text: "An S3 replication rule can cover all objects or filter them by a key prefix, tags, or both; combined prefix and tag filters must all match."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-add-config.html#replication-config-optional-filter
  - id: replication-metadata
    text: "S3 Replication copies source object metadata to replicas."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html#replication-what-is-replicated
  - id: replication-tags-permission
    text: "S3 Replication needs s3:GetObjectVersionTagging to read source tags; without it the object can replicate without its tags."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-same-acctowner
  - id: replication-source-owner-access
    text: "If the source bucket account does not own an object, the object owner must grant that account READ and READ_ACP through the object ACL before S3 can replicate it."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-requirements.html
  - id: mrap-needs-crr
    text: "An S3 Multi-Region Access Point routes requests for one global endpoint to the closest active bucket; it does not copy data, so Cross-Region Replication must be configured or a read can return a 404 error."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/MultiRegionAccessPointBucketReplication.html
diagrams:
  - id: s3-cross-region-replication
    title: Cross-account replication for recovery
    width: 1000
    height: 450
    groups:
      - label: Source account / Region
        icon: group-aws-account
        x: 25
        y: 30
        w: 425
        h: 375
        tone: mgmt
      - label: Destination account / Region
        icon: group-aws-account
        x: 550
        y: 30
        w: 425
        h: 375
        tone: mgmt
    nodes:
      - id: source
        label: Source bucket
        sub: versioning enabled
        icon: res-simple-storage-service-bucket
        x: 125
        y: 105
        w: 160
        h: 86
        tone: storage
        info: A live replication rule selects new versions. Use Batch Replication for existing, failed, or
          previously replicated objects.
      - id: role
        label: IAM role
        sub: replication permissions
        icon: res-identity-access-management-role
        x: 125
        y: 285
        w: 180
        h: 86
        tone: security
        info: S3 assumes this role to read source versions and replicate them. SSE-KMS requires source key
          decrypt and destination key encrypt permissions.
      - id: dest
        label: Destination
        sub: versioning enabled
        icon: res-simple-storage-service-bucket
        x: 663
        y: 105
        w: 160
        h: 86
        tone: storage
        info: A cross-account destination bucket policy grants replication access. Bucket owner enforced
          Object Ownership makes the destination account own replicas.
    edges:
      - from: source
        to: role
        step: 1
      - from: role
        to: dest
        step: 2
    steps:
      - A new object version matches the replication rule, and S3 assumes the configured IAM role.
      - S3 copies the version asynchronously, subject to bucket and KMS permissions.
cards:
  - id: s3-006
    q: What must be configured for S3 replication between buckets in different AWS accounts?
    a: Versioning on both buckets, a source replication rule, and an IAM role S3 can assume. The
      destination bucket policy must grant replication access. CRR crosses Regions; SRR stays in one
      Region.
    facts:
      - replication-versions
      - replication-role
      - replication-account
      - crr-srr
      - crr-srr-srr
  - id: s3-008
    q: Does S3 replication copy deletions of object versions and delete markers?
    a: Version-specific deletions are not replicated. By default, V2 rules do not replicate delete markers; enable it for rules without tag filters. V1 rules replicate markers from user
      deletes. Lifecycle actions are not replicated.
    trap: true
    facts:
      - replication-delete
      - replication-markers
      - replication-v1
      - replication-lifecycle
  - id: s3-009
    q: Which objects or settings does S3 live replication leave out?
    a: Pre-existing objects, replicas from another rule, archived source objects in Glacier Flexible
      Retrieval or Deep Archive and Intelligent-Tiering archive access tiers, lifecycle actions, and
      bucket configurations.
    trap: true
    facts:
      - replication-new
      - replication-exclusions
      - replication-archive
      - replication-lifecycle
  - id: s3-010
    q: How does a team replicate SSE-KMS encrypted S3 objects across Regions?
    a: Opt in to encrypted-object replication and choose a destination Region KMS key. Give the
      role source kms:Decrypt and destination kms:Encrypt permissions.
    facts:
      - replication-kms-opt-in
      - replication-kms-permissions
      - replication-kms-permissions-destination
  - id: s3-084
    q: An S3 replication workload needs a measurable replication time target and CloudWatch metrics. What should the team enable?
    a: Enable S3 Replication Time Control. It replicates within 15 minutes for 99.9 percent of uploaded objects and enables replication metrics.
    facts:
      - replication-rtc
  - id: s3-086
    q: How can a team retry failed S3 replicas or replicate objects that existed before a rule?
    a: Run S3 Batch Replication with an existing replication configuration and a manifest.
    facts:
      - replication-batch-retry
  - id: s3-089
    q: A team replicates SSE-KMS encrypted S3 objects to another account. Which destination key should it use?
    a: Use a customer managed KMS key owned by the destination account and grant the replication role access in the key policy.
    facts:
      - replication-cross-account-kms
  - id: s3-163
    q: "Global users need faster reads of a website; separately, a copy of all data must exist in a second Region. Which feature serves which need?"
    a: "CloudFront caches content at edge locations for the reads. Cross-Region Replication keeps a full, asynchronous copy in another Region; it does not cache near users."
    facts: [replication-async, crr-srr]
  - id: s3-197
    q: "An Amazon S3 application writes new objects to buckets in two Regions and needs the writes copied to the other Region. What replication setup is needed?"
    a: "Two-way Cross-Region Replication rules, with each bucket configured as a source for the other direction."
    facts: [replication-two-way]
  - id: s3-198
    q: "An Amazon S3 source uses Standard, but its recovery replicas should use a different storage class. How should replication be configured?"
    a: "Specify the destination storage class in the replication rule. Without an override, replicas use the source storage class."
    facts: [replication-storage-class]
  - id: s3-199
    q: "Several Amazon S3 buckets hold logs in one AWS Region. Which replication option can consolidate them for processing in one bucket?"
    a: "Same-Region Replication, with rules from the source buckets to the common destination."
    facts: [crr-srr-srr]
  - id: s3-200
    q: "An Amazon S3 dataset serves readers in two distant geographic locations. How can the architecture keep a regional copy closer to each group?"
    a: "Use Cross-Region Replication to maintain copies in Regions closer to the readers."
    facts: [crr-srr]
  - id: s3-202
    q: "An Amazon S3 replication rule must copy only keys under reports/ tagged approved=yes. How should it select the objects?"
    a: "Combine the reports/ key-prefix filter and approved=yes tag filter. The object must match both."
    facts: [replication-filter]
  - id: s3-322
    q: "An S3 replica is present but its source tags are missing. Which replication role permission should be checked?"
    a: "Check s3:GetObjectVersionTagging on the source object."
    facts: [replication-tags-permission]
  - id: s3-345
    q: "Two applications in separate AWS accounts need copies of a shared Amazon S3 dataset in the same Region. Which replication option fits?"
    a: "Same-Region Replication. It can copy objects between buckets owned by different accounts in one Region."
    facts: [crr-srr-srr, replication-async]
revised:
  - date: 2026-12-17
    note: "Clarified replica ownership alternatives, source object-owner permissions and cross-account SRR use."
    cards: []
---
S3 Replication creates copies in other buckets without making the application upload each copy. It is asynchronous: the original write can finish before its replica is available.

### How it works

1. Enable versioning on both buckets. Choose Cross-Region Replication (CRR) for another Region, including copies nearer distant readers, or Same-Region Replication (SRR) for the same Region, such as consolidating logs.
2. Create a source rule selecting objects and a destination. Select all source objects or filter by prefix, tags, or both. Choose a replica storage class if it should differ from the source. Configure rules in both directions when both buckets accept writes. Give S3 an IAM role, a permission identity it can assume to read source versions and write replicas.
3. For a different destination account, grant replication access in its bucket policy. Use destination Bucket owner enforced Object Ownership when that account must own replicas.
4. For server-side encryption using KMS keys (SSE-KMS), or its dual-layer form (DSSE-KMS), explicitly enable encrypted-object replication and specify a destination-Region KMS key. Grant source decrypt and destination encrypt access.
5. S3 copies new matching versions. Configure destination lifecycle and other bucket settings separately.
6. To backfill existing objects or retry failures, run S3 Batch Replication with a manifest and an existing replication configuration.

When another account owns an object in the source bucket, obtain `READ` and `READ_ACP` from that owner through the object ACL. For replica ownership, destination Bucket owner enforced takes precedence: it makes the destination account the owner without an owner override. With ACL-based ownership, the source object owner keeps the replica unless an owner override transfers it.

### Exam cues

- If the question says source objects belong to another account and do not replicate, think the object owner grants READ and READ_ACP, because bucket ownership alone does not supply those grants.
- If the question says replicas lack source tags, think the replication role permissions, because S3 needs permission to read the source tags.
- If the question says new S3 writes need copies in another Region, think CRR, because it copies matching versions asynchronously across Regions.
- If the question says S3 replicas must survive version-specific deletes in the source, think replication, because these deletes are not propagated.
- If the question says a replication time target and CloudWatch visibility are required, think S3 Replication Time Control, because it enables replication metrics and replicates within 15 minutes for 99.9 percent of uploaded objects.
- If the question says an SSE-KMS replica must be readable in another account, think a destination-owned customer managed KMS key and key policy access for the replication role.
- If the question says copy every new object to buckets in several Regions, think S3 Replication to multiple destinations, because one source bucket can replicate to many.
- If the question says one endpoint for buckets in several Regions with the same data, think a Multi-Region Access Point plus CRR, because the access point only routes requests.

### Remember

- SRR can keep a copy of objects in a bucket owned by another account in the same Region.
- Replication is directional; buckets that both accept writes need two-way rules.
- A destination storage-class setting overrides the source class for replicas.
- Both buckets need versioning. Existing objects need Batch Replication.
- V2 delete-marker replication is off by default and cannot be enabled for tag-filtered rules. V1 rules replicate markers from user deletes.
- Lifecycle actions, bucket settings, and archived source objects are excluded.
- SSE-S3 and SSE-C do not need the SSE-KMS opt-in.

> **Trap:** A destination bucket does not automatically inherit the source lifecycle configuration. A version-specific source delete also does not remove the replica.
