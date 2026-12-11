---
title: Nitro Enclaves
level: professional
order: 110
facts:
  - id: isolation
    text: "A Nitro Enclave is a virtual machine with its own kernel and CPU and memory partitioned from its parent EC2 instance; the parent cannot access those isolated resources."
    source: https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave-concepts.html#term-enclave
  - id: restrictions
    text: "Nitro Enclaves have no persistent storage, interactive access, or external network connection."
    source: https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave.html
  - id: vsock
    text: "A Nitro Enclave uses a local vsock channel to communicate with its parent instance and reach external services."
    source: https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave-concepts.html#term-socket
  - id: kms-proxy
    text: "The KMS proxy runs on the parent instance and lets its enclaves call AWS KMS using the parent network connection."
    source: https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave-concepts.html#term-proxy
  - id: attestation
    text: "The Nitro Hypervisor signs an enclave attestation document that contains platform configuration register measurements."
    source: https://docs.aws.amazon.com/enclaves/latest/user/nitro-enclave-concepts.html#term-attestdoc
  - id: kms-conditions
    text: "AWS KMS key policies can require a signed enclave attestation document with measurements matching the policy conditions before permitting key operations."
    source: https://docs.aws.amazon.com/enclaves/latest/user/kms.html#set-up-cmk
cards:
  - id: ec2-160
    q: "A company needs to process sensitive data in an isolated environment that its Amazon EC2 instance cannot inspect. Which EC2 feature fits?"
    a: "AWS Nitro Enclaves. The parent instance cannot access the enclave's isolated CPU and memory."
    facts: [isolation]
  - id: ec2-161
    q: "A team wants AWS KMS to allow a key operation only when an AWS Nitro Enclave presents approved image measurements. What should it configure?"
    a: "Attestation conditions in the KMS key policy. AWS KMS checks measurements in the signed attestation document."
    facts: [kms-conditions, attestation]
  - id: ec2-162
    q: "How can an AWS Nitro Enclave call AWS KMS when it has no external network connection?"
    a: "Use vsock to reach the KMS proxy on the parent EC2 instance. The proxy uses the parent network connection."
    facts: [restrictions, vsock, kms-proxy]
  - id: ec2-163
    q: "Can an AWS Nitro Enclave provide persistent storage or interactive access for a sensitive workload?"
    a: "No. Nitro Enclaves have neither persistent storage nor interactive access."
    trap: true
    facts: [restrictions]
  - id: ec2-166
    q: "Does an AWS Nitro Enclave use the parent Amazon EC2 instance's operating-system kernel to process sensitive data?"
    a: "No. The enclave has its own kernel and isolated CPU and memory that the parent cannot access."
    trap: true
    facts: [isolation]
---
AWS Nitro Enclaves creates isolated virtual machines from Amazon EC2 instances to process sensitive data. An enclave gets its own compute resources and is separated from its parent instance.

### How it works

1. A parent EC2 instance supplies CPU and memory to an enclave. The enclave runs its own kernel, and the parent cannot access its isolated CPU and memory.
2. The enclave communicates with its parent through vsock, a local socket channel. It has no direct external network connection, persistent storage, or interactive access.
3. For AWS Key Management Service (AWS KMS) calls, a proxy on the parent uses the parent's network connection.
4. The Nitro Hypervisor signs an attestation document containing enclave measurements. An AWS KMS key policy can require matching measurements before allowing a key operation.

### Exam cues

- If the question says sensitive data must be processed in isolation from an EC2 instance, think Nitro Enclaves, because the parent cannot access the enclave's isolated resources.
- If the question says restrict AWS KMS key use to an approved enclave image, think attestation conditions in the key policy, because AWS KMS checks the signed document's measurements.
- If the question says an enclave needs to reach AWS KMS, think vsock and the KMS proxy on its parent, because the enclave has no external network connection.

### Remember

- Each enclave has its own kernel.
- Enclaves have no persistent storage or interactive access.
- Vsock connects an enclave to its parent. The KMS proxy runs on the parent.
- AWS KMS key policies can use enclave measurements as conditions.

> **Trap:** An enclave cannot connect directly to an external service. It communicates through its parent instance.
