---
title: "Catalog access and direct IAM access"
level: associate
order: 45
facts:
  - id: catalog-iam
    text: "Portfolio access and IAM permissions are separate: you grant groups, roles or users access to a portfolio in Service Catalog, and they also need IAM permissions for the end user console."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_users.html
  - id: launch-role-limits
    text: "A Service Catalog launch role supplies the permissions to create the product resources, so end users can keep only the minimum permissions that the product needs."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/constraints-launch.html
  - id: ami-id-policy
    text: "An IAM policy can allow ec2:RunInstances only with specified AMI ARNs, so users can't launch instances from other images."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ExamplePolicies_EC2.html
  - id: ami-owner-policy
    text: "The ec2:Owner condition key limits launches to AMIs from an owner, such as amazon; it says who owns the image, not whether that image was approved."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ExamplePolicies_EC2.html
  - id: allowed-amis
    text: "The Allowed AMIs feature of Amazon EC2 sets criteria for an account, such as trusted providers. Public and shared AMIs can be seen and used only when they meet the criteria; AMIs that the account created are always usable."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-allowed-amis.html
cards:
  - id: service-catalog-049
    q: "Users have access to an AWS Service Catalog portfolio but still create unapproved databases directly. Why, and what fixes it?"
    a: "Their own IAM permissions still allow it. Portfolio access is separate and removes none of them.\nUse a launch role for the product and remove the direct create permissions from the users."
    trap: true
    facts: [catalog-iam, launch-role-limits]
  - id: service-catalog-050
    q: "A policy allows Amazon EC2 launches only when `ec2:Owner` is the company account. Does this limit users to approved images?"
    a: "No. It allows every image that the account owns.\nAllow `ec2:RunInstances` only for the ARNs of the approved AMIs."
    trap: true
    facts: [ami-owner-policy, ami-id-policy]
  - id: service-catalog-051
    q: "Which Amazon EC2 feature limits a whole account to AMIs from trusted providers, without a policy for each user?"
    a: "Allowed AMIs. Public and shared images must meet the criteria to be seen and used.\nImages that the account created itself are not restricted."
    facts: [allowed-amis]
---
AWS Service Catalog offers approved products, but it does not take away permissions that a user already has. This section covers what stops a user from launching the same resource outside the catalog, and how IAM can limit the images used by Amazon EC2.

### How it works

1. Publish approved products in a portfolio and share it with the users.
2. Add a launch constraint, so that Service Catalog assumes a role to create the resources.
3. Remove the direct create permissions from the users. Until then, they can skip the catalog.
4. For Amazon EC2, limit `ec2:RunInstances` to approved AMI ARNs, or set Allowed AMIs for the account.

### Exam cues

- If the question says users must create resources only through the catalog, think a launch role plus removed direct permissions, because the portfolio alone blocks nothing.
- If the question says only approved images, think AMI ARNs in the policy, because an owner condition accepts every image of that owner.
- If the question says only images from trusted providers for the account, think Allowed AMIs, because it applies to the account.

### Remember

- Portfolio access adds a path. It does not remove direct IAM permissions.
- `ec2:Owner` checks ownership, not approval.

> **Trap:** Sharing a portfolio with an account does not stop its users from calling other services directly.
