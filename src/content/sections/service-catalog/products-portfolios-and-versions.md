---
title: Products, portfolios, and versions
level: associate
order: 10
facts:
  - id: product
    text: A product packages AWS resources for deployment from an infrastructure template.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/what-is_concepts.html#what-is_concepts-product
  - id: template
    text: A CloudFormation template describes resources, their relationships, and parameters that users supply at launch.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/what-is_concepts.html#what-is_concepts-product
  - id: portfolio
    text: A portfolio groups products and manages who can use them and how.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/what-is_concepts.html#what-is_concepts-portfolio
  - id: access
    text: Administrators grant portfolio access to IAM users, groups, or roles; IAM permissions govern catalog actions.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/what-is_concepts.html#what-is_concepts-permissions
  - id: version
    text: Products can have multiple template versions, and a new version becomes available to users with portfolio access.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/what-is_concepts.html#what-is_concepts-versioning
  - id: instance
    text: For a CloudFormation product, a provisioned product is the deployed stack, a collection of resources managed together.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/what-is_concepts.html#what-is_concepts-provprod
  - id: constraint-scope
    text: Constraints govern a product within a specific portfolio and take effect immediately for versions not yet launched.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/constraints.html#constraints
  - id: constraint-types
    text: Constraint types include launch, template, notification, tag update, and StackSet.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/constraints.html#constraints
  - id: product-types
    text: The product creation guide lists CloudFormation, Terraform Cloud, and External product types; External supports Terraform Community Edition.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/productmgmt-cloudresource.html#productmgmt-cloudresource
  - id: terraform-engine
    text: Terraform Community Edition and Terraform Cloud products require a configured provisioning engine.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/getstarted-Terraform.html#getstarted-Terraform
  - id: external-transition
    text: The October 2023 documentation update introduced the transition from Terraform Open Source to External.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/history.html#document-history-archive
  - id: legacy-terraform
    text: Terraform Open Source is no longer valid for new products or provisioned products; existing resources support only update or termination before migration.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/update_terraform_open_source_to_external.html#update_terraform_open_source_to_external
  - id: remove-import
    text: "A recipient can remove an imported Service Catalog portfolio but cannot delete it."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/portfoliomgmt-create.html
  - id: autotag-identifiers
    text: "Service Catalog AutoTags include the ARNs of the provisioning principal, portfolio, product and provisioned product on supported resources."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/autotags.html
  - id: share-reference
    text: "Account-to-account and Organizations portfolio sharing imports a reference whose products and constraints follow changes to the source."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_sharing.html#catalogs_portfolios_sharing
  - id: stacksets-copy
    text: "A Service Catalog catalog deployed as copies with CloudFormation StackSets needs redeployment to propagate updates."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_sharing.html#catalogs_portfolios_sharing
  - id: imported-local-access
    text: "A recipient can add an imported product to a local portfolio and grant local users access to that portfolio."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_sharing.html#catalogs_portfolios_sharing
  - id: imported-restrictions
    text: "A recipient cannot add products to an imported portfolio or change its products."
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_sharing.html#shared-imported-portfolios-relationship
cards:
  - id: service-catalog-019
    q: Auditors need to know who can launch an AWS Service Catalog product and which role and parameter restrictions apply. Where should they look?
    a: The portfolio access associations and the product constraints in that portfolio. IAM permissions also govern catalog actions.
    facts:
      - access
      - constraint-scope
      - portfolio
  - id: service-catalog-023
    q: A platform team needs one AWS Service Catalog template offered to different teams with different launch rules. What should it configure?
    a: Put the product in separate portfolios and configure access and product constraints in each portfolio.
    facts:
      - portfolio
      - constraint-scope
  - id: service-catalog-024
    q: In AWS Service Catalog, how does a product version differ from a provisioned product?
    a: A version is an available template revision. A provisioned CloudFormation product is a running stack created from a selected version.
    facts:
      - version
      - instance
  - id: service-catalog-025
    q: "A platform team needs approved infrastructure templates that users can deploy with their own launch inputs. What should it use in AWS Service Catalog?"
    a: "A product based on a CloudFormation template. The template describes the resources and accepts parameters at launch."
    facts:
      - product
      - template
  - id: service-catalog-037
    q: "How can an organization control who can deploy approved AWS Service Catalog products?"
    a: "Group products in a portfolio and grant access to IAM users, groups, or roles. IAM permissions also govern catalog actions."
    facts:
      - portfolio
      - access

  - id: service-catalog-039
    q: "Can a recipient delete an imported AWS Service Catalog portfolio?"
    a: "No. The recipient can remove the imported portfolio locally."
    facts: [remove-import]
  - id: service-catalog-041
    q: "Which identifiers can AWS Service Catalog AutoTags attach to supported provisioned resources?"
    a: "The provisioning principal, portfolio, product and provisioned product ARNs."
    facts: [autotag-identifiers]
  - id: service-catalog-043
    q: "How do shared AWS Service Catalog portfolios differ from catalog copies deployed with CloudFormation StackSets?"
    a: "Shared portfolio references follow source changes. StackSets catalog copies need redeployment to receive updates."
    facts: [share-reference, stacksets-copy]
  - id: service-catalog-044
    q: "How can a recipient grant local users access to a product imported through AWS Service Catalog?"
    a: "Add the imported product to a local portfolio and grant users access to that portfolio."
    facts: [imported-local-access]
  - id: service-catalog-045
    q: "Can a recipient add or change products in an imported AWS Service Catalog portfolio?"
    a: "No. The source administrator controls its products; the recipient can use the imported products locally."
    facts: [imported-restrictions, imported-local-access]
