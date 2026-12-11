---
title: "PLACEHOLDER vpc/design-details"
level: associate
order: 130
facts:
  - id: mirror-non-vpc-filter
    text: "A Traffic Mirroring filter can isolate non-VPC traffic by rejecting egress packets destined for the local VPC CIDR and ingress packets sourced from it, then accepting remaining traffic."
    source: https://docs.aws.amazon.com/vpc/latest/mirroring/Traffic_Mirroring_Scenarios.html#tm-example-non-vpc
  - id: gateway-ingress-inspection
    text: "A route table associated with an internet gateway or virtual private gateway can direct incoming traffic for a VPC subnet to a security appliance network interface."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/route-table-options.html#appliance-routing-configuration
  - id: local-route-replacement
    text: "A VPC local route can target an appliance network interface instead of local routing; its target can later be restored to local."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/replace-local-route-target.html
  - id: ftp-transfer-ports
    text: "For an AWS Transfer Family FTP server in a VPC, configure TCP port 21 for control and ports 8192 through 8200 for data."
    source: https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#create-server-in-vpc
cards:
  - id: vpc-125
    q: "How should a VPC Traffic Mirroring filter capture only traffic entering from or leaving to outside the local VPC?"
    a: "Reject egress to the local VPC CIDR and ingress from the local VPC CIDR in lower-numbered rules, then accept all other traffic."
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
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
