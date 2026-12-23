---
title: Instances with several network interfaces
level: professional
order: 260
facts:
  - id: mgmt-network
    text: A management network puts public traffic on the primary network interface and management traffic on a secondary interface in a separate, more restricted subnet of the same Availability Zone.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/scenarios-enis.html
  - id: own-groups
    text: Security groups are attributes of a network interface, so the public interface can allow web traffic while the management interface allows only SSH from known sources.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/scenarios-enis.html
  - id: appliance
    text: Network and security appliances such as NAT servers, proxies and load balancers often use several interfaces, each with its own IP addresses, security groups and source/destination checking.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/scenarios-enis.html
  - id: src-dst
    text: Source/destination checking is an attribute of a network interface and is on by default; it must be disabled when the instance does NAT, routing or firewalling.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html
  - id: dual-homed
    text: A dual-homed instance receives requests on one subnet and opens its own connections to servers on another, instead of routing packets between them.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/scenarios-enis.html
  - id: cross-vpc
    text: An instance can have a secondary interface from another VPC of the same account in the same Availability Zone; multi-homing across VPCs of different accounts is not possible.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/scenarios-enis.html
  - id: cidr-overlap
    text: When two VPCs cannot be peered because their CIDR ranges overlap, a secondary CIDR in one of them and a dual-homed instance let that instance communicate with both.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/scenarios-enis.html
  - id: failover
    text: When a network interface moves to a standby instance, its MAC address, Elastic IP addresses and private IP addresses move with it, so route tables and DNS need no change.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/scenarios-enis.html
  - id: brief-loss
    text: Moving a network interface to a hot standby still causes a brief loss of connectivity between the failure and the attachment.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/scenarios-enis.html
  - id: same-az
    text: A network interface can attach only to instances in its own Availability Zone.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html#using-eni
  - id: subnet-nacl
    text: A network ACL allows or denies traffic at the subnet level, so interfaces in different subnets can have different network ACLs.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html
cards:
  - id: ec2-274
    q: Administrators must reach EC2 web servers over a path separate from public traffic, with stricter rules on that path. What is the simplest design?
    a: "Add a secondary network interface in a restricted subnet of the same Availability Zone, with a security group that allows only SSH from trusted sources.\nPublic traffic stays on the primary interface."
    facts: [mgmt-network, own-groups, subnet-nacl]
  - id: ec2-275
    q: A firewall appliance on EC2 has one interface facing the internet and one facing the private subnets. Forwarded packets are dropped. Which setting should be checked on both interfaces?
    a: "Source/destination checking. It is on by default and set per network interface.\nDisable it on every interface that forwards traffic for others."
    trap: true
    facts: [src-dst, appliance]
  - id: ec2-276
    q: Software on EC2 is licensed to a MAC address, and clients use a fixed private IP. What lets a standby in the same zone take over without client changes?
    a: "Move the secondary network interface to the standby.\nIt keeps its MAC address, private IP addresses and Elastic IP addresses."
    facts: [failover, same-az]
  - id: ec2-277
    q: Two VPCs in one account have overlapping CIDR ranges and cannot be peered. How can one EC2 instance talk to workloads in both?
    a: "Attach a secondary network interface from the other VPC, using a non-overlapping secondary CIDR there.\nBoth interfaces must be in the same Availability Zone and in VPCs of the same account."
    facts: [cross-vpc, cidr-overlap]
  - id: ec2-278
    q: A design attaches an EC2 instance to VPCs in two different AWS accounts with two network interfaces. Will it work?
    a: "No. Multi-homing across VPCs works only inside one account.\nBoth network interfaces must come from VPCs of the same account."
    trap: true
    facts: [cross-vpc]
  - id: ec2-279
    q: A team plans to survive an Availability Zone outage by moving a network interface to a standby EC2 instance in another zone. What is wrong?
    a: "A network interface attaches only inside its own Availability Zone.\nIt protects against an instance failure, with a brief loss of connectivity, not against a zone failure."
    trap: true
    facts: [same-az, brief-loss]
---

One EC2 instance can sit in more than one subnet, and even in more than one VPC, by attaching extra network interfaces. Each interface has its own addresses and security groups, so think of an interface as a separate network identity that you can restrict or move on its own.

### How it works

1. The primary network interface stays with the instance. Secondary interfaces can be attached, detached and moved inside the same Availability Zone.
2. Put each kind of traffic on its own interface. Each one takes the security groups you give it and is covered by the network ACL of its subnet.
3. An instance that forwards packets for others needs source/destination checking disabled on the interfaces that carry them.
4. When an instance fails, move its secondary interface to a standby. The addresses and the MAC address move with it.

| Need | Design |
|---|---|
| Separate management path | Secondary interface in a restricted subnet of the same zone |
| NAT, proxy or firewall appliance | One interface per side, source/destination checking off |
| Application between two tiers | Dual-homed instance that opens its own connections to the back end |
| Two VPCs of one account that cannot be peered | Secondary interface from the other VPC |
| License tied to a MAC address | Secondary interface moved to the replacement |

### Exam cues

- If the question says separate management traffic from public traffic on the same servers, think a secondary network interface, because it has its own subnet and security groups.
- If the question says an appliance drops traffic addressed to other hosts, think source/destination checking, because it is on by default.
- If the question says low-cost failover that keeps MAC and private IP, think moving a network interface, because clients, routes and DNS stay unchanged.
- If the question says two accounts, eliminate multi-homed instances, because both VPCs must be in one account.

### Remember

- Interfaces of one instance: same Availability Zone, different subnets or VPCs.
- Security groups and source/destination checking are set per interface.
- Failover by moving an interface is quick, but not free of interruption.

> **Trap:** A second network interface does not add zone resilience. It cannot leave its Availability Zone.
