---
title: "Access point limits, log layout, ACL grants and replica encryption"
level: professional
order: 210
facts:
  - id: ap-https-redirect
    text: "S3 access points only support HTTPS traffic and redirect incoming HTTP requests to HTTPS."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-restrictions-limitations-naming-rules.html
  - id: ap-alias-no-logging
    text: "S3 access point aliases cannot be used as destinations for AWS CloudTrail logs or S3 server access logs."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-alias.html
  - id: ap-vpc-immutable
    text: "Once an S3 access point is created, its VPC configuration cannot be modified."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-restrictions-limitations-naming-rules.html
  - id: vended-log-delivery
    text: "S3 server access logs can be delivered to a CloudWatch Logs log group using CloudWatch Logs vended log delivery."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/sal-cw-enabling.html
  - id: access-log-key-layout
    text: "S3 server access logs can use a destination key prefix and date-based partitions whose dates come from either the S3 event time or log delivery time."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html#server-access-logging
  - id: put-object-acl
    text: "The S3 PutObjectAcl operation sets ACL permissions on an existing object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObjectAcl.html
  - id: acl-definition
    text: "An S3 ACL contains grants for a bucket or object; an AWS account grantee is identified by its canonical user ID."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#specifying-grantee
  - id: root-policy-recovery
    text: "For general purpose buckets, the bucket owner's root principal has a recovery exception for GetBucketPolicy, PutBucketPolicy, and DeleteBucketPolicy despite a deny in that bucket policy."
    source: https://docs.aws.amazon.com/AmazonS3/latest/API/API_DeleteBucketPolicy.html
  - id: replication-mrk-resolution
    text: "S3 Replication multi-Region key resolution automatically selects the matching destination replica KMS key for objects encrypted with an AWS KMS multi-Region key, without specifying a single destination key."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-config-for-kms-objects.html
  - id: replication-unencrypted-bucket-key
    text: "When an unencrypted source object is replicated to a bucket using SSE-KMS with an S3 Bucket Key, S3 encrypts the replica with that destination configuration and its ETag differs from the source."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html#bucket-key-replication
  - id: ta-endpoint
    text: "Transfer Acceleration requires an enabled bucket with a DNS-compliant name without periods. Use bucket-name.s3-accelerate.amazonaws.com, or bucket-name.s3-accelerate.dualstack.amazonaws.com for IPv6."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration.html#transfer-acceleration-requirements
  - id: replica-retention
    text: "S3 Replication copies the Object Lock retention of a source object to its replica, overriding the default retention of the destination bucket. When the source object has no retention, the destination default applies to the replica."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-what-is-isnot-replicated.html
  - id: acl-reenable
    text: "Changing a bucket from Bucket owner enforced back to another Object Ownership setting re-enables ACLs and restores the bucket and object ACLs that existed before."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html
  - id: acl-reenable-owner
    text: "After ACLs are re-enabled, objects written while Bucket owner enforced applied stay owned by the bucket owner. With the Object writer setting, older objects uploaded by other accounts return to those accounts."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html
cards:
  - id: s3-247
    q: "What happens when a client sends an HTTP request to an Amazon S3 access point?"
    a: "S3 redirects the HTTP request to HTTPS.\nAccess points only support HTTPS."
    facts: [ap-https-redirect]
  - id: s3-248
    q: "Can an Amazon S3 access point alias be the destination for CloudTrail or S3 server access logs?"
    a: "No. Access point aliases are not supported as logging destinations for CloudTrail or S3 server access logs."
    facts: [ap-alias-no-logging]
  - id: s3-249
    q: "How can an administrator change the VPC configuration of an existing Amazon S3 access point?"
    a: "Delete and recreate the access point.\nIts VPC configuration cannot be changed after creation."
    facts: [ap-vpc-immutable]
  - id: s3-233
    q: "How can Amazon S3 server access logs be delivered to a CloudWatch Logs log group?"
    a: "Use CloudWatch Logs vended log delivery."
    facts: [vended-log-delivery]
  - id: s3-267
    q: "An Amazon S3 audit stores server access logs by the day requests occurred rather than the day delayed log files arrived. Which destination key configuration fits?"
    a: "Date-based partitioning using S3 event time. Delivery-time partitioning organizes the logs by when files arrive."
    facts: [access-log-key-layout]
  - id: s3-232
    q: "Which Amazon S3 operation sets an ACL on an existing object?"
    a: "PutObjectAcl, when ACLs are enabled."
    facts: [put-object-acl]
  - id: s3-250
    q: "A legacy Amazon S3 workflow grants another AWS account access through an object ACL. Which identifier represents that account?"
    a: "The account's canonical user ID. An ACL grant identifies an account, rather than an individual IAM user."
    facts: [acl-definition]
  - id: s3-256
    q: "A general purpose Amazon S3 bucket policy denies the owning account's root principal. Which operations have a bucket-policy recovery exception?"
    a: "GetBucketPolicy, PutBucketPolicy, and DeleteBucketPolicy. This exception concerns recovering the bucket policy; it does not grant unrestricted object access."
    facts: [root-policy-recovery]
  - id: s3-244
    q: "How can Amazon S3 Replication encrypt replicas when source objects use multiple different AWS KMS multi-Region keys?"
    a: "Enable multi-Region key resolution (`UseSourceMultiRegionKey`) in the replication rule.\nS3 automatically selects the matching destination replica key for each multi-Region key."
    facts: [replication-mrk-resolution]
  - id: s3-265
    q: "A legacy unencrypted Amazon S3 object is replicated to a destination using SSE-KMS with a Bucket Key. What encryption and ETag behavior should the design expect?"
    a: "The replica uses the destination's SSE-KMS Bucket Key configuration and has a different ETag. Do not require matching source and replica ETags for this case."
    facts: [replication-unencrypted-bucket-key]
  - id: s3-225
    q: "A team wants to enable S3 Transfer Acceleration on a bucket named `logs.example.com`. Why will Transfer Acceleration not work with this bucket?"
    a: "S3 Transfer Acceleration requires a DNS-compliant bucket name with no periods."
    trap: true
    facts: [ta-endpoint]
  - id: s3-388
    q: "An S3 source object has one year of compliance retention. Its replication destination bucket has a default retention of 90 days. Which retention does the replica get?"
    a: "One year, copied from the source object.\nThe destination default applies only when the source object has no retention."
    trap: true
    facts: [replica-retention]
  - id: s3-389
    q: "An S3 bucket used Bucket owner enforced for a month and then goes back to Object writer. Who owns the objects that other accounts uploaded during that month, and those uploaded before it?"
    a: "Uploaded during that month: the bucket owner, even after the change.\nUploaded before it: the uploading accounts again, and their old ACLs are back in force."
    trap: true
    facts: [acl-reenable, acl-reenable-owner]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [s3-225]
