---
title: Buckets, objects, and durability
level: foundational
order: 1
revised:
  - date: 2026-12-17
    note: "Clarified default owner-account access and the empty-bucket prerequisite for deletion."
    cards: []
  - date: 2026-12-17
    note: "Clarified Regional object placement and the zero-byte marker created for a console folder."
    cards: ["s3-127"]
facts:
  - id: object-storage
    text: Amazon S3 is an object storage service for storing and protecting any amount of data for uses such as data lakes, websites, mobile applications, backup and restore, archive and big data analytics.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#Welcome
  - id: object-bucket
    text: In Amazon S3 an object is a file and any metadata that describes it, and a bucket is a container for objects; each object has a key that identifies it uniquely within the bucket.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#CoreConcepts
  - id: region
    text: "An S3 bucket is created in a chosen AWS Region; its objects stay in that Region unless explicitly transferred or replicated elsewhere."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#Regions
  - id: private
    text: "S3 resources start private: the owning account root user and IAM identities in that account with the required permissions can access them; other access must be granted."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-overview.html
  - id: durability
    text: Amazon S3 is designed for 99.999999999% (11 nines) durability, and S3 Standard for 99.99% availability.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html#DataDurability
  - id: multi-az
    text: S3 Standard, S3 Intelligent-Tiering, S3 Standard-IA and the S3 Glacier storage classes store objects redundantly on multiple devices across at least three Availability Zones in a Region.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html#DataDurability
  - id: versioning
    text: S3 Versioning keeps multiple versions of an object in the same bucket, so accidentally deleted or overwritten objects can be restored.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#CoreConcepts
  - id: flat
    text: "S3 object names form a flat key space. Creating a folder in the S3 console adds an empty object whose key is the folder name followed by /; objects shown inside it share that key prefix."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-folders.html
  - id: transfer-acceleration
    text: S3 Transfer Acceleration speeds up long-distance transfers to a bucket by routing them through CloudFront edge locations.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html
  - id: multipart
    text: Multipart upload sends an object as independent parts, in any order and in parallel, which raises throughput and lets you retry only the parts that failed on an unreliable network.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html#mpuoverview
  - id: bpa-no-grant
    text: "Block Public Access settings constrain permissions granted through policies or ACLs; removing a block does not itself grant public access."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html
  - id: multi-destination
    text: "One source bucket can replicate to a single destination bucket or to multiple destination buckets, in the same Region or in different Regions."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html#replication
  - id: simple-delete-marker
    text: "Deleting without a version ID in a versioning-enabled S3 bucket creates a delete marker instead of permanently deleting the object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjects.html
  - id: deny-delete
    text: "An S3 bucket policy can explicitly deny object deletion permissions."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjects.html
  - id: object-lock
    text: "S3 Object Lock protects object versions from deletion or overwrite for a retention period."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html
  - id: event-notifications
    text: "S3 Event Notifications send messages when configured bucket events occur."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html
  - id: empty-before-delete
    text: "An S3 general purpose bucket must be emptied before deletion; for a versioned bucket, remove all object versions as well."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/delete-bucket.html#delete-empty-bucket
  - id: policy-types
    text: "Access to S3 can come from a bucket policy, a JSON resource-based policy attached to the bucket, or from an identity-based IAM policy attached to a user, group or role."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-management.html
  - id: bucket-policy-effect
    text: "A bucket policy can allow or deny requests to a bucket and its objects, for example by requester or by action."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-policies.html
  - id: bpa-levels
    text: "S3 Block Public Access can be set for a bucket, a whole account and other levels, and it limits public access that policies or ACLs would allow."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html
  - id: block-for-low-latency
    text: "Block storage gives a compute instance fast, consistent I/O with low latency."
    source: https://docs.aws.amazon.com/decision-guides/latest/storage-on-aws-how-to-choose/choosing-aws-storage-service.html
