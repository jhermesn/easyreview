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
  - id: ping-icmp-rule
    text: "Ping is ICMP traffic, so a security group must have an inbound ICMP rule before an instance answers ping."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html#sg-rules-ping
  - id: reachability-config-model
    text: "Reachability Analyzer checks a path against a model of the network configuration; it sends no packets, so it does not see problems such as a firewall inside the instance operating system."
    source: https://docs.aws.amazon.com/vpc/latest/reachability/how-reachability-analyzer-works.html
  - id: flow-log-role
    text: "Flow logs published to CloudWatch Logs need an IAM role that the flow logs service can assume, with permissions to create log groups and streams and put log events."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-iam-role.html
  - id: secondary-cidr
    text: "A VPC that runs short of IPv4 addresses can take a secondary IPv4 CIDR block, which adds a local route to its route tables; new subnets can then use the added range."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html#vpc-resize
  - id: public-ipv4-charge
    text: "AWS charges for every public IPv4 address, including those on running instances and Elastic IP addresses."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html
  - id: subnet-cidr-fixed
    text: "The CIDR block of a subnet cannot change after creation. For more addresses, create another subnet with a block that does not overlap."
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateSubnet.html
  - id: revoke-ingress
    text: "RevokeSecurityGroupIngress removes the inbound rules you name from a security group and leaves the group in place."
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RevokeSecurityGroupIngress.html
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
  - id: vpc-183
    q: "An Amazon EC2 instance in a VPC does not answer ping, although SSH works. Which security group change should the operator make?"
    a: "Add an inbound ICMP rule for the required source. Ping uses ICMP, which the SSH rule does not allow."
    facts: [ping-icmp-rule]
  - id: vpc-184
    q: "VPC Reachability Analyzer reports a path as reachable, but the application still refuses connections. What can it have missed?"
    a: "Anything outside the AWS network configuration, such as a firewall in the instance operating system. The analyzer models configuration and sends no packets."
    facts: [reachability-config-model]
  - id: vpc-185
    q: "A VPC flow log set to publish to CloudWatch Logs delivers nothing. Which IAM setup should the operator check?"
    a: "The flow log IAM role: the flow logs service must be able to assume it, and it needs permissions to create log groups and streams and put log events."
    facts: [flow-log-role]
  - id: vpc-186
    q: "An Amazon VPC has no free IPv4 space left for a new subnet. How can the operator add capacity without recreating the VPC?"
    a: "Associate a secondary IPv4 CIDR block with the VPC and create subnets from it. A local route for the new range is added automatically."
    facts: [secondary-cidr]
  - id: vpc-187
    q: "An AWS bill shows charges for public IPv4 addresses on running EC2 instances, not only for unattached Elastic IPs. Is that expected?"
    a: "Yes. AWS charges for every public IPv4 address, including those on running instances and Elastic IP addresses."
    facts: [public-ipv4-charge]
  - id: vpc-275
    q: "A VPC subnet has no free IPv4 addresses, but the VPC range still has space. How do you add capacity?"
    a: "Create a new subnet from the free part of the VPC range and launch there.\nA subnet cannot be resized. A secondary VPC CIDR is needed only when the VPC range itself is full."
    trap: true
    facts: [subnet-cidr-fixed, secondary-cidr]
  - id: vpc-276
    q: "An automation must close an open SSH rule in a security group and keep the other rules. Which EC2 API call does it use?"
    a: "`RevokeSecurityGroupIngress` with the port, protocol and source of that rule.\nThe group and its other rules stay."
    facts: [revoke-ingress]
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
- If the question says an instance answers SSH but not ping, think an inbound ICMP security group rule, because ping uses ICMP.
- If the question says Reachability Analyzer shows reachable but connections still fail, think the instance operating system or application, because the analyzer models only AWS network configuration.
- If the question says flow logs to CloudWatch Logs deliver nothing, think the flow log IAM role and its trust policy, because the service assumes that role to write logs.
- If the question says a VPC ran out of IPv4 space, think a secondary CIDR block, because it adds a new range without recreating the VPC.
- If the question says unexpected public IPv4 charges, think every public IPv4 address is billed, because attached and unattached addresses both incur charges.

### Remember

- Without client IP preservation, a Network Load Balancer target sees the load balancer private IP.
- A standalone instance target truncates mirrored packets that exceed its MTU.
- VPC console deletion removes subnets and several other VPC components.
- A subnet keeps its CIDR block for life. Add a subnet to get more addresses.

> **Trap:** Leaving Traffic Mirroring packet length unset does not prevent truncation at a standalone target whose MTU is exceeded.
