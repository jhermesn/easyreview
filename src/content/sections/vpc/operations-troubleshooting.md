---
title: Amazon VPC operations and troubleshooting
level: associate
order: 150
facts:
  - id: nlb-interface-flow
    text: "Network Load Balancer flow logs show frontend and backend connections; without client IP preservation, the target sees the load balancer private IP as the source. With TLS listeners, the flow logs record only rejected traffic."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-monitoring.html
  - id: mirror-target-mtu
    text: Traffic Mirroring truncates a packet that exceeds the target MTU when the target is a standalone instance.
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-network-limitations.html
  - id: igw-internet-access
    text: "For internet access through an internet gateway, the subnet route table needs a route to the gateway, the instance needs a public IPv4 or IPv6 address, and its security groups must allow the traffic."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
  - id: vpc-delete-prerequisites
    text: "Before deleting a VPC, terminate its EC2 instances and remove resources that created requester-managed network interfaces."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/delete-vpc.html
  - id: vpc-delete-console
    text: "The VPC console deletes subnets and several other VPC components when deleting the VPC."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/delete-vpc.html
cards:
  - id: vpc-180
    q: "Why can the source in an Amazon VPC flow log at a Network Load Balancer target differ from the client address?"
    a: "Without client IP preservation the target sees the load balancer private IP as the source."
    facts: [nlb-interface-flow]
  - id: vpc-182
    q: "A VPC Traffic Mirroring session leaves Packet Length unset, but the encapsulated packet exceeds a standalone instance target MTU. Why is the mirrored packet truncated?"
    a: "Traffic Mirroring truncates the oversized mirrored packet to the target MTU; check source and target MTUs."
    facts: [mirror-target-mtu]
  - id: vpc-171
    q: "An Amazon VPC instance in a public subnet cannot reach the internet. Which prerequisites should the operator check beyond the attached internet gateway?"
    a: "Check the subnet route to the internet gateway, a public IP address on the instance, and security controls permitting the traffic. Attaching the gateway alone is insufficient."
    facts: [igw-internet-access]
  - id: vpc-173
    q: "What must happen to EC2 instances before deleting their Amazon VPC?"
    a: "Terminate the instances and remove resources that created requester-managed network interfaces."
    facts: [vpc-delete-prerequisites]
  - id: vpc-174
    q: "What happens to subnets when an Amazon VPC is deleted using the VPC console?"
    a: "The console deletes the subnets and several other VPC components with the VPC."
    facts: [vpc-delete-console]
---
Amazon VPC operational troubleshooting uses flow-log evidence, packet-capture settings and routing prerequisites to explain observed traffic. VPC deletion also requires cleanup of dependent resources.

### How it works

1. Distinguish Network Load Balancer frontend and backend connections in flow logs. Without client IP preservation, the target sees the load balancer private IP as the source.
2. Check the target maximum transmission unit (MTU) when Traffic Mirroring sends truncated packets to a standalone instance. Packets exceeding that target MTU are truncated.
3. When an instance in a public subnet cannot reach the internet, check the subnet route to the internet gateway, a public address on the instance and security rules. An attached gateway alone is not enough.
4. Before deleting a VPC, terminate its EC2 instances and remove resources that created requester-managed network interfaces.
5. Account for subnet deletion when deleting the VPC through the VPC console. The console removes subnets and several other VPC components with it.

### Exam cues

- If the question says a target flow log shows the Network Load Balancer as source, think client IP preservation is disabled, because the target then sees the load balancer private IP.
- If the question says mirrored packets are truncated at a standalone instance, think target MTU, because packets exceeding it are truncated.
- If the question says an instance in a public subnet cannot reach the internet although an internet gateway is attached, think route, public address and security rules, because internet access needs all three.
- If the question says a VPC still contains EC2 instances or requester-managed interfaces, think dependent-resource cleanup, because deletion requires terminating the instances and removing resources that created those interfaces.
- If the question says delete a VPC through the console, think subnet deletion too, because the console deletes subnets with the VPC.

### Remember

- Without client IP preservation, a Network Load Balancer target sees the load balancer private IP.
- A standalone instance target truncates mirrored packets that exceed its MTU.
- VPC console deletion removes subnets and several other VPC components.

> **Trap:** Leaving Traffic Mirroring packet length unset does not prevent truncation at a standalone target whose MTU is exceeded.
