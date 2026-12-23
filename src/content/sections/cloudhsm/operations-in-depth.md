---
title: Cluster modes and integration
level: professional
order: 20
facts:
  - id: apis
    text: CloudHSM supports PKCS 11, JCE, CNG and KSP interfaces for cryptographic workloads.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html#introduction
  - id: mode-fixed
    text: A CloudHSM cluster's mode cannot be changed after creation.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/cluster-hsm-types.html#cluster-hsm-types
  - id: modes
    text: FIPS mode uses validated keys and algorithms; non-FIPS mode supports all keys and algorithms supported by CloudHSM.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/clusters.html#clusters
  - id: kmsuser
    text: KMS uses a dedicated CloudHSM crypto user named kmsuser to create and manage key material in the associated cluster.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-cloudhsm.html#concept-kmsuser
  - id: hsm2m
    text: The hsm2m.medium HSM type is validated to FIPS 140-3 level 3. The FIPS 140-2 certificate of hsm1.medium moved to the historical list on January 4, 2026.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/fips-validation.html
  - id: hsm1-ending
    text: New CloudHSM clusters cannot be created with hsm1.medium, which is reaching end of support.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/clusters.html
  - id: eni-access
    text: Each HSM runs in a separate VPC owned by AWS CloudHSM and is reached through an elastic network interface that the service places in the subnet you chose in your VPC.
    source: https://docs.aws.amazon.com/cloudhsm/latest/userguide/cluster-architecture.html
  - id: client-balancing
    text: The CloudHSM client balances requests across the HSMs of a cluster and handles the failure of an HSM without changes in the application.
    source: https://aws.amazon.com/cloudhsm/faqs/
  - id: no-direct-service-use
    text: Services such as Amazon S3, EBS and RDS use CloudHSM only through AWS KMS with a custom key store. Without KMS, the application encrypts with CloudHSM and the service stores data that is already encrypted.
    source: https://aws.amazon.com/cloudhsm/faqs/
cards:
  - id: cloudhsm-008
    q: Which AWS CloudHSM interfaces help integrate existing cryptographic applications?
    a: PKCS 11, JCE, CNG and KSP are supported interfaces.
    facts: [apis]
  - id: cloudhsm-009
    q: A team needs non-FIPS algorithms in an existing AWS CloudHSM FIPS-mode cluster. Can it change the cluster mode?
    a: No. Cluster mode cannot be changed after creation; non-FIPS mode supports the additional algorithms.
    trap: true
    facts: [mode-fixed, modes]
  - id: cloudhsm-010
    q: Which CloudHSM user does KMS use to manage key material in a CloudHSM key store?
    a: A dedicated crypto user named `kmsuser`.
    facts: [kmsuser]
  - id: cloudhsm-033
    q: A regulation asks for hardware security modules validated to FIPS 140-3 level 3. Which AWS CloudHSM type should a new cluster use?
    a: "hsm2m.medium in a FIPS mode cluster.\nhsm1.medium was validated to FIPS 140-2, and new clusters cannot use it."
    facts: [hsm2m, hsm1-ending, modes]
  - id: cloudhsm-034
    q: A team plans a load balancer in front of the HSMs of an AWS CloudHSM cluster. Is it needed?
    a: "No. The CloudHSM client spreads requests over the HSMs and handles the failure of one.\nThe client only needs network access to the network interface of each HSM."
    trap: true
    facts: [client-balancing, eni-access]
  - id: cloudhsm-035
    q: Amazon S3 must store objects encrypted with keys held in an AWS CloudHSM cluster. Can S3 server-side encryption call the cluster directly?
    a: "No. Use SSE-KMS with a KMS key in a CloudHSM key store.\nThe alternative is to encrypt in the application with CloudHSM before the upload, and S3 then stores ciphertext."
    trap: true
    facts: [no-direct-service-use]
---
AWS CloudHSM supports cryptographic application interfaces and offers cluster modes with different key and algorithm choices. AWS KMS uses a dedicated crypto user to manage key material in an associated CloudHSM cluster.

### How it works

1. Choose a cluster mode: Federal Information Processing Standard (FIPS) mode uses validated keys and algorithms, while non-FIPS mode supports all keys and algorithms supported by CloudHSM. The mode cannot be changed after creation.
2. Integrate cryptographic applications through supported interfaces: PKCS 11, JCE, CNG or KSP.
3. For a KMS CloudHSM key store, KMS uses the dedicated crypto user `kmsuser` to create and manage key material in the associated cluster.
4. Each HSM lives in a VPC owned by the service. Your clients reach it through a network interface in your subnet, and the CloudHSM client balances requests across the HSMs.
5. Other AWS services reach the keys only through KMS and a custom key store.

| Goal | Path |
|---|---|
| Server-side encryption in S3, EBS or RDS | KMS key in a CloudHSM key store |
| Encrypt before the data leaves the application | CloudHSM client library |
| FIPS 140-3 level 3 hardware | hsm2m.medium in FIPS mode |

### Exam cues

- If the question says an existing cryptographic application needs a CloudHSM interface, think PKCS 11, JCE, CNG or KSP, because CloudHSM supports these interfaces.
- If the question says KMS needs to manage key material in its CloudHSM cluster, think `kmsuser`, because KMS uses that dedicated crypto user.
- If the question says FIPS 140-3, think hsm2m.medium, because hsm1.medium was validated to FIPS 140-2.
- If the question says an AWS service must encrypt with keys in CloudHSM, think a KMS custom key store, because services do not call the cluster directly.

### Remember

- FIPS mode uses validated keys and algorithms; non-FIPS mode supports all CloudHSM-supported keys and algorithms.
- A cluster's mode is fixed at creation.
- One network interface per HSM in your subnets; the client balances the load.

> **Trap:** An existing FIPS-mode cluster cannot be switched to non-FIPS mode when a workload needs non-FIPS algorithms.
