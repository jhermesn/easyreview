---
title: Data transfer costs
level: foundational
order: 60
facts:
  - id: inbound-free
    text: There is no charge for data transfer from the internet to AWS.
    source: https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html#data-transfer-out-internet
  - id: outbound-charged
    text: Data transfer from AWS out to the internet is charged, under the DataTransfer-Out-Bytes usage type.
    source: https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html#data-transfer-out-internet
  - id: free-100gb
    text: AWS customers get 100 GB of data transfer out to the internet free each month, aggregated across all AWS services and Regions except China and GovCloud.
    source: https://aws.amazon.com/ec2/pricing/on-demand/
  - id: inter-region
    text: For data transfer between Regions there is no charge for data coming into the destination Region; the charge is for data going out of the source Region.
    source: https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html#data-transfer-between-regions
  - id: cross-az
    text: Data transfer between Availability Zones in the same Region is charged for both inbound and outbound traffic of each resource, although some services have in-Region traffic at no cost.
    source: https://docs.aws.amazon.com/cur/latest/userguide/cur-data-transfers-charges.html#data-transfer-within-region
  - id: cross-az-ec2
    text: Data transferred in to and out from Amazon EC2, Amazon RDS, Amazon Redshift, DAX, ElastiCache and network interfaces across Availability Zones in the same Region is charged at 0.01 USD/GB in each direction.
    source: https://aws.amazon.com/ec2/pricing/on-demand/#Data_Transfer_within_the_same_AWS_Region
  - id: s3-same-region
    text: Data transferred from an Amazon S3 bucket to any AWS service in the same Region, such as Amazon EC2, is free.
    source: https://aws.amazon.com/s3/pricing/
  - id: ec2-s3-free
    text: Data transferred directly between Amazon S3 and EC2 instances in the same Region is free in both directions.
    source: https://aws.amazon.com/ec2/pricing/on-demand/#Data_Transfer_within_the_same_AWS_Region
  - id: public-ip-in-region
    text: "Within a Region, data sent to or from a public or Elastic IPv4 address is charged in each direction, while EC2 traffic over private IPs to an ALB or Classic Load Balancer in the same VPC is free."
    source: https://aws.amazon.com/ec2/pricing/on-demand/
  - id: public-ipv4-charge
    text: "AWS charges for every public IPv4 address, including those on running instances and Elastic IP addresses."
    source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html#vpc-public-ipv4-addresses
  - id: same-az-private-free
    text: "Data transferred between EC2, RDS, Redshift and ElastiCache instances and network interfaces in the same Availability Zone over private IPs is free."
    source: https://aws.amazon.com/ec2/pricing/on-demand/
  - id: s3-bucket-transfer
    text: "Moving data from one Amazon S3 bucket to another within a single AWS Region has no data transfer charge."
    source: https://aws.amazon.com/s3/pricing/
  - id: s3-request-charges
    text: "Amazon S3 charges for requests to buckets and objects based on request type and quantity."
    source: https://aws.amazon.com/s3/pricing/
  - id: s3-transfer-acceleration
    text: "Amazon S3 Transfer Acceleration pricing is additional to data transfer pricing, but AWS waives the acceleration charge for an upload it expects will be no faster than a regular S3 transfer."
    source: https://aws.amazon.com/s3/pricing/
