---
title: External key stores and their availability
level: professional
order: 170
facts:
  - id: double
    text: "An external key store encrypts data first with KMS key material and then with the external key, so neither AWS nor the external key holder can decrypt alone."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html#concept-double-encryption
  - id: connectivity
    text: "KMS reaches the external key store proxy through a public endpoint or through a VPC endpoint service backed by a Network Load Balancer in at least two Availability Zones."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/create-xks-keystore.html
  - id: capacity
    text: "AWS recommends a proxy and key manager that handle up to 1,800 requests per second and answer each within the 250 millisecond timeout."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/create-xks-keystore.html
  - id: distance
    text: "AWS recommends placing the external key manager close to the Region, with a network round trip of 35 milliseconds or less."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/create-xks-keystore.html
  - id: redundancy
    text: "AWS recommends at least two external key manager instances that share keys, for redundancy."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/create-xks-keystore.html
  - id: cached
    text: "When an external key store is disconnected its KMS keys become unusable, but resources already protected by data keys keep working until those data keys must be decrypted again."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/xks-connect-disconnect.html
  - id: lost
    text: "If access to the external key is permanently removed, ciphertext under that KMS key cannot be recovered."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html
  - id: costs
    text: "A key in an external key store has the usual monthly KMS key charge."
    source: https://aws.amazon.com/kms/pricing/
  - id: tradeoff
    text: "For most workloads, the added operational burden and risk to availability and performance of an external key store outweigh its security benefit; it serves regulated cases that keep keys outside AWS."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/keystore-external.html
  - id: custom-store-limits
    text: "Custom key stores, which include external key stores, support only symmetric encryption KMS keys, without automatic rotation, multi-Region keys or imported key material."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/key-store-overview.html
diagrams:
  - id: kms-xks-availability-path
    title: Private path from KMS to redundant external key managers
    width: 1130
    height: 200
    nodes:
      - { id: kms, label: AWS KMS, sub: external key store, icon: key-management-service, x: 30, y: 60, w: 200, h: 86, tone: security }
      - { id: nlb, label: Load balancer, sub: behind VPC endpoint, icon: elastic-load-balancing, x: 320, y: 60, w: 200, h: 86, tone: network }
      - { id: proxy, label: XKS proxies, sub: two or more AZs, icon: res-generic-application, x: 610, y: 60, w: 200, h: 86, tone: neutral }
      - { id: hsm, label: External HSMs, sub: outside AWS, icon: res-generic-application, x: 900, y: 60, w: 200, h: 86, tone: neutral }
    edges:
      - { from: kms, to: nlb, step: 1 }
      - { from: nlb, to: proxy, step: 2 }
      - { from: proxy, to: hsm, step: 3 }
    steps:
      - KMS applies its own encryption and calls the VPC endpoint service.
      - The load balancer sends the request to a healthy proxy.
      - The proxy asks an external key manager to perform the operation with the external key.
    facts: [double, connectivity, redundancy]
cards:
  - id: kms-119
    q: "An AWS KMS external key store is planned for a busy workload. What request rate and response time should the proxy and key manager be designed for?"
    a: "Up to 1,800 requests per second, each answered within 250 ms."
    facts: [capacity]
  - id: kms-120
    q: "The proxy for an AWS KMS external key store must not be reached over the public internet. Which connectivity option fits?"
    a: "VPC endpoint service connectivity.\nIt uses a Network Load Balancer across at least two Availability Zones."
    facts: [connectivity]
  - id: kms-121
    q: "An operator disconnects an AWS KMS external key store to cut off access. Do all running resources protected by its keys stop at once?"
    a: "No. New KMS operations fail, but data keys already in use keep working until they must be decrypted again."
    trap: true
    facts: [cached]
  - id: kms-122
    q: "A data center hosting the external keys for an AWS KMS key store has one key manager. What availability change does AWS recommend?"
    a: "At least two key manager instances that share the keys."
    facts: [redundancy]
  - id: kms-123
    q: "An AWS KMS external key store has frequent timeouts and its key manager is far from the Region. What should be considered?"
    a: "Bring the key manager closer to the Region, or choose a closer Region.\nAWS recommends a round trip of 35 ms or less."
    facts: [distance, capacity]
  - id: kms-124
    q: "Can AWS restore access to data under an AWS KMS external key store key after the external key is destroyed?"
    a: "No. The ciphertext is unrecoverable.\nAWS cannot decrypt without the external key."
    trap: true
    facts: [lost, double]
  - id: kms-125
    q: "A company wants the strongest security and no regulation requires keys outside AWS. Should it adopt an AWS KMS external key store?"
    a: "No. Standard KMS keys fit better.\nXKS adds operational burden and availability risk."
    trap: true
    facts: [tradeoff]
  - id: kms-126
    q: "With an AWS KMS external key store, could the external key holder alone decrypt the ciphertext?"
    a: "No. KMS encrypts with its own material first, so both are needed."
    facts: [double]
---
An external key store (XKS) keeps one layer of key material in a key manager you run outside AWS. The mental model is that every use of the key now depends on your proxy, your key manager and the network between them.

### How it works

1. KMS encrypts with its own key material, then calls your XKS proxy, the software that translates requests for your key manager.
2. The key manager, often a hardware security module (HSM), applies the external key.
3. Decryption needs both layers, in reverse order.
4. If the proxy or key manager is slow or down, operations on those keys fail, and services that depend on them are affected.

| Key store | Choose when | Watch out for |
| --- | --- | --- |
| Standard KMS | No special custody rule | Nothing extra to operate |
| CloudHSM key store | Keys must sit in single-tenant HSMs that you control inside AWS | You run the cluster |
| External key store | A rule demands keys outside AWS | Latency, availability and durability are yours |

### Exam cues

- If the question says keys must stay outside AWS by regulation, think XKS, because it is the only store that keeps the material out.
- If the question says highly available XKS, think redundant proxies, key managers and network paths, because your outage is the service's outage.
- If the question says private connectivity to the proxy, think VPC endpoint service with a Network Load Balancer.
- If the question says revoke access immediately, think disconnect, but data keys already in use last for a time.

### Remember

- Plan for 1,800 requests per second and a 250 ms timeout.
- Round trip to the Region: 35 ms or less is recommended.
- Destroying the external key destroys access to the data.
- As a custom key store, XKS supports symmetric encryption keys only, with no multi-Region keys or automatic rotation.

> **Trap:** Disconnecting the store is not an instant stop for data keys that services already hold.
