---
title: "Cost tags for SageMaker AI domains"
level: associate
order: 55
facts:
  - id: arn-tags
    text: "SageMaker AI automatically adds ARN tags, such as sagemaker:domain-arn and sagemaker:user-profile-arn, to its resources, whether or not custom tag propagation is on."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/custom-tags.html
  - id: profile
    text: "All resources that a SageMaker AI user profile creates carry a domain ARN tag and a user profile ARN tag."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/domain-user-profile-add.html
  - id: propagation
    text: "Custom tag propagation copies the custom tags of the domain, user profile and space to the SageMaker AI resources created in Studio, JupyterLab, Code Editor and Canvas."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/custom-tags.html
  - id: domain-level
    text: "Custom tag propagation is set only for the whole domain, through the TagPropagation attribute, and not for one user profile or space."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/custom-tags.html
  - id: off
    text: "TagPropagation is DISABLED by default, and a tag added later reaches only resources created after it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/custom-tags-add.html
  - id: limit
    text: "A SageMaker AI resource can have 50 tags; propagated and ARN tags count, and creation fails above the limit."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/custom-tags.html
  - id: permission
    text: "Users need the sagemaker:AddTags permission to create resources with custom tag propagation."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/custom-tags-add.html
  - id: activation
    text: "AWS-generated and user-defined tags must each be activated as cost allocation tags before they appear in Cost Explorer."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html#cost-alloc-tags
cards:
  - id: billing-and-cost-management-128
    q: "Finance wants Amazon SageMaker AI Studio costs per user, and nobody has tagged anything by hand. Which tag already separates them?"
    a: "The **user profile ARN tag**, which SageMaker AI adds to the resources a profile creates.\nActivate it as a cost allocation tag to use it in Cost Explorer."
    facts: [arn-tags, profile, activation]
  - id: billing-and-cost-management-129
    q: "Notebooks and endpoints created from an Amazon SageMaker AI domain must inherit its project tag. What should be turned on?"
    a: "**Custom tag propagation** on the domain.\nIt copies domain, user profile and space tags to new resources."
    facts: [propagation, domain-level]
  - id: billing-and-cost-management-130
    q: "Can an Amazon SageMaker AI administrator turn on custom tag propagation for one user profile only?"
    a: "No. It is set for the **whole domain**, so every user and space follows it."
    trap: true
    facts: [domain-level]
  - id: billing-and-cost-management-131
    q: "A new tag is added to an Amazon SageMaker AI domain with tag propagation on. Do resources that already exist get it?"
    a: "No. Only resources created afterwards get the new tag."
    trap: true
    facts: [off]
  - id: billing-and-cost-management-132
    q: "After custom tag propagation is enabled on an existing Amazon SageMaker AI domain, users with a custom IAM policy cannot create resources. What is a likely gap?"
    a: "The `sagemaker:AddTags` permission.\nAlso check the limit of 50 tags for each resource."
    facts: [permission, limit]
---
Many people share one SageMaker AI domain, so the bill needs a way to tell them apart. ARN tags identify the domain and the user, and custom tags add your own dimensions, such as project or team.

### How it works

1. SageMaker AI adds its ARN tags to resources by itself.
2. For your own tags, turn on custom tag propagation on the domain.
3. Tag the domain, the user profiles and the spaces. New resources take on all of those tags.
4. Activate the tag keys as cost allocation tags, then group by them in Cost Explorer.

| Need | Tag |
|---|---|
| Cost per user | User profile ARN tag |
| Cost per domain | Domain ARN tag |
| Cost per project or team | Custom tag with propagation |

### Exam cues

- If the question says cost per data scientist in Studio, think the user profile ARN tag, because it is added automatically.
- If the question says tags of the domain must reach what users create, think custom tag propagation, because it copies them.

### Remember

- Propagation: off by default, one setting for the whole domain.
- Limit: 50 tags for each resource, ARN tags included.
- Users need `sagemaker:AddTags`.

> **Trap:** A tag on a resource does not appear in Cost Explorer until its key is activated for cost allocation.