---
AWS Service Catalog gives users approved infrastructure templates they can deploy themselves. A product is the offering, a portfolio is its access-controlled collection, and a provisioned product is a deployed instance.

### How it works

1. An administrator imports a CloudFormation template describing resources and their relationships, or configures a Terraform provisioning engine for a Terraform product. Parameters are inputs the user supplies at launch.
2. The administrator adds the product to a portfolio, grants access to IAM users, groups, or roles, and configures constraints. A constraint is a rule governing deployment through that portfolio.
3. An authorized user chooses a product version and launches it. For a CloudFormation product, Service Catalog creates a stack, a collection of resources managed together.
4. The administrator can publish additional versions. Users with portfolio access can select them.

### Exam cues

- If the question says keep a shared portfolio synchronized across accounts, think a shared reference, because StackSets catalog copies need redeployment for updates.
- If the question says give local users an imported product, think a local portfolio, because recipients can associate the product and grant access there.
- If the question says change products in an imported portfolio, think the source administrator, because recipients cannot add or change its products.
- If the question says which identifiers can AWS Service Catalog AutoTags attach to supported provisioned resources, think the provisioning principal, portfolio, product and provisioned product ARNs, because service Catalog AutoTags include the ARNs of the provisioning principal, portfolio, product and provisioned product on supported resources.

- If the question says can a recipient delete an imported AWS Service Catalog portfolio, think no. The recipient can remove the imported portfolio locally, because a recipient can remove an imported Service Catalog portfolio but cannot delete it.

- If the question says different teams need different rules for the same template, think separate portfolios, because constraints belong to a product within a portfolio.
- If the question says identify the deployed resources behind a CloudFormation catalog launch, think provisioned product, because that instance is a stack.

### Remember

| Concept | Purpose |
|---|---|
| Product | Infrastructure offering defined by a template |
| Version | Template revision available for selection |
| Portfolio | Products, access associations, and deployment rules |
| Provisioned product | Deployed instance of a product |

- Current product types are CloudFormation, Terraform Cloud, and External. External supports Terraform Community Edition.
- The October 2023 documentation update introduced the transition from Terraform Open Source to External. The legacy type cannot create new products or provisioned products; existing resources support only update or termination before migration.
- IAM permissions govern catalog actions as well as portfolio access.
- Constraints take effect immediately for versions that have not been launched.

> **Trap:** A product and a provisioned product have different lifecycles. Publishing a version makes it available for selection; it does not describe a newly deployed stack.
