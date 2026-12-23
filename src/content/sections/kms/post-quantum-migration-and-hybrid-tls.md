---
title: Post-quantum migration and hybrid TLS
level: professional
order: 150
facts:
  - id: hndl
    text: "Harvest now, decrypt later means an adversary records TLS traffic today to decrypt it once quantum computers exist, so data needing long-term confidentiality should move to post-quantum cryptography."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html
  - id: at-rest
    text: "KMS encrypts data under symmetric keys with 256-bit AES-GCM, which is already considered quantum resistant."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html
  - id: order
    text: "The AWS migration plan orders its work as inventory and planning, confidentiality on public endpoints, long-lived roots of trust for signatures, and then signatures for session authentication."
    source: https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/
  - id: hybrid
    text: "Hybrid post-quantum key exchange combines ECDH with ML-KEM, keeping classical strength while adding quantum resistance."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html
  - id: client-side
    text: "AWS service endpoints prefer post-quantum key exchange when the client supports it, so under shared responsibility the customer updates browsers and clients."
    source: https://aws.amazon.com/security/post-quantum-cryptography/
  - id: elb-pq
    text: "ALB and NLB security policies with PQ in their names offer hybrid post-quantum key exchange and also keep classical exchange for clients without ML-KEM."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
  - id: elb-tls13
    text: "On a load balancer, hybrid post-quantum key exchange works only on TLS 1.3; a TLS 1.2 client of a PQ policy gets a classical key exchange."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
  - id: cloudfront
    text: "CloudFront supports quantum-safe key exchange with viewers on TLS 1.3 only."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html
  - id: verify
    text: "The CloudTrail tlsDetails keyExchange field shows whether a KMS call used a hybrid algorithm; the field is absent when an AWS service calls KMS for you."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html
  - id: elb-logs
    text: "Load balancer access logs record the TLS protocol version and key exchange of connections."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html
  - id: agility
    text: "AWS advises being able to distribute software updates and adopting TLS 1.3, which post-quantum TLS requires; roots of trust built into hardware may be impossible to update later."
    source: https://aws.amazon.com/blogs/security/aws-post-quantum-cryptography-migration-plan/
  - id: cost
    text: "Hybrid key exchange makes some handshake messages larger, with little performance impact for most workloads, but old proxies or inspecting firewalls might block them."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html
cards:
  - id: kms-103
    q: "A company must keep data confidential for decades and sends it to AWS KMS over classic TLS. Which quantum risk applies now?"
    a: "Harvest now, decrypt later.\nRecorded traffic could be decrypted in the future, so use hybrid post-quantum TLS."
    facts: [hndl, hybrid]
  - id: kms-104
    q: "To prepare for quantum computers, must data already encrypted at rest under symmetric AWS KMS keys be re-encrypted with a post-quantum algorithm?"
    a: "No. AES-256-GCM is considered quantum resistant.\nThe urgent exposure is key exchange in transit."
    trap: true
    facts: [at-rest, hndl]
  - id: kms-105
    q: "AWS service endpoints already support post-quantum TLS. Is an application that calls AWS KMS with an old client protected automatically?"
    a: "No. The client must support it.\nUpdating clients is the customer's part of shared responsibility."
    trap: true
    facts: [client-side]
  - id: kms-106
    q: "An Application Load Balancer must offer post-quantum key exchange without cutting off clients that lack ML-KEM. What should be configured?"
    a: "A listener security policy with PQ in its name.\nIt keeps classical exchange as a fallback."
    facts: [elb-pq]
  - id: kms-107
    q: "A Network Load Balancer uses a post-quantum security policy, yet a TLS 1.2 client shows a classical key exchange. Is the listener misconfigured?"
    a: "No. Hybrid post-quantum exchange needs TLS 1.3.\nUpgrade the client."
    trap: true
    facts: [elb-tls13, elb-pq]
  - id: kms-108
    q: "How can a team prove which of its own AWS KMS API calls negotiated hybrid post-quantum TLS?"
    a: "Check `tlsDetails.keyExchange` in CloudTrail for a value containing `MLKEM`.\nCalls made by AWS services lack the field."
    facts: [verify]
  - id: kms-109
    q: "After enabling post-quantum TLS for AWS KMS clients, calls fail only from a network behind an inspecting firewall. What is a likely cause?"
    a: "The device blocks the new key exchange groups or the larger handshake messages."
    facts: [cost]
  - id: kms-110
    q: "Under the AWS post-quantum migration plan, which comes first after inventory: protecting public endpoint traffic or post-quantum certificate authentication?"
    a: "Public endpoint confidentiality.\nSession authentication cannot be broken retroactively, so it comes later."
    facts: [order]
---
A large enough quantum computer would break the public key exchange and signatures in wide use today. Post-quantum cryptography uses algorithms designed to resist it. The mental model is that traffic recorded now can be attacked later, so long-lived secrets move first.

### How it works

1. Inventory where you use public key cryptography and how long each kind of data must stay secret.
2. Move TLS on the paths that carry long-lived data to hybrid key exchange. ML-KEM is the post-quantum way to agree on a secret.
3. Update clients. The server and the client must both support it.
4. Then handle long-lived signatures and roots of trust, and later session authentication.
5. Verify in logs, and keep the ability to change algorithms, called crypto agility.

| Path | What you change | How you check |
| --- | --- | --- |
| Your client to AWS endpoints such as KMS | SDK or client version | CloudTrail `tlsDetails` |
| Clients to ALB or NLB | A security policy with PQ in its name, and clients | Access logs |
| Viewers to CloudFront | Viewers that use TLS 1.3 and a quantum-safe group | Viewer TLS version and key exchange |

### Exam cues

- If the question says data recorded today and decrypted years later, think hybrid post-quantum TLS, because the exposure is the key exchange.
- If the question says re-encrypt stored AES-256 data for quantum safety, think unnecessary, because symmetric 256-bit encryption holds up.
- If the question says a load balancer must be post-quantum ready for mixed clients, think a PQ policy, because it falls back to classical exchange.
- If the question says who upgrades what, think AWS for service endpoints and the customer for clients and resource policies.

### Remember

- Hybrid means ECDH plus ML-KEM.
- Post-quantum key exchange needs TLS 1.3.
- AWS order: inventory, endpoint confidentiality, roots of trust, authentication.
- The handshake is larger; the impact is usually small.

> **Trap:** Enabling support on the server side does not protect a client that cannot negotiate it.
