---
title: "PLACEHOLDER s3/operations-in-depth-2"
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
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
