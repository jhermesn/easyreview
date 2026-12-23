---
title: VPC operational checks
level: professional
order: 60
facts:
  - id: flow-status
    text: OK means normal logging, NODATA means no traffic during the interval, and SKIPDATA means some
      records were skipped because of internal capacity constraints or errors.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html#flow-logs-fields
  - id: credential-vpc
    text: Compare aws:Ec2InstanceSourceVpc with endpoint-only aws:SourceVpc to restrict EC2 role
      credentials to requests from their original VPC; account for AWS service calls on the role
      behalf.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-ec2instancesourcevpc
  - id: sg-exceptions
    text: Security groups do not filter Amazon DNS, DHCP, EC2 instance metadata, ECS task metadata,
      Windows activation, Time Sync, or reserved VPC router addresses.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html#security-group-basics
  - id: acl-exceptions
    text: Network ACLs do not filter Amazon DNS, DHCP, EC2 instance metadata, ECS task metadata, Windows
      activation, Time Sync, or reserved VPC router addresses.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html#nacl-basics
  - id: dns-filter
    text: Use Route 53 Resolver DNS Firewall to filter DNS requests through the VPC Resolver.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html#nacl-basics
  - id: same-region-peering-encryption
    text: "For VPC Encryption Controls to guarantee encryption across same-Region VPC peering, both VPCs must use enforce mode with no exclusions."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-encryption-controls.html#vpc-peering-support
  - id: nat-port-recovery
    text: "For NAT gateway port allocation failures, monitor the CloudWatch ErrorPortAllocation metric and add secondary IPv4 addresses to increase available ports."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-working-with.html#nat-gateway-edit-secondary
  - id: nat-secondary-eips
    text: "After creating a public NAT gateway, you can associate or disassociate secondary Elastic IP addresses."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-working-with.html#nat-gateway-edit-secondary
  - id: nat-instance-ami
    text: "The old AWS NAT AMI lost maintenance support in December 2023. A customer that needs a NAT instance can build its own NAT AMI using a current Amazon Linux version."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/VPC_NAT_Instance.html
  - id: sg-on-interface
    text: "Security groups are associated with network interfaces. Changing the security groups of an instance changes those of its primary network interface; secondary interfaces can have their own."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/changing-security-group.html
cards:
  - id: vpc-023
    q: A VPC Flow Log shows NODATA for one interval and SKIPDATA for another. Do both mean there was no
      traffic?
    a: No. NODATA means no traffic in the interval. SKIPDATA means records were skipped because of
      internal capacity constraints or errors.
    trap: true
    facts:
      - flow-status
  - id: vpc-020
    q: A team wants EC2 role credentials usable only through an endpoint in the VPC where they were
      issued. Which condition values should it compare?
    a: aws:Ec2InstanceSourceVpc and aws:SourceVpc. Scope the policy to EC2 role credentials and account
      for AWS services making calls on their behalf.
    facts:
      - credential-vpc
  - id: vpc-004
    q: Which AWS platform traffic bypasses VPC security-group and network-ACL filtering?
    a: Amazon DNS, DHCP, EC2 instance metadata, ECS task metadata, Windows activation, Time Sync, and
      reserved VPC router addresses. Use Resolver DNS Firewall for DNS filtering.
    trap: true
    facts:
      - sg-exceptions
      - acl-exceptions
      - dns-filter
  - id: vpc-143
    q: "Two Amazon VPCs in one Region require guaranteed encryption in transit over their peering connection. How should VPC Encryption Controls be configured?"
    a: "Enable enforce mode on both VPCs without exclusions. The peering connection alone does not supply this enforcement."
    facts: [same-region-peering-encryption]
  - id: vpc-144
    q: "An Amazon VPC NAT gateway reports CloudWatch ErrorPortAllocation errors during outbound requests. What configuration can increase its available ports?"
    a: "Add secondary IPv4 addresses to the NAT gateway and monitor `ErrorPortAllocation` for port allocation failures."
    facts: [nat-port-recovery]
  - id: vpc-145
    q: "Can an existing Amazon VPC public NAT gateway change its secondary Elastic IP associations after creation?"
    a: "Yes. Secondary Elastic IP addresses can be associated or disassociated after creation."
    facts: [nat-secondary-eips]
  - id: vpc-146
    q: "An Amazon VPC workload requires a NAT instance despite the old AWS NAT AMI reaching end of maintenance support. What image strategy is supported?"
    a: "Build a NAT AMI from a current Amazon Linux version and maintain the instance. The old AWS NAT AMI lost maintenance support in December 2023."
    facts: [nat-instance-ami]
  - id: vpc-268
    q: "An EC2 instance has two network interfaces. An administrator changes the security groups of the instance. Does the change apply to both interfaces?"
    a: "No. It changes the **primary network interface**. Security groups belong to interfaces, so the secondary one is changed separately."
    trap: true
    facts: [sg-on-interface]
---
VPC operations require interpreting flow log status, restricting where EC2 role credentials are used, and knowing which platform traffic bypasses network filters. These checks help distinguish missing records from idle traffic and identify the right control for DNS requests.

### How it works

1. Read the flow log status: `OK` means normal logging, `NODATA` means no traffic during the interval, and `SKIPDATA` means some records were skipped because of internal capacity constraints or errors.
2. To restrict EC2 role credentials to their original VPC, compare `aws:Ec2InstanceSourceVpc` with `aws:SourceVpc`. The latter applies to requests through a VPC endpoint. Scope the policy to EC2 role credentials and account for AWS services calling on the role's behalf. See the IAM condition key guidance.
3. Check the exceptions for both security groups and network ACLs. Neither filters Amazon DNS, DHCP, EC2 instance metadata, ECS task metadata, Windows activation, Time Sync, or reserved VPC router addresses. Use Route 53 Resolver DNS Firewall to filter DNS requests through the VPC Resolver.

For guaranteed encryption across same-Region peering, enable VPC Encryption Controls in enforce mode on both VPCs without exclusions.

For NAT gateway port allocation failures, monitor `ErrorPortAllocation` in CloudWatch and add secondary IPv4 addresses. Public NAT gateways allow secondary Elastic IP associations to change after creation. If a workload requires a NAT instance, build its NAT AMI from a current Amazon Linux version; the old AWS NAT AMI lost maintenance support in December 2023.

### Exam cues

- If the question says a flow log reports `SKIPDATA`, think skipped records, because capacity constraints or errors can prevent some records from being captured.
- If the question says EC2 role credentials must be used through an endpoint in their original VPC, think `aws:Ec2InstanceSourceVpc` and `aws:SourceVpc`, because the policy can compare the credential's VPC with the endpoint request's VPC.
- If the question says filter DNS requests through the VPC Resolver, think Route 53 Resolver DNS Firewall, because security groups and network ACLs do not filter Amazon DNS traffic.
- If the question says a security group change on an instance does not reach a second interface, think the interface setting, because the change applies to the primary network interface.

### Remember

- Same-Region peering encryption enforcement requires both VPCs in enforce mode without exclusions.
- Secondary NAT gateway addresses can be added to address port allocation failures.

- `OK` means normal logging; `NODATA` means no traffic during the interval; `SKIPDATA` means some records were skipped.
- `aws:SourceVpc` applies to requests through a VPC endpoint. Account for AWS service calls on the role's behalf when restricting EC2 role credentials.
- Security groups and network ACLs do not filter the listed AWS platform traffic.
- Each network interface has its own security groups.

> **Trap:** `SKIPDATA` does not mean the interval had no traffic. It means some flow log records were skipped.
