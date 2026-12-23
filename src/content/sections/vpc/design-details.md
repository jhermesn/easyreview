---
title: Traffic inspection and FTP ports
level: associate
order: 130
facts:
  - id: mirror-non-vpc-filter
    text: "A Traffic Mirroring filter can isolate non-VPC traffic by rejecting egress packets destined for the local VPC CIDR and ingress packets sourced from it, then accepting remaining traffic."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/Traffic_Mirroring_Scenarios.html#tm-example-non-vpc
  - id: gateway-ingress-inspection
    text: "A gateway route table, which you attach to an internet or virtual private gateway, can direct incoming traffic for a VPC subnet to a security appliance network interface."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/route-table-options.html#appliance-routing-configuration
  - id: local-route-replacement
    text: "A VPC local route can target an appliance network interface instead of local routing; its target can later be restored to local."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/replace-local-route-target.html
  - id: ftp-transfer-ports
    text: "For an AWS Transfer Family FTP server in a VPC, configure TCP port 21 for control and ports 8192 through 8200 for data."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#create-server-in-vpc
  - id: appliance-src-dst
    text: "An EC2 instance that works as a middlebox appliance in a VPC, forwarding traffic of other hosts, must have source/destination checking disabled."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/route-table-options.html
cards:
  - id: vpc-125
    q: "A security team wants to inspect traffic entering or leaving an Amazon VPC while excluding traffic within the VPC. What can it use?"
    a: "Use a VPC Traffic Mirroring filter that excludes traffic within the local VPC and accepts the remaining traffic."
    facts: [mirror-non-vpc-filter]
  - id: vpc-139
    q: "How can an Amazon VPC inspect traffic arriving through its internet gateway before the traffic reaches an application subnet?"
    a: "Associate a gateway route table with the internet gateway and route the application subnet's incoming traffic to the inspection appliance network interface."
    facts: [gateway-ingress-inspection]
  - id: vpc-140
    q: "An Amazon VPC must send traffic covered by its local route through an appliance. Can the team replace the local route target and restore normal routing later?"
    a: "Yes. Replace the target with the appliance network interface, then restore the target to `local` when needed."
    facts: [local-route-replacement]
  - id: vpc-115
    q: "Which TCP ports should a security group allow for an AWS Transfer Family FTP server control and data channels?"
    a: "Port 21 for control and ports 8192 through 8200 for data."
    facts: [ftp-transfer-ports]
  - id: vpc-267
    q: "A VPC route table sends traffic to the network interface of an EC2 firewall appliance, but the appliance forwards nothing. Which EC2 setting should the team check?"
    a: "Source/destination checking. It must be **disabled** on an appliance that forwards traffic for other hosts."
    facts: [appliance-src-dst, local-route-replacement]
---
VPC traffic inspection can use Traffic Mirroring filters and routes to security appliances. An AWS Transfer Family FTP server in a VPC also needs separate control and data ports.

### How it works

1. To mirror traffic outside the local VPC, reject egress destined for the local VPC CIDR and ingress sourced from it in lower-numbered filter rules. Accept the remaining traffic.
2. To direct incoming subnet traffic to a security appliance, associate a route table with the internet gateway or virtual private gateway and target the appliance network interface.
3. To send traffic covered by a local route through an appliance, replace the local route target with the appliance network interface. Restore the target to `local` when needed.
4. For an AWS Transfer Family FTP server in a VPC, configure TCP port 21 for control and ports 8192 through 8200 for data.

### Exam cues

- If the question says mirror only traffic outside the local VPC, think reject local CIDR traffic first, because the remaining traffic can then be accepted.
- If the question says inspect incoming traffic before it reaches a subnet, think a gateway route table targeting the appliance network interface, because it can direct the subnet's incoming traffic to the appliance.
- If the question says send local-route traffic through an appliance temporarily, think replace the local route target, because it can later be restored to `local`.
- If the question says configure FTP for AWS Transfer Family, think separate control and data ports, because the channels use different TCP ports.

### Remember

- Traffic Mirroring rejects local VPC CIDR destinations on egress and local VPC CIDR sources on ingress before accepting the remaining traffic.
- AWS Transfer Family FTP uses TCP 21 for control and 8192 through 8200 for data.
- Disable source/destination checking on any EC2 appliance that forwards traffic.

> **Trap:** FTP control and data use different ports. Allowing TCP 21 alone does not cover the data channel ports.
