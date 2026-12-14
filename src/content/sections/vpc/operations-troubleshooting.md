---
title: Amazon VPC operations and troubleshooting
level: associate
order: 150
facts:
  - id: nlb-interface-flow
    text: "Network Load Balancer flow logs show frontend and backend connections; without client IP preservation, the target sees the load balancer private IP as the source."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-monitoring.html
  - id: mirror-target-mtu
    text: Traffic Mirroring truncates a packet that exceeds the target MTU when the target is a standalone instance.
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/traffic-mirroring-network-limitations.html
  - id: mirror-packet-length
    text: A Traffic Mirroring session can specify how many bytes of each packet to mirror.
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/create-traffic-mirroring-session.html
  - id: vpc-delete-prerequisites
    text: "Before deleting a VPC, terminate its EC2 instances and remove resources that created requester-managed network interfaces."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/delete-vpc.html
  - id: vpc-delete-console
    text: "The VPC console deletes subnets and several other VPC components when deleting the VPC."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/delete-vpc.html
cards:
  - id: vpc-180
    q: "Why can the source in an Amazon VPC flow log at a Network Load Balancer target differ from the client address?"
    a: "Without client IP preservation the target sees the load balancer private IP. The load balancer interface logs the frontend connection."
    facts: [nlb-interface-flow]
  - id: vpc-182
    q: "A VPC Traffic Mirroring session leaves Packet Length unset, but the encapsulated packet exceeds a standalone instance target MTU. Why is the mirrored packet truncated?"
    a: "Traffic Mirroring truncates the oversized mirrored packet to the target MTU; check source and target MTUs."
    facts: [mirror-target-mtu]
  - id: vpc-183
    q: How can a VPC Traffic Mirroring session capture only part of each packet?
    a: Set the session packet length to the required number of bytes.
    facts: [mirror-packet-length]
  - id: vpc-173
    q: "What must happen to EC2 instances before deleting their Amazon VPC?"
    a: "Terminate the instances and remove resources that created requester-managed network interfaces."
    facts: [vpc-delete-prerequisites]
  - id: vpc-174
    q: "What happens to subnets when an Amazon VPC is deleted using the VPC console?"
    a: "The console deletes the subnets and several other VPC components with the VPC."
    facts: [vpc-delete-console]
---
Amazon VPC operational troubleshooting uses flow-log evidence and packet-capture settings to explain observed traffic. VPC deletion also requires cleanup of dependent resources.

### How it works

1. Distinguish Network Load Balancer frontend and backend connections in flow logs. Without client IP preservation, the target sees the load balancer private IP as the source.
2. Check the target maximum transmission unit (MTU) when Traffic Mirroring sends truncated packets to a standalone instance. Packets exceeding that target MTU are truncated.
3. Set the Traffic Mirroring session packet length when only a specified number of bytes from each packet is needed.
4. Before deleting a VPC, terminate its EC2 instances and remove resources that created requester-managed network interfaces.
5. Account for subnet deletion when deleting the VPC through the VPC console. The console removes subnets and several other VPC components with it.

### Exam cues

- If the question says a target flow log shows the Network Load Balancer as source, think client IP preservation is disabled, because the target then sees the load balancer private IP.
- If the question says mirrored packets are truncated at a standalone instance, think target MTU, because packets exceeding it are truncated.
- If the question says capture only part of each packet, think session packet length, because it specifies how many bytes to mirror.
- If the question says a VPC still contains EC2 instances or requester-managed interfaces, think dependent-resource cleanup, because deletion requires terminating the instances and removing resources that created those interfaces.
- If the question says delete a VPC through the console, think subnet deletion too, because the console deletes subnets with the VPC.

### Remember

- Without client IP preservation, a Network Load Balancer target sees the load balancer private IP.
- Target MTU and session packet length both matter when investigating partial mirrored packets.
- VPC console deletion removes subnets and several other VPC components.

> **Trap:** Leaving Traffic Mirroring packet length unset does not prevent truncation at a standalone target whose MTU is exceeded.
