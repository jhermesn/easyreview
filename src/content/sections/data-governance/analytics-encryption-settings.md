---
title: Encryption settings for analytics services
level: associate
order: 30
facts:
  - id: glue-configuration
    text: Glue security configurations set encryption for S3 output, CloudWatch logs and job bookmarks; the associated crawler or job role needs KMS permissions.
    source: https://docs.aws.amazon.com/glue/latest/dg/console-security-configurations.html
  - id: catalog-encryption
    text: Glue Data Catalog metadata encryption is configured in catalog settings and can delegate KMS operations to a service role when using a customer managed key.
    source: https://docs.aws.amazon.com/glue/latest/dg/encrypt-glue-data-catalog.html
  - id: emr-configuration
    text: EMR security configurations control encryption for S3 data, local disks and traffic between supported application endpoints; certificates can be managed by EMR or supplied by the customer.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-data-encryption-options.html
  - id: local-storage-scope
    text: EMRFS client-side encryption for S3 does not encrypt all data on the cluster's instance volumes.
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-data-encryption-options.html
  - id: msk-storage
    text: MSK encrypts stored data and lets the creator select a KMS key; without a supplied key it uses an AWS managed key.
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-encryption.html
  - id: msk-transport
    text: MSK configures broker-to-broker encryption separately from client-to-broker encryption; client traffic can be TLS only, plaintext only, or both.
    source: https://docs.aws.amazon.com/msk/latest/developerguide/msk-encryption.html
  - id: redshift-tls
    text: Redshift's require_SSL parameter enforces encrypted connections; client sslmode verify-full additionally checks the server certificate and hostname.
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/connecting-ssl-support.html
  - id: dms-verification
    text: For supported DMS endpoints, require encrypts without CA validation, verify-ca validates the server certificate, and verify-full also checks its hostname; mode support depends on the database engine.
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.SSL.html
  - id: glue-connection-tls
    text: The Require SSL connection option makes Glue verify that its data-store connection uses trusted SSL.
    source: https://docs.aws.amazon.com/glue/latest/dg/connection-properties.html
  - id: client-format
    text: The AWS Encryption SDK performs client-side encryption using its own message format; KMS Decrypt and S3 client-side encryption libraries cannot decrypt that message directly.
    source: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/introduction.html
  - id: cross-account-keys
    text: Policy-based cross-account KMS use needs permission in the owning key policy and in the external caller's IAM policy.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html
  - id: bucket-key-context
    text: S3 Bucket Keys reduce SSE-KMS requests and use the bucket ARN as encryption context, so policies tied to object-ARN encryption context need adjustment.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html
cards:
  - id: data-governance-018
    q: An AWS Glue team enables output encryption for a job. Where should it separately configure encryption of catalog table metadata?
    a: In the Glue Data Catalog encryption settings. Job output and catalog metadata have separate configuration surfaces.
    facts: [glue-configuration, catalog-encryption]
  - id: data-governance-020
    q: An Amazon MSK cluster encrypts data at rest. Does that prove that its clients can connect only over TLS?
    a: No. Client-to-broker encryption is a separate choice and can allow plaintext.
    trap: true
    facts: [msk-storage, msk-transport]
  - id: data-governance-021
    q: An Amazon Redshift deployment must reject unencrypted sessions and have clients verify the server hostname. Which server and client settings fit?
    a: Set require_SSL to true on the server and sslmode to verify-full on clients.
    facts: [redshift-tls]
  - id: data-governance-022
    q: An AWS DMS PostgreSQL endpoint must encrypt traffic and verify both certificate trust and server hostname. Which SSL mode fits?
    a: verify-full. It adds hostname verification to server-certificate validation.
    facts: [dms-verification]
  - id: data-governance-023
    q: A producer uses the AWS Encryption SDK with a KMS wrapping key. Can a downstream analytics consumer pass the complete encrypted message directly to KMS Decrypt?
    a: No. The consumer needs the AWS Encryption SDK to decrypt its message format.
    trap: true
    facts: [client-format]
  - id: data-governance-024
    q: An analytics lake enables S3 Bucket Keys, but its KMS policy checks an object ARN in the encryption context. What policy detail needs review?
    a: The encryption-context condition. Bucket Keys use the bucket ARN, so an object-ARN condition no longer matches.
    facts: [bucket-key-context]
---
Analytics encryption has several configuration points because jobs, metadata, storage and connections are separate resources. Trace the data path and select protection for each layer, including the role that uses each KMS key.

### How it works

1. Attach a Glue security configuration for job output, logs and bookmarks. Configure Data Catalog metadata encryption separately.
2. For EMR, choose S3, local disk and supported application-traffic protection in the security configuration. Plan certificates for traffic encryption.
3. For MSK, choose the storage key at creation and inspect each transport setting independently.
4. Enforce trusted connections at the endpoints. Redshift has a server enforcement parameter and client verification modes; Glue has a required SSL option; DMS has engine-dependent SSL modes.
5. If a producer uses the AWS Encryption SDK, arrange SDK decryption in the consumer. A KMS wrapping key does not make the message directly readable through KMS Decrypt.

| Layer | Configuration | Scope to check |
|---|---|---|
| Glue job output and operational artifacts | Security configuration | S3 output, logs, bookmarks and role permissions |
| Glue catalog metadata | Catalog encryption settings | Metadata key and optional delegated service role |
| EMR cluster | Security configuration | S3, local disks and supported application traffic |
| MSK cluster | Storage key and transport settings | Stored data and both network paths |
| Redshift connections | require_SSL and client sslmode | Server enforcement and client identity checks |
| DMS database endpoint | Engine-supported SSL mode | Encryption, certificate and hostname checks |

Cross-account KMS policies must authorize both sides of the operation. S3 Bucket Keys can reduce KMS request traffic, but they also change the encryption context from an object ARN to a bucket ARN. Review conditions as well as permissions.

### Exam cues

- If the question says Glue output is encrypted but catalog metadata needs protection, think catalog encryption settings, because job output configuration has a different scope.
- If the question says MSK storage is encrypted but clients still use plaintext, think client-to-broker settings, because storage encryption does not choose the transport mode.
- If the question says verify a database hostname, think verify-full where supported, because encryption alone does not provide that check.
- If the question says SDK ciphertext cannot be read by direct KMS Decrypt, think message-format compatibility, because the Encryption SDK defines its own encrypted message.

### Remember

- Glue job roles need KMS permissions when a security configuration uses KMS.
- EMRFS S3 encryption does not cover all local instance data.
- MSK broker traffic and client traffic have separate controls.
- DMS SSL support varies by database engine.
- Bucket Keys use bucket-ARN encryption context.

> **Trap:** An encrypted storage layer does not enforce encrypted client connections.

> **Trap:** Access to a KMS key does not make an AWS Encryption SDK message compatible with every encryption client.
