---
title: EC2 address resolution and reachability
level: associate
order: 220
facts:
  - id: eip-quota
    text: "Each AWS account has a default quota of five Elastic IP addresses per Region; addresses from a BYOIP pool do not count toward it."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#using-instance-addressing-limit
  - id: split-horizon-dns
    text: "EC2 private hostnames resolve only within the VPC; public hostnames resolve to private addresses for queries inside the VPC and public addresses for queries from the internet."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hostname-types.html
  - id: public-ip-nat
    text: "For EC2 internet access over IPv4, the instance uses its private address internally and the internet gateway translates traffic for its public IPv4 address."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html#ip-addresses-and-nat
  - id: enhanced-networking-free
    text: "Enhanced networking uses SR-IOV for higher bandwidth, higher packets per second and lower latency between instances, at no additional charge."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/enhanced-networking.html
  - id: private-ip
    text: Instances launched into an IPv6-only subnet get IPv6 addresses only, with no IPv4 address at all.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-vpc.html#ec2-ipv6-only-subnets
  - id: ipv6-reachability
    text: "EC2 network interfaces can have multiple IPv6 addresses, and AWS supports both public and private IPv6 addressing; routing and security rules control reachability."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#ipv6-addressing
  - id: private-ipv4
    text: "An EC2 interface in an IPv4-only or dual-stack subnet has a primary private IPv4 address and can have secondary private IPv4 addresses from that subnet."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html#eni-basics
  - id: ena-express
    text: "ENA Express uses the SRD protocol between two supported instances that both have it on. In one Region it raises the limit of a single flow from 5 to up to 25 Gbps, and it lowers tail latency inside an Availability Zone."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ena-express.html
  - id: eip-allocate
    text: "AllocateAddress reserves an Elastic IP address for the account. It does not attach the address to anything."
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_AllocateAddress.html
  - id: eip-associate
    text: "AssociateAddress attaches an allocated Elastic IP address to an instance or a network interface. If the address is in use on another instance, it moves."
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_AssociateAddress.html
cards:
  - id: ec2-094
    q: "How many Elastic IP addresses can an account allocate per Region by default?"
    a: "Five. The quota can be raised, and addresses brought with BYOIP do not count."
    facts: [eip-quota]
  - id: ec2-103
    q: "Two instances in the same VPC talk using each other public DNS names. Does the traffic leave the VPC?"
    a: "No. Inside the VPC the public DNS name resolves to the private IP address, so traffic stays private."
    facts: [split-horizon-dns]
  - id: ec2-117
    q: "For internet traffic from an Amazon EC2 instance with a public IPv4 address, what address translation does its VPC internet gateway perform?"
    a: "The internet gateway. The instance uses its private address internally; public IPv4 translation happens at the gateway."
    facts: [public-ip-nat]
  - id: ec2-122
    q: "Is there an extra charge for enabling EC2 enhanced networking for higher bandwidth and lower latency?"
    a: "No. Enhanced networking has no additional charge on supported instance types."
    facts: [enhanced-networking-free]
  - id: ec2-174
    q: "Can an EC2 instance in an IPv6-only subnet have no IPv4 address?"
    a: "Yes. An instance in an IPv6-only subnet receives IPv6 but no IPv4 address."
    facts: [private-ip]
  - id: ec2-200
    q: "An Amazon EC2 network interface has several IPv6 addresses. Does assigning IPv6 alone mean every address is reachable from the internet?"
    a: "No. AWS supports public and private IPv6 addressing, and reachability depends on routing and security rules."
    facts: [ipv6-reachability]
  - id: ec2-202
    q: "An Amazon EC2 private hostname cannot be resolved by an internet client. Where is that hostname intended to resolve?"
    a: "Within the VPC. Public hostnames provide the public-facing name and use split-horizon resolution."
    facts: [split-horizon-dns]
  - id: ec2-203
    q: "An application needs extra private IPv4 addresses on an existing Amazon EC2 network interface. What kind of addresses can the operator assign?"
    a: "Secondary private IPv4 addresses from the interface's subnet."
    facts: [private-ipv4]
  - id: ec2-297
    q: "One TCP flow between two EC2 instances in the same Region stops at 5 Gbps, although the instances support more. The application cannot change. What can raise the limit?"
    a: "ENA Express on both instances, if their types support it.\nIt raises a single flow to up to 25 Gbps, within the total limit of the instance."
    trap: true
    facts: [ena-express]
  - id: ec2-298
    q: "A failover script must move an existing Elastic IP address to a standby EC2 instance. Which API call does it use?"
    a: "`AssociateAddress`, which moves the address to the new instance.\n`AllocateAddress` would reserve a new address and change nothing on the instances."
    trap: true
    facts: [eip-associate, eip-allocate]
---
EC2 address behavior determines which addresses an instance uses and whether traffic stays within a VPC or can reach the internet. DNS answers depend on where a name is queried, while routing and security rules determine IPv6 reachability.

### How it works

1. In IPv4-only or dual-stack subnets, a network interface has a primary private IPv4 address and can have secondary private IPv4 addresses from that subnet. An instance in an IPv6-only subnet has no IPv4 address.
2. For internet access over IPv4, the instance uses its private address internally. The internet gateway translates traffic for the instance's public IPv4 address.
3. A private hostname resolves only within the VPC. A public hostname resolves to a private address for queries inside the VPC and to a public address for queries from the internet.
4. A network interface can have multiple IPv6 addresses. AWS supports public and private IPv6 addressing; routing and security rules control reachability.
5. Enhanced networking uses SR-IOV for higher bandwidth, more packets per second and lower latency between instances, with no additional charge.
6. The default Elastic IP quota is five addresses per Region. Addresses from a BYOIP pool do not count toward this quota.

### Exam cues

- If the question asks for the default Elastic IP quota, think five per Region, because BYOIP addresses do not count toward it.
- If the question says two instances in one VPC use each other's public DNS names, think private addresses, because public hostnames resolve to private addresses inside the VPC.
- If an internet client cannot resolve an EC2 private hostname, think VPC-only resolution, because private hostnames resolve only within the VPC.
- If the question asks which VPC component translates IPv4 traffic for an instance's public address, think internet gateway, because the instance uses its private address internally.
- If the question says an instance has several IPv6 addresses and asks whether all are internet-reachable, think no, because routing and security rules control reachability.
- If an application needs extra private IPv4 addresses on an interface, think secondary addresses from that subnet, because the interface can have more than its primary address.
- If the question asks whether enhanced networking costs extra, think no additional charge, because SR-IOV is included on supported instance types.
- If an instance is in an IPv6-only subnet, think IPv6 only, because it receives no IPv4 address.

### Remember

- The default Elastic IP quota is five per Region; BYOIP addresses are excluded.
- IPv4-only and dual-stack interfaces have a primary private IPv4 address and can have secondary private IPv4 addresses from the subnet.
- An IPv6-only subnet gives an instance no IPv4 address.
- Inside a VPC, a public hostname resolves to a private address; a private hostname resolves only in the VPC.
- IPv6 reachability depends on routing and security rules.
- Enhanced networking uses SR-IOV and has no additional charge.
- Allocate reserves an Elastic IP address; associate attaches it.
- ENA Express must be on at both ends.

> **Trap:** A public hostname does not always resolve to a public address. Queries from within the VPC get a private address, so the name alone does not mean traffic leaves the VPC.