---
This section covers fine print that audit and security reviews of S3 depend on: what S3 access points cannot do, where server access logs can go and how they are laid out, how legacy ACL grants work, what the bucket owner's root principal can still do after a lockout, and how replication handles some encryption cases. Each item is a narrow rule, so the useful habit is to know the exact boundary.

### How it works

1. An access point only supports HTTPS, and S3 redirects incoming HTTP requests to HTTPS. Its VPC configuration cannot be modified after creation, so a change means a new access point. Its alias cannot be a destination for CloudTrail logs or S3 server access logs.
2. Server access logs can go to a CloudWatch Logs log group through CloudWatch Logs vended log delivery. For logs in a bucket, you can set a destination key prefix and date-based partitions. The date in the partition comes from either the S3 event time or the log delivery time, so choose the one that matches how the logs will be queried.
3. For legacy ACL workflows, the PutObjectAcl operation sets ACL permissions on an existing object. An ACL holds grants for a bucket or object, and an AWS account grantee is identified by its canonical user ID.
4. If a general purpose bucket policy denies the owning account, the bucket owner's root principal still has a recovery exception for GetBucketPolicy, PutBucketPolicy, and DeleteBucketPolicy.
5. For replication of objects encrypted with AWS KMS multi-Region keys, multi-Region key resolution selects the matching destination replica key automatically, so no single destination key is named. When an unencrypted source object is replicated to a bucket that uses SSE-KMS with an S3 Bucket Key, S3 encrypts the replica with the destination configuration, and its ETag differs from the source.
6. Replication carries Object Lock retention with the object. The destination bucket default fills in only when the source object has none.
7. Disabling ACLs is reversible. Leaving Bucket owner enforced brings the old ACLs back, but objects written in the meantime stay with the bucket owner.

### Exam cues

- If the question says a client sends HTTP to an S3 access point, think redirect to HTTPS, because access points only support HTTPS.
- If the question says an access point alias is the target for CloudTrail or server access logs, think not supported, because aliases cannot be those destinations.
- If the question says change the VPC of an existing access point, think recreate it, because the VPC configuration cannot be modified.
- If the question says S3 server access logs must reach a CloudWatch Logs log group, think CloudWatch Logs vended log delivery, because it supports that destination.
- If the question says logs must be grouped by the day requests happened, think date-based partitions using S3 event time, because delivery time groups them by when files arrive.
- If the question says set an ACL on an existing object, think PutObjectAcl, because it sets ACL permissions on that object.
- If the question says an ACL grant names another AWS account, think its canonical user ID, because that identifies an account grantee.
- If the question says a bucket policy locked out the owner, think the root principal recovery exception, because it covers only the three bucket policy operations.
- If the question says replicated objects use different multi-Region KMS keys, think multi-Region key resolution, because S3 picks the matching destination key.
- If the question says an unencrypted source object lands in an SSE-KMS Bucket Key destination, think destination encryption and a different ETag, because S3 encrypts the replica with that configuration.
- If the question says source and destination have different retention, think the source retention, because replication overrides the destination default.
- If the question says access changed after ACLs were enabled again, think restored ACLs and returned object ownership, because the earlier grants were kept.

### Remember

- Access points: HTTPS only, HTTP is redirected, VPC configuration fixed after creation, alias not usable for CloudTrail or server access log destinations.
- Server access logs can use CloudWatch Logs vended log delivery, a destination key prefix, and partitions by event time or delivery time.
- PutObjectAcl sets ACL permissions on an existing object; account grantees use the canonical user ID.
- Root principal recovery covers GetBucketPolicy, PutBucketPolicy, and DeleteBucketPolicy on general purpose buckets.
- Do not expect matching ETags when an unencrypted source is replicated to an SSE-KMS Bucket Key destination.

> **Trap:** A bucket policy deny on the owning account does not remove the root principal's ability to recover the bucket policy, but this exception is limited to those three operations.
