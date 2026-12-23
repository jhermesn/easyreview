---
title: Account Factory basics
level: associate
order: 25
facts:
  - id: template
    text: Account Factory uses a configurable template to standardize new accounts with pre-approved configurations.
    source: https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html#features
  - id: landing-zone
    text: Account Factory is how a Control Tower landing zone creates new member accounts.
    source: https://docs.aws.amazon.com/controltower/latest/userguide/account-factory.html
  - id: controls
    text: Account Factory automates the application of controls and policies to accounts it creates.
    source: https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html#related-services
  - id: organizations
    text: AWS Control Tower uses AWS Organizations to manage and create accounts.
    source: https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html#related-services
  - id: network-configuration
    text: "Account Factory network configuration controls VPC creation for new accounts; clearing VPC creation Regions or disabling internet-accessible subnets and setting private subnets to zero prevents automatic VPC creation."
    source: https://docs.aws.amazon.com/controltower/latest/userguide/configure-without-vpc.html#create-without-vpc
  - id: vpc-range
    text: "Account Factory network settings define the VPC of new accounts: the IP range is 172.31.0.0/16 by default, and the VPCs of different accounts can overlap."
    source: https://docs.aws.amazon.com/controltower/latest/userguide/configuring-account-factory-with-VPC-settings.html
cards:
  - id: control-tower-038
    q: A company needs new AWS accounts with a standard configuration in its AWS Control Tower landing zone. Which feature should it use?
    a: Account Factory. It standardizes account provisioning with a configurable template.
    facts: [template, landing-zone]
  - id: control-tower-039
    q: A team wants to create governed AWS accounts through AWS Control Tower. Does Account Factory replace AWS Organizations?
    a: No. Control Tower uses AWS Organizations to manage and create accounts, while Account Factory automates provisioning and applies controls.
    facts: [organizations, controls]
    trap: true
  - id: control-tower-041
    q: "An AWS Control Tower team provisions accounts for workloads that need no VPC. How can Account Factory avoid creating VPCs in new accounts?"
    a: "Change Account Factory network configuration: clear the VPC creation Regions, or disable internet-accessible subnets and set private subnets to zero."
    facts: [network-configuration]
  - id: control-tower-043
    q: "Accounts from AWS Control Tower Account Factory will be connected to each other through a transit gateway. What must be decided about their VPCs?"
    a: "The **IP range** of each account. Account Factory uses 172.31.0.0/16 by default, so VPCs of different accounts can overlap.\nSet ranges on purpose before accounts are created."
    trap: true
    facts: [vpc-range]
---
AWS Control Tower Account Factory provisions new accounts in a landing zone, a governed multi-account environment. It uses a standard account configuration and applies controls.

### How it works

1. Configure the Account Factory template for new accounts.
2. An administrator requests an account in the landing zone.
3. Control Tower uses AWS Organizations to create the account. Account Factory automates the application of controls and policies.

Account Factory also controls network provisioning for new accounts. For workloads without a VPC requirement, clear the VPC creation Regions, or disable internet-accessible subnets and set the maximum private subnet count to zero. New accounts then receive no automatically created VPC until the configuration changes. When accounts do get a VPC, choose the IP range on purpose, because the default is the same for all of them.

### Exam cues

- If the question says provision new accounts with a standard configuration, think AWS Control Tower Account Factory, because it uses a configurable account template.
- If the question says create governed accounts in a Control Tower landing zone, think Account Factory with AWS Organizations, because Control Tower uses Organizations to manage and create accounts.

### Remember

- Account Factory provisions landing zone accounts and automates the application of controls.
- Default VPC range: 172.31.0.0/16 in every account.

> **Trap:** Account Factory works with AWS Organizations. It does not replace Organizations.
