---
title: Service Catalog operations and troubleshooting
level: associate
order: 90
facts:
  - id: required-tags-remediation
    text: "The AWS Config required-tags rule can use a custom Systems Manager Automation runbook to remediate tag errors."
    source: https://docs.aws.amazon.com/config/latest/developerguide/required-tags.html
  - id: getresources-untagged
    text: "The Resource Groups Tagging API GetResources operation excludes resources that have never been tagged."
    source: https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html
  - id: remove-import
    text: "A recipient can remove an imported Service Catalog portfolio but cannot delete it."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/portfoliomgmt-create.html
  - id: autotag-identifiers
    text: "Service Catalog AutoTags include the ARNs of the provisioning principal, portfolio, product and provisioned product on supported resources."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/autotags.html
  - id: tagoption-template
    text: A Service Catalog TagOption is a managed key and value template for an AWS tag.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/tagoptions.html
  - id: tagoption-launch
    text: For supported product types, Service Catalog combines portfolio and product TagOptions at launch; Terraform Open Source and Terraform Cloud products do not support TagOptions.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/tagoptions.html
  - id: autotag-version
    text: "Service Catalog AutoTags also include the ID of the original provisioning artifact (product version), and they keep the original values when the provisioned product is updated."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/autotags.html
  - id: autotag-limits
    text: "AutoTags do not count against the 50-tag limit and are not supported for Terraform Open Source products."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/autotags.html
cards:
  - id: service-catalog-040
    q: "How can AWS Config remediate missing tags detected by its required-tags rule?"
    a: "Configure a custom Systems Manager Automation runbook for remediation."
    facts: [required-tags-remediation]
  - id: service-catalog-042
    q: "An operator investigating missing tags for AWS Service Catalog resources uses Resource Groups Tagging API GetResources, but never-tagged resources are absent. Should this result be used as the complete untagged-resource inventory?"
    a: "No. Account for the missing resources in the investigation: GetResources excludes resources that have never been tagged."
    facts: [getresources-untagged]
  - id: service-catalog-046
    q: How can AWS Service Catalog offer predefined tag choices when a user launches a CloudFormation product?
    a: Associate TagOptions with the product or portfolio. Service Catalog applies them during provisioning.
    facts: [tagoption-template, tagoption-launch]
  - id: service-catalog-039
    q: "A recipient account no longer needs an imported AWS Service Catalog portfolio. What action can its operator take locally?"
    a: "Remove the imported portfolio from the recipient account. The recipient cannot delete the portfolio."
    facts: ["remove-import"]
  - id: service-catalog-041
    q: "An operator needs tags that identify the AWS Service Catalog provisioning source of supported resources. Which feature should the operator use?"
    a: "Use Service Catalog AutoTags. They attach identifiers linking supported resources to their provisioning source."
    facts: ["autotag-identifiers"]
  - id: service-catalog-047
    q: "Costs must be tracked by AWS Service Catalog portfolio and product without asking users to type tags. Which feature fits, and how does it differ from TagOptions?"
    a: "**AutoTags**. Service Catalog applies them automatically with identifiers of the portfolio, product, version, provisioned product and user.\nTagOptions are key and value templates that you define yourself."
    facts: [autotag-identifiers, autotag-version, tagoption-template]
---
AWS Service Catalog operations include tag troubleshooting and portfolio cleanup. AWS Config can remediate tag errors, while Resource Groups Tagging API has a limit on which untagged resources it returns. TagOptions supply predefined tag choices, and AutoTags identify provisioning sources.

### How it works

1. Use the AWS Config required-tags rule to detect tag errors.
2. Configure a custom Systems Manager Automation runbook for remediation.
3. When using GetResources, account for its exclusion of resources that have never been tagged.
4. Associate TagOptions, managed key and value templates for tags, with a product or portfolio. Service Catalog combines both sets when the product launches.
5. Use AutoTags on supported resources to identify the provisioning principal, portfolio, product and provisioned product by their ARNs.
   They also carry the product version used at first launch and are not updated later.
6. Remove an imported portfolio locally when the recipient no longer needs it. The recipient cannot delete it.

### Exam cues

- If the question says remediate errors detected by required-tags, think a custom Automation runbook, because the Config rule can use it for remediation.
- If the question says GetResources misses a resource that never had tags, think its discovery limit, because the operation excludes never-tagged resources.

- If the question says offer predefined tags at Service Catalog launch, think TagOptions, because product and portfolio TagOptions are combined during launch.
- If the question says identify the provisioning source of supported resources, think AutoTags, because they include the provisioning principal, portfolio, product and provisioned product ARNs.
- If the question says a recipient no longer needs an imported portfolio, think remove it locally, because the recipient cannot delete it.

### Remember

- required-tags can use a custom Systems Manager Automation runbook.
- GetResources excludes resources that have never been tagged.
- TagOptions are managed key and value templates combined at product launch.
- AutoTags are applied automatically, keep their original values and do not count against the 50-tag limit.
- A recipient can remove an imported portfolio but cannot delete it.

> **Trap:** GetResources does not discover every resource without tags. Never-tagged resources are excluded.
