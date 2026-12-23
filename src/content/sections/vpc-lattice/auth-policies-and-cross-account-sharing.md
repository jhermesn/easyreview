---
title: Auth policies and sharing across accounts
level: professional
order: 20
facts:
  - id: auth-type
    text: Auth policies attach to service networks or services whose auth type is AWS_IAM. With AWS_IAM and no auth policy, all traffic is denied. The auth type NONE turns this check off.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/auth-policies.html
  - id: evaluation
    text: With AWS_IAM, the caller's identity-based policy, the service network auth policy and the service auth policy must each allow the request. An explicit deny in any policy wins.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/auth-policies.html#auth-policies-evaluation-logic
  - id: signing
    text: VPC Lattice authenticates clients with Signature Version 4 or 4A. It does not support payload signing, so clients send x-amz-content-sha256 set to UNSIGNED-PAYLOAD.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/sigv4-authenticated-requests.html
  - id: anonymous
    text: An unsigned caller in a connected VPC is an anonymous principal, and it can call services only if an auth policy allows anonymous requests.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/auth-policies.html
  - id: conditions
    text: Auth policy conditions can use keys such as aws:PrincipalOrgID, aws:PrincipalTag, vpc-lattice-svcs:SourceVpc, RequestMethod, RequestPath and RequestHeader.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/auth-policies.html
  - id: ram
    text: AWS RAM shares VPC Lattice services, resource configurations and service networks with accounts, organizational units or an organization. Only the owner can share an entity, so a consumer cannot share it again.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/sharing.html
  - id: network-consumer
    text: A consumer of a shared service network can associate its own services, resource configurations and VPCs with it. The network owner can remove any association.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/sharing.html
  - id: service-consumer
    text: A consumer of a shared service cannot associate it with a service network the consumer does not own, and cannot associate two entities that are both shared with it.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/sharing.html
  - id: roles
    text: The service network owner usually sets coarse access controls for the services in the network, and each service owner can set fine-grained controls on the service.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html
  - id: association-sg
    text: Security groups on a VPC association, or on a service network VPC endpoint, control which clients can reach the service network.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/security-groups.html
  - id: target-certs
    text: VPC Lattice does not validate the certificates that targets present on HTTPS connections from VPC Lattice.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/target-groups.html
  - id: no-resources
    text: Auth policies are not supported on resource configurations, and the service network auth policy does not apply to them.
    source: https://docs.aws.amazon.com/vpc-lattice/latest/ug/what-is-vpc-lattice.html
cards:
  - id: vpc-lattice-011
    q: A team sets the auth type of an Amazon VPC Lattice service to AWS_IAM and adds no auth policy. What happens to requests?
    a: "They are all denied.\nEnabling IAM auth removes all permissions until a policy allows them."
    trap: true
    facts: [auth-type]
  - id: vpc-lattice-012
    q: An Amazon VPC Lattice service network and its service both use AWS_IAM. The service auth policy allows a role, but calls get access denied. What else must allow the call?
    a: "The service network auth policy and the role's identity-based policy.\nEvery layer needs an explicit allow, and any explicit deny wins."
    trap: true
    facts: [evaluation]
  - id: vpc-lattice-013
    q: How does a workload prove its IAM identity when it calls an Amazon VPC Lattice service that requires authentication?
    a: "It signs the request with SigV4 or SigV4A using its credentials.\nSend `x-amz-content-sha256: UNSIGNED-PAYLOAD` because payload signing is not supported."
    facts: [signing]
  - id: vpc-lattice-014
    q: A platform team must let only principals of its AWS organization call any service in an Amazon VPC Lattice service network. Where and how?
    a: "In the service network auth policy, with an `aws:PrincipalOrgID` condition.\nThe network policy is the coarse rule for every service in it."
    facts: [conditions, roles, auth-type]
  - id: vpc-lattice-015
    q: An Amazon VPC Lattice service owner must allow only GET requests from callers in one VPC. Which auth policy condition keys fit?
    a: "`vpc-lattice-svcs:RequestMethod` and `vpc-lattice-svcs:SourceVpc`.\nPut them in the service auth policy for fine-grained control."
    facts: [conditions, roles]
  - id: vpc-lattice-016
    q: A legacy client in a connected VPC cannot sign requests. Can it call an Amazon VPC Lattice service that has an auth policy?
    a: "Only if the policy allows anonymous requests.\nUnsigned callers are anonymous principals."
    facts: [anonymous]
  - id: vpc-lattice-017
    q: Account B received an Amazon VPC Lattice service network through AWS RAM. Can B share it with account C?
    a: "No.\nOnly the owner can share an entity. B can associate its own VPCs and services with it."
    trap: true
    facts: [ram, network-consumer]
  - id: vpc-lattice-018
    q: A platform account owns an Amazon VPC Lattice service network and teams in other accounts must publish services in it. What does the platform account share?
    a: "The service network, through AWS RAM.\nConsumers can associate their services and VPCs, and the owner can remove any association."
    facts: [ram, network-consumer]
  - id: vpc-lattice-019
    q: Which control on an Amazon VPC Lattice VPC association limits which clients in that VPC reach the service network at all?
    a: "A security group on the association.\nAuth policies then decide per request at network and service level."
    facts: [association-sg]
  - id: vpc-lattice-020
    q: A team expects an Amazon VPC Lattice auth policy to protect an Amazon RDS database published as a resource configuration. Does it?
    a: "No.\nAuth policies are not supported on resource configurations. Use security groups and the database's own authentication."
    trap: true
    facts: [no-resources, association-sg]
---
Auth policies are IAM policy documents that decide who may call VPC Lattice services. AWS RAM shares the pieces across accounts. Mental model: the network owner sets the outer fence, each service owner sets the inner one.

### How it works

1. Set the auth type to `AWS_IAM` on the service network, the service or both, and attach a policy.
2. Clients sign requests with SigV4 or SigV4A using their own role.
3. VPC Lattice checks the caller's identity policy, the network policy and the service policy.
4. Share the service network or services with AWS RAM so other accounts can associate their own parts.

| Layer | Set by | Good for |
|---|---|---|
| Security group on the association | VPC owner | Which clients reach the network |
| Service network auth policy | Network owner | Coarse rules, such as one organization |
| Service auth policy | Service owner | Fine rules on caller, method and path |

For the design, one platform account can own a central service network, or each domain can own its own. Either way, decide who may add services and who may associate VPCs.

### Exam cues

- If the question says only callers in our organization, think `aws:PrincipalOrgID` in the service network auth policy.
- If the question says access denied although the service policy allows, check the network policy and the caller's identity policy.
- If the question says publish services across accounts from one network, think share the service network with AWS RAM.

### Remember

- `AWS_IAM` with no policy means deny.
- Identity, network and service policies must all allow. Explicit deny wins.
- Shareable: services, service networks, resource configurations.
- A shared entity cannot be shared again by the consumer.

> **Trap:** Auth policies check the caller. VPC Lattice does not validate target certificates, and auth policies do not apply to resource configurations.
