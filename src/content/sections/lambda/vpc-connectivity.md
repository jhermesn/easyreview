---
title: VPC connectivity
level: associate
order: 70
facts:
  - id: managed-vpc
    text: Lambda functions run in a Lambda-managed VPC; a customer VPC attachment provides access to customer VPC resources.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html#configuration-vpc
  - id: public-subnet
    text: Connecting Lambda to a public subnet does not give the function a public IP address or internet access.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html#configuration-vpc-attaching
  - id: ipv4-nat
    text: A VPC-connected Lambda function can reach the IPv4 internet from private subnets through a NAT gateway in a public subnet with internet-gateway routing.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html#configuration-vpc-internet
  - id: vpc-endpoint
    text: An S3 gateway endpoint provides an alternative path from the VPC to S3.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html#configuration-vpc-internet
  - id: eni-role
    text: AWSLambdaVPCAccessExecutionRole grants the execution role permissions to create and manage the network interfaces used for a VPC attachment.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html#configuration-vpc-permissions
  - id: eni-invoke
    text: Network-interface management permissions are needed to create the VPC attachment, not for each subsequent function invocation.
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html#configuration-vpc-permissions
  - id: efs-accesspoint
    text: An EFS access point can limit a Lambda client to a specific file-system path.
    source: https://aws.amazon.com/blogs/aws/new-a-shared-file-system-for-your-lambda-functions/
  - id: default-internet
    text: "By default a Lambda function can reach the public internet; once attached to a VPC it reaches only what that VPC can reach, so internet access then needs a VPC path such as a NAT gateway."
    source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html
  - id: ec2-throttled
    text: EC2ThrottledException means EC2 throttled Lambda during function initialization.
    source: https://docs.aws.amazon.com/lambda/latest/api/API_Invoke.html
  - id: subnet-address-limit
    text: SubnetIPAddressLimitReachedException means a subnet has insufficient IP addresses for Lambda network interfaces.
    source: https://docs.aws.amazon.com/lambda/latest/api/API_Invoke.html
diagrams:
  - id: lambda-vpc-ipv4-egress
    title: IPv4 internet access uses a private-to-public route
    width: 900
    height: 320
    nodes:
      - id: lambda
        label: Lambda VPC link
        icon: lambda
        x: 30
        y: 100
        w: 170
        h: 72
        tone: compute
      - id: nat
        label: VPC egress
        icon: virtual-private-cloud
        x: 330
        y: 100
        w: 170
        h: 86
        tone: network
        sub: public-subnet NAT
      - id: internet
        label: Internet
        icon: res-client
        x: 630
        y: 100
        w: 170
        h: 72
        tone: user
    edges:
      - from: lambda
        to: nat
        step: 1
        label: private route
      - from: nat
        to: internet
        step: 2
        label: internet gateway
    steps:
      - The function VPC attachment uses a private-subnet route to a NAT gateway in a public subnet.
      - The public subnet routes through an internet gateway for IPv4 internet access.
  - id: lambda-cross-account-efs-path
    title: Cross-account EFS needs a network path and file permissions
    width: 900
    height: 260
    groups:
      - label: Function account VPC
        x: 20
        y: 20
        w: 300
        h: 210
        tone: network
        icon: group-virtual-private-cloud-vpc
      - label: File-system account VPC
        x: 570
        y: 20
        w: 310
        h: 210
        tone: network
        icon: group-virtual-private-cloud-vpc
    nodes:
      - id: function
        label: Lambda
        icon: lambda
        x: 70
        y: 100
        w: 170
        h: 72
        tone: compute
      - id: efs
        label: EFS mount
        icon: efs
        x: 640
        y: 100
        w: 170
        h: 72
        tone: storage
    edges:
      - from: function
        to: efs
        step: 1
        label: routed NFS
    steps:
      - Use routed VPC connectivity, allow NFS port 2049, and authorize the Lambda client to mount EFS through an access point.
cards:
  - id: lambda-084
    q: A Lambda function needs to access a private resource in a customer VPC. What should the team configure?
    a: Attach the function to the customer VPC. Lambda runs in a Lambda-managed VPC, and the attachment provides access to customer VPC resources.
    facts: [managed-vpc]
  - id: lambda-015
    q: Does placing a VPC-connected Lambda function in a public subnet give it IPv4 internet access?
    a: No. It does not receive a public IP. Use private-subnet routing through a NAT gateway in a public subnet for IPv4 internet access; an S3 gateway endpoint can provide a separate S3 path.
    trap: true
    facts:
      - public-subnet
      - ipv4-nat
      - vpc-endpoint
  - id: lambda-048
    q: A team cannot attach a Lambda function to a VPC because network-interface creation is denied. What role permission should it inspect?
    a: Check the execution role network-interface management permissions, supplied by AWSLambdaVPCAccessExecutionRole. Those permissions establish the attachment, rather than authorizing every invocation.
    facts:
      - eni-role
      - eni-invoke
  - id: lambda-073
    q: "A Lambda function calls a public API successfully, but after it is attached to private subnets to reach RDS, the API calls time out. Why?"
    a: "Attached to a VPC, the function reaches **only what the VPC can reach**. Give the private subnets a route to a **NAT gateway** for internet access."
    trap: true
    facts: [default-internet]
revised:
  - date: 2026-12-13
    note: "Flashcards were rewritten to match the depth of every exam that maps this section."
    cards: [lambda-084]
---
A Lambda VPC attachment lets function code reach resources in your private network. Lambda runs in a Lambda-managed VPC; attaching it to a customer VPC provides access to resources there.

### How it works

1. Attach the function to the customer VPC to provide access to its resources. Give the execution role the interface-management permissions supplied by `AWSLambdaVPCAccessExecutionRole` to establish the attachment.
2. Network-interface management permissions are needed to create the VPC attachment, not for each subsequent function invocation.
3. For IPv4 internet access, route private-subnet traffic through a NAT gateway in a public subnet with internet-gateway routing. Selecting a public subnet alone gives the function neither a public IP nor internet access.
4. For S3 access, an S3 gateway endpoint provides a VPC path to the service.

### Exam cues

- If the question says EC2ThrottledException during Lambda initialization, think EC2 throttling, because subnet address and network interface limits use separate exceptions.
- If the question says Lambda lost IPv4 internet access after VPC attachment, think private-subnet NAT routing, because attachment does not assign a public IP.

### Remember

- Public subnet placement alone does not provide Lambda internet access.
- An EFS access point can restrict the accessible file-system path.

> **Trap:** Selecting a public subnet alone does not give a VPC-connected Lambda function a public IP address or internet access.
