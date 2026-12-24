---
title: Capacity planning from a load test
level: professional
order: 30
facts:
  - id: pipeline
    text: AWS guidance recommends automated load testing in the deployment pipeline and comparing results with historical benchmarks to catch regressions.
    source: https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/qa.nt.2-validate-system-reliability-with-performance-testing.html
  - id: az-headroom
    text: "To lose one Availability Zone without a scaling action, multiply the base capacity by zones / (zones - 1); across three zones that is 50% extra, so each zone normally runs at about two thirds of what it can carry."
    source: https://aws.amazon.com/blogs/containers/best-practices-for-resilience-and-availability-on-amazon-ecs/
  - id: db-conn
    text: The maximum number of RDS database connections depends on the engine and on the memory of the DB instance class.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html
  - id: subnet-ips
    text: Five IP addresses in each VPC subnet are reserved and cannot be assigned to resources.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
  - id: nat-ports
    text: Each NAT gateway IPv4 address supports up to 55,000 simultaneous connections to each unique destination address, port and protocol, and more addresses can be added.
    source: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html
  - id: kms-quota
    text: AWS KMS throttles requests that exceed an API request quota; quotas differ by operation, Region and other factors, and most can be raised.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/requests-per-second.html
  - id: ec2-test
    text: The EC2 testing policy covers high-volume network stress tests and prohibits volumetric network-based DDoS simulations from EC2.
    source: https://aws.amazon.com/ec2/testing/
  - id: odcr
    text: An On-Demand Capacity Reservation reserves EC2 capacity in a specific Availability Zone, and an immediate one has no term commitment.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
  - id: lcu
    text: An Application Load Balancer LCU reservation sets a minimum capacity for a sudden known spike while the load balancer still scales with traffic.
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/capacity-unit-reservation.html
  - id: scheduled
    text: Scheduled scaling changes an Auto Scaling group's capacity at set times for predictable load changes, both up and down.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html
  - id: predictive
    text: Predictive scaling forecasts daily or weekly patterns from historical load and suits applications with long initialization.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html
  - id: scale-in
    text: A target tracking policy also scales in when the metric falls, and its scale-in part can be disabled temporarily.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html
  - id: quota-cli
    text: "In the AWS CLI, list-aws-default-service-quotas returns default values, list-service-quotas returns the applied values, and request-service-quota-increase requests a new value for a quota code."
    source: https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html
  - id: default-applied
    text: "Service Quotas shows the AWS default value of a quota and the value applied to your account, which can be lower than the default in a new or little-used account."
    source: https://docs.aws.amazon.com/servicequotas/latest/userguide/gs-request-quota.html
cards:
  - id: service-quotas-015
    q: A load test shows EC2 CPU is low, but an application stops accepting work as its RDS database reaches its connection limit. What should capacity planning change?
    a: |-
      Plan database connections as their own limit.
      The maximum depends on the engine and the DB instance class memory, so adding application servers only adds connections.
    trap: true
    facts: [db-conn]
  - id: service-quotas-016
    q: "Three Availability Zones each run an EC2 fleet with a known load-tested maximum. The service must lose one zone without launching instances. Near what share of that maximum should each zone run?"
    a: "About **66%**.\nThe other two zones can then take over the load of the lost one. Overall that is 50% more capacity than the load needs."
    facts: [az-headroom]
  - id: service-quotas-017
    q: Many private instances open connections through one NAT gateway to one external API and new connections fail at peak. Which capacity limit should be checked?
    a: |-
      The NAT gateway connection limit per destination.
      Each IPv4 address allows 55,000 simultaneous connections to one destination; add addresses or spread the traffic.
    facts: [nat-ports]
  - id: service-quotas-018
    q: A team wants to prove its EC2-based load generators can flood an application with attack-style network traffic to test DDoS defences. Is that a normal load test?
    a: |-
      No. Volumetric network-based DDoS simulation from EC2 is prohibited.
      Ordinary stress tests follow the EC2 testing policy; DDoS simulation has its own policy.
    trap: true
    facts: [ec2-test]
  - id: service-quotas-020
    q: A flash sale will send a sudden spike to an Application Load Balancer at a known time. Waiting for it to scale is too slow. What can be done?
    a: |-
      Reserve LCUs for the event.
      That sets a minimum capacity while the load balancer keeps scaling above it.
    facts: [lcu]
  - id: service-quotas-021
    q: EC2 load jumps at a known campaign hour that happens only once. Should an Auto Scaling group rely on predictive scaling?
    a: |-
      No. Use a scheduled action.
      Predictive scaling forecasts repeating daily or weekly patterns; a one-off known time fits a schedule.
    trap: true
    facts: [predictive, scheduled]
  - id: service-quotas-022
    q: After a peak event an EC2 fleet stays at peak size and keeps costing money. Which part of the capacity plan was missing?
    a: |-
      Scale-in.
      Add a scheduled action to lower capacity, or keep target tracking with its scale-in part enabled.
    facts: [scheduled, scale-in]
  - id: service-quotas-025
    q: "A script compares planned capacity with the current limits of an account before each launch. Which AWS CLI command returns the limits in force, not the AWS defaults?"
    a: "`aws service-quotas list-service-quotas`.\n`list-aws-default-service-quotas` returns the defaults, and `request-service-quota-increase` requests more."
    facts: [quota-cli]
  - id: service-quotas-024
    q: "A new AWS account reaches a limit below the default quota in the documentation. Is that possible?"
    a: "Yes. The value applied to an account can be lower than the AWS default, for example in a new account.\nService Quotas shows both values."
    trap: true
    facts: [default-applied]
---
Capacity planning turns measured behavior into the resources, limits and reservations a workload needs for its next peak. A load test gives the unit: what one slice of traffic costs on each tier and which limit is hit first.

### How it works

1. Load test a production-like environment and record a baseline: traffic, resource use and the first limit reached on each tier.
2. Forecast demand from history and planned business events.
3. Add headroom for the failure you must survive, such as one Availability Zone.
4. Check limits that are not CPU, then quotas and prices.
5. Guarantee what cannot be scaled in time, and plan the way back down.
6. Repeat after large changes and keep a regression check in the pipeline.

| Limit | What it caps |
|---|---|
| Database connections | clients on a DB instance |
| Subnet IP addresses | instances, tasks and interfaces that fit |
| NAT gateway ports | connections to one destination |
| KMS request quota | cryptographic calls per second |
| Lambda concurrency | parallel requests |

| Demand | Prepare with |
|---|---|
| Recurring pattern | predictive scaling |
| Known time | scheduled scaling |
| Unknown changes | target tracking |
| Capacity must exist | Capacity Reservations, LCU reservation |

### Exam cues

- If the question says CPU is fine but requests fail at peak, think of another limit: connections, IPs, ports or request quotas.
- If the question says survive an AZ loss without scaling, think static stability and overprovision.
- If the question says guaranteed capacity, think Capacity Reservations, because scaling policies do not reserve any.
- If the question says a new account hits a limit below the documented default, think the applied quota value, because it can be lower in a new or little-used account.

### Remember

- Three AZs: 50% extra to tolerate one lost.
- NAT gateway: 55,000 connections per destination per IPv4 address.
- Each subnet loses 5 addresses.
- Plan with the applied quota value, not the AWS default.

> **Trap:** Auto Scaling raises instance counts but not quotas, database connections or subnet space.