cards:
  - id: billing-and-cost-management-019
    q: Does AWS charge for data uploaded from the internet into AWS?
    a: No. Inbound data transfer from the internet is free; outbound to the internet is charged.
    facts: [inbound-free, outbound-charged]
  - id: billing-and-cost-management-020
    q: An application copies data from us-east-2 to ap-south-1. Which side of the transfer does AWS charge?
    a: The data going out of the source Region (us-east-2). Data coming into the destination Region is free.
    facts: [inter-region]
  - id: billing-and-cost-management-021
    q: Two EC2 instances in different Availability Zones of the same Region exchange data. Is that transfer free?
    a: No. Cross-AZ transfer is charged in each direction, 0.01 USD/GB for EC2.
    trap: true
    facts: [cross-az, cross-az-ec2]
  - id: billing-and-cost-management-022
    q: How do AWS data transfer charges differ for traffic coming from and going to the internet?
    a: Data transfer into AWS from the internet is free. Transfer from AWS to the internet can incur charges.
    facts: [inbound-free, outbound-charged]
  - id: billing-and-cost-management-028
    q: An application on Amazon EC2 reads objects from an Amazon S3 bucket in the same Region. Is the data transfer from S3 to EC2 charged?
    a: No. Data transfer from S3 to any AWS service in the same Region is free.
    trap: true
    facts: [s3-same-region]
  - id: billing-and-cost-management-031
    q: An EC2 instance writes backups to an Amazon S3 bucket in the same Region. Is that data transfer charged?
    a: No. Direct transfer between S3 and EC2 in the same Region is free in both directions.
    facts: [ec2-s3-free]
  - id: billing-and-cost-management-037
    q: "How are transfers between Availability Zones in the same AWS Region generally charged?"
    a: "They are charged in both directions, although some services have no charge for in-Region traffic."
    facts: [cross-az]
  - id: billing-and-cost-management-039
    q: "How is data transfer between AWS Regions charged?"
    a: "AWS charges for data leaving the source Region; data entering the destination Region is free."
    facts: [inter-region]
  - id: billing-and-cost-management-047
    q: "Two chatty EC2 instances move terabytes between them. How can the transfer be free?"
    a: "Keep them in the same Availability Zone and use private IP addresses."
    facts: [same-az-private-free]
  - id: billing-and-cost-management-052
    q: "Does copying objects from one Amazon S3 bucket to another in the same Region cost anything?"
    a: "There is no data transfer charge for the copy. S3 request charges can still apply."
    facts: [s3-bucket-transfer, s3-request-charges]
  - id: billing-and-cost-management-053
    q: "Can an internet upload to Amazon S3 incur a Transfer Acceleration charge?"
    a: "Yes. Acceleration pricing is additional to data transfer pricing, but AWS waives the acceleration charge if it expects the upload will be no faster than a regular S3 transfer."
    facts: [s3-transfer-acceleration]
revised:
  - date: 2026-12-03
    note: S3 waives the Transfer Acceleration charge for uploads it expects will be no faster than a regular transfer.
    cards: [billing-and-cost-management-053]

---
Data transfer pricing depends on direction and distance. Data coming in from the internet is free. Data leaving AWS for the internet, crossing Regions, or crossing Availability Zones is generally charged.

### How it works

| Path | Charged? |
|---|---|
| Internet into AWS | Free |
| AWS out to the internet | Charged; first 100 GB per month free across all services |
| Between Regions | Charged on the way out of the source Region; free coming in |
| Between AZs in one Region | Charged in each direction (0.01 USD/GB for EC2, RDS and similar); some services are free in-Region |

1. Keep chatty components in the same AZ when the design allows, or accept the cross-AZ charge as the price of high availability.
2. Serve users through edge caches such as Amazon CloudFront to cut repeated transfer from the origin.
3. Check each service's pricing page, because rules vary by service.

### Exam cues

- If the question says an internet upload uses S3 Transfer Acceleration, think a possible acceleration charge, because acceleration pricing is separate; AWS waives it when it expects no speed improvement over a regular upload.
- If the question says copy objects between S3 buckets in one Region, think no data transfer charge, because S3 does not charge for that transfer; request charges can still apply.
- If the question says uploading data to AWS costs, think free inbound.
- If the question says copying data to another Region, think charged out of the source Region.
- If the question says traffic between AZs, think a small charge in each direction.
- If the question says S3 to EC2 in the same Region, think no data transfer charge, because in-Region transfer out of S3 to AWS services is free.

### Remember

- Inbound from the internet: free.
- 100 GB out to the internet free per month, across all services and Regions (except China and GovCloud).
- Cross-AZ for EC2: 0.01 USD/GB each way.
- S3 to an AWS service in the same Region: free.
- S3 Transfer Acceleration has separate pricing; uploads expected to gain no speed incur no acceleration charge.

> **Trap:** Multi-AZ designs are not free of transfer costs. Replication and traffic between AZs are charged for many services.
