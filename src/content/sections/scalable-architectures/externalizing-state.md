---
title: Moving state out of a stateful application
level: professional
order: 20
facts:
  - id: cache-durability
    text: ElastiCache for Valkey node-based clusters can enable durability through a Multi-AZ transactional log. Synchronous writes are designed for zero data loss, and asynchronous writes persist after the client gets the response.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/durability.html#durability
  - id: memorydb
    text: MemoryDB is a durable in-memory database that stores data across Availability Zones in a transactional log.
    source: https://docs.aws.amazon.com/memorydb/latest/devguide/what-is-memorydb.html
  - id: ttl
    text: DynamoDB TTL removes expired items in the background, typically within a few days, so expired items can still exist after their expiry time.
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html
  - id: revocation
    text: A revoked Cognito token still passes a library that only checks its signature and expiry.
    source: https://docs.aws.amazon.com/cognito/latest/developerguide/token-revocation.html
  - id: presigned
    text: A presigned URL gives time-limited upload or download access to an S3 object without giving the caller AWS credentials, and can be used repeatedly until it expires.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
  - id: efs
    text: Amazon EFS is a shared NFS file system with file locking, reachable from EC2, containers and Lambda. Windows based EC2 instances are not supported.
    source: https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html
  - id: fsx-smb
    text: FSx for Windows File Server provides shared file storage over the SMB protocol.
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html
  - id: claim-check
    text: The SQS Extended Client Library stores a payload of up to 2 GB in S3 and passes a reference through the queue.
    source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-managing-large-messages.html
  - id: lifecycle
    text: S3 Lifecycle expiration actions delete expired objects for you.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html
  - id: lock-client
    text: The DynamoDB Lock Client, a Java library, builds distributed locks and leader election on conditional writes, with leases that the holder renews by heartbeat.
    source: https://aws.amazon.com/blogs/database/building-distributed-locks-with-the-dynamodb-lock-client/
  - id: scheduler
    text: EventBridge Scheduler is a serverless scheduler that creates and runs scheduled tasks without infrastructure to manage.
    source: https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html
  - id: spot
    text: Spot Instances suit applications that can be interrupted, at a lower price than On-Demand.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html
  - id: sqs-native-limit
    text: "SQS itself accepts messages up to 1 MiB; until August 2025 the limit was 256 KiB."
    source: https://aws.amazon.com/about-aws/whats-new/2025/08/amazon-sqs-max-payload-size-1mib/
cards:
  - id: scalable-architectures-007
    q: A team keeps web sessions in a node-based Amazon ElastiCache for Valkey cluster and must not lose acknowledged writes on a failure. What setting fits?
    a: "Enable **durability with synchronous writes**.\nData is in a Multi-AZ transactional log before the client gets the reply. Asynchronous writes reply first."
    facts: [cache-durability]
  - id: scalable-architectures-008
    q: A rewritten application needs an in-memory primary database for session data that survives node failures. Which AWS service is built for this?
    a: "**Amazon MemoryDB**.\nIt is a durable in-memory database with a transactional log across Availability Zones."
    facts: [memorydb]
  - id: scalable-architectures-009
    q: An application stores sessions in Amazon DynamoDB with TTL and treats any item it reads as a live session. What is wrong?
    a: "Expired items can **remain for days** before TTL deletes them.\nCheck the expiry attribute in the application or filter it out."
    trap: true
    facts: [ttl]
  - id: scalable-architectures-010
    q: An application authorizes requests with Amazon Cognito JWTs checked only for signature and expiry. Why can a revoked token still be accepted?
    a: "A local check does **not see revocation**.\nDo not rely on a self-contained token alone for permissions that must stop at once."
    trap: true
    facts: [revocation]
  - id: scalable-architectures-011
    q: Users upload files to the local disk of web servers. The team can change the code and wants servers to hold nothing. How should uploads reach Amazon S3?
    a: "Issue **presigned URLs** so clients upload straight to S3.\nAccess is time limited and needs no AWS credentials on the client."
    facts: [presigned]
  - id: scalable-architectures-012
    q: A Linux application reads and writes shared files with file locks, and its code cannot change. It moves to several Amazon EC2 instances. Where do the files go?
    a: "**Amazon EFS**, mounted by all instances over NFS.\nIt keeps file system semantics. Windows SMB shares use FSx for Windows File Server."
    facts: [efs, fsx-smb]
  - id: scalable-architectures-013
    q: A pipeline passes results of several megabytes between steps through Amazon SQS, above the message limit. What pattern keeps the queue?
    a: "The **claim check**: payload in S3, reference in the message.\nThe SQS Extended Client Library does this. A lifecycle rule can expire leftovers."
    facts: [claim-check, lifecycle]
  - id: scalable-architectures-014
    q: A cluster of identical Amazon EC2 workers must have only one active leader, and it picks the leader with a lock file on one host. What replaces this?
    a: "A lease in **Amazon DynamoDB** using conditional writes, as the DynamoDB Lock Client does.\nIf the leader stops renewing, another worker takes over."
    facts: [lock-client]
  - id: scalable-architectures-015
    q: A cron job on one Amazon EC2 server blocks the application from running as a replaceable fleet. Which managed service takes over the schedule?
    a: "**Amazon EventBridge Scheduler**.\nThe schedule no longer depends on any instance and needs no server."
    facts: [scheduler]
---
An application that keeps data on its own server cannot be replaced, scaled or moved freely. The work is to find every piece of state and give it a home outside the server. A simple model: if losing an instance would lose something, that something has to move.

### How it works

1. Find the state: sessions in memory, local uploads, local caches, scheduled jobs on one host and locks tied to a process.
2. Move sessions to a shared store and choose durability on purpose.
3. Move files to S3 when the code can change, or to a shared file system when it cannot.
4. Pass large payloads between steps by reference.
5. Replace local schedules and locks with managed services.
6. Drop sticky sessions, then terminate instances in a test to prove nothing is lost.

| State | New home |
|---|---|
| Sessions | DynamoDB, ElastiCache or MemoryDB |
| Files, code can change | S3 with presigned URLs |
| Files, needs a file system | EFS (NFS) or FSx for Windows (SMB) |
| Large message payloads | S3, with a reference in the queue |
| Locks and leader election | DynamoDB conditional writes and leases |
| Scheduled jobs | EventBridge Scheduler |

### Exam cues

- If the question says session data must survive node failure in memory, think MemoryDB or ElastiCache durability, because both use a transactional log.
- If the question says no code change for shared files, think EFS or FSx, because they are file systems.
- If the question says payload too large for the queue, think claim check, because only the pointer travels.
- If the question says use Spot after making the tier stateless, think yes, because interrupted instances lose nothing.

### Remember

- DynamoDB TTL deletion lags; filter expired items.
- Asynchronous durability replies before the write is logged.
- SQS message: up to 1 MiB. Extended Client payloads: up to 2 GB in S3.
- Spot suits interruptible work.

> **Trap:** A signed token removes server sessions, but it cannot be taken back by a check that only reads signature and expiry.
