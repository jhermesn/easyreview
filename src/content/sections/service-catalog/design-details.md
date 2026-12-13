---
title: "PLACEHOLDER service-catalog/design-details"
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
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
