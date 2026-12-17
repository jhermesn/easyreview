---
title: Shared references and catalog copies
level: associate
order: 80
facts:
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
AWS Service Catalog can share a portfolio reference across accounts or deploy catalog copies with CloudFormation StackSets. The choice affects how updates reach recipient accounts.

### How it works

1. Share a portfolio account to account or through AWS Organizations. The imported reference follows changes to the source portfolio's products and constraints.
2. To give local users access, the recipient can add an imported product to a local portfolio and grant users access to it.
3. The recipient cannot add products to the imported portfolio or change its products. Catalog copies deployed with StackSets need redeployment to receive updates.

### Exam cues

- If the question says portfolio changes should reach recipient accounts, think a shared reference, because its products and constraints follow the source.
- If the question says grant local users access to an imported product, think a local portfolio, because the recipient can add the product and grant access there.
- If the question says update a catalog deployed as StackSets copies, think redeployment, because copies do not receive updates through a shared reference.

### Remember

- Account-to-account and AWS Organizations sharing import a reference that follows source changes.
- Recipients cannot add or change products in an imported portfolio.

> **Trap:** An imported portfolio is not a catalog copy deployed with StackSets. The reference follows source changes, while the copies need redeployment.