cards:
  - id: s3-112
    q: What kind of storage is Amazon S3, and what are its two main building blocks?
    a: Object storage. Data is stored as objects (a file plus metadata, identified by a key) inside buckets.
    facts: [object-storage, object-bucket]
  - id: s3-113
    q: What durability is Amazon S3 designed for?
    a: 99.999999999% (11 nines).
    facts: [durability]
  - id: s3-114
    q: How does Amazon S3 Standard protect objects against the loss of a data center?
    a: It stores objects redundantly across three or more Availability Zones within the Region.
    facts: [multi-az]
  - id: s3-115
    q: A new Amazon S3 bucket is created without any policy. Can anyone on the internet read its objects?
    a: No. Buckets and objects are private until access is explicitly granted.
    trap: true
    facts: [private]
  - id: s3-116
    q: Which use cases fit Amazon S3 object storage?
    a: Data lakes, static websites, mobile app content, backup and restore, archives and big data analytics.
    facts: [object-storage]
  - id: s3-117
    q: How can a company recover an Amazon S3 object that someone overwrote by mistake?
    a: Turn on S3 Versioning. It keeps earlier versions in the bucket, so the old version can be restored.
    facts: [versioning]
  - id: s3-126
    q: Users around the world upload large files to one Amazon S3 bucket and uploads are slow. Which S3 feature speeds them up?
    a: S3 Transfer Acceleration, which routes uploads through CloudFront edge locations.
    facts: [transfer-acceleration]
  - id: s3-127
    q: Does Amazon S3 store objects in a folder hierarchy like a file system?
    a: No. S3 uses flat object keys. A console folder is a shared key prefix; creating one adds a zero-byte object whose key ends in /.
    trap: true
    facts: [flat]
  - id: s3-136
    q: A 3 GB upload to Amazon S3 over a flaky network keeps restarting from zero. What should the client use?
    a: "Multipart upload, so only the failed parts are retried."
    facts: [multipart]
  - id: s3-195
    q: "An Amazon S3 bucket has Block Public Access turned off but no policy or ACL grants public reads. Does turning off the block make its objects public?"
    a: "No. Public reads still need an applicable policy or ACL grant."
    facts: [bpa-no-grant]
  - id: s3-111
    q: "Objects written to one S3 bucket must appear automatically in buckets in three other Regions. What provides this without custom copy code?"
    a: "S3 Replication from the source bucket to each destination bucket. One source can replicate to multiple destination buckets across Regions."
    facts:
      - multi-destination
  - id: s3-216
    q: "What does an Amazon S3 delete request without a version ID do in a versioning-enabled bucket?"
    a: "It creates a delete marker; the prior object version remains."
    facts: [simple-delete-marker]
  - id: s3-217
    q: "How can an Amazon S3 bucket policy prevent object deletion?"
    a: "Explicitly deny the applicable delete permissions."
    facts: [deny-delete]
  - id: s3-218
    q: "Which Amazon S3 feature protects object versions from deletion or overwrite for a retention period?"
    a: "S3 Object Lock."
    facts: [object-lock]
  - id: s3-219
    q: "How can an Amazon S3 bucket notify another service when a configured event occurs?"
    a: "Use S3 Event Notifications."
    facts: [event-notifications]
  - id: s3-317
    q: "An Amazon S3 application uploads an object to a bucket in one AWS Region. Does S3 automatically move that object to other Regions?"
    a: "No. Objects remain in their chosen Region unless explicitly transferred or replicated to another Region."
    facts: [region]
  - id: s3-343
    q: "Who has default access to a private Amazon S3 resource in its owning account?"
    a: "The account root user and IAM identities with the required permissions. Other access must be granted explicitly."
    facts: [private]
  - id: s3-426
    q: "Which two kinds of policy can grant access to an Amazon S3 bucket?"
    a: "A bucket policy, attached to the bucket, and an IAM policy, attached to a user, group or role."
    facts: [policy-types, bucket-policy-effect]
  - id: s3-427
    q: "At which levels can S3 Block Public Access be turned on?"
    a: "For one bucket, or for a whole account.\nIt limits public access even when a policy or ACL would allow it."
    facts: [bpa-levels]
  - id: s3-428
    q: "Which kind of AWS storage fits data that an application changes all the time and must read with very low latency?"
    a: "Block storage, such as Amazon EBS.\nAmazon S3 stores whole objects and suits files, backups and data lakes better."
    facts: [block-for-low-latency, object-storage]
---
Amazon S3 stores data as objects in buckets. It is built for any amount of data with very high durability, so it is the default place on AWS for files, backups, data lakes and static website content.

### How it works

1. Create a bucket in a Region. Objects stay there unless you explicitly transfer or replicate them to another Region.
2. Upload objects. Each one is a file plus metadata, identified by a key. Console folders group shared key prefixes; creating a folder adds a zero-byte object with a key ending in `/`.
3. S3 stores each object across at least three Availability Zones in most storage classes.
4. Grant access explicitly with policies; everything starts private.

| Storage type | AWS example | Holds |
|---|---|---|
| Object | Amazon S3 | Files plus metadata, accessed over HTTP by key |
| Block | Amazon EBS, instance store | Volumes attached to an instance |
| File | Amazon EFS, Amazon FSx | Shared file systems mounted over a network |

Empty a general purpose bucket before deleting it. For a versioned bucket, this includes removing every object version.

### Exam cues

- If the question says S3 rejects bucket deletion because objects remain, think empty the bucket, because deletion requires an empty bucket.
- If the question says react to bucket events, think S3 Event Notifications, because S3 sends messages for configured events.
- If the question says retain an object version against deletion or overwrite, think S3 Object Lock, because it enforces retention.
- If the question says prevent object deletion, think an explicit deny in the S3 bucket policy, because it restricts delete permissions.
- If the question says delete an S3 object without a version ID, think delete marker, because versioning preserves the prior version.
- If the question says store unlimited files, backups or static web content, think Amazon S3.
- If the question says highest durability, think S3's 11 nines.

### Remember

- S3 resources start private; IAM identities still need permission, even in the owning account.
- Durability: 99.999999999%. S3 Standard availability: 99.99%.
- Objects live in buckets; buckets live in a Region.

> **Trap:** S3 is not a disk you mount on an instance. For a boot or database volume use block storage (Amazon EBS); for a shared file system use Amazon EFS or Amazon FSx.
