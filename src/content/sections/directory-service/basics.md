---
title: "Directory Service basics"
level: foundational
order: 5
facts:
  - id: managed-ad
    text: "AWS Directory Service offers several ways to use Microsoft Active Directory with AWS services; directories hold users, groups and devices."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html#what_is
  - id: ad-connector
    text: "AD Connector is a proxy that connects compatible AWS applications to an existing on-premises Microsoft Active Directory. It forwards sign-in requests to the domain controllers of that directory."
    source: https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html
cards:
  - id: directory-service-009
    q: "For AWS resources that need Microsoft Active Directory, what directory capability does AWS Directory Service make available?"
    a: "Ways to use Microsoft Active Directory with AWS services, provided by AWS Directory Service."
    facts: [managed-ad]
  - id: directory-service-029
    q: "Which AWS Directory Service option lets AWS applications use an on-premises Microsoft Active Directory as it is?"
    a: "AD Connector.\nIt is a proxy that forwards sign-in requests to the existing directory."
    facts: [ad-connector]
---
AWS Directory Service brings Microsoft Active Directory to AWS, as a managed directory or a connection to an existing one.

### How it works

1. Choose a directory type in AWS Directory Service.
2. Users and groups live in the directory.
3. AWS services and applications use it for sign-in and access.

### Exam cues

- If the question says Microsoft Active Directory on AWS, think AWS Directory Service.

### Remember

- Several directory options, all built around Active Directory.

> **Trap:** Directory Service is for Active Directory; IAM manages AWS identities and permissions.
