---
title: Combining data across systems
level: foundational
order: 35
facts:
  - id: matching
    text: Entity resolution matches records that describe the same real customer, product or other entity when the records have no exact match.
    source: https://aws.amazon.com/blogs/architecture/practical-entity-resolution-on-aws-to-reconcile-data-in-the-real-world/
  - id: formats
    text: Data preparation makes data consistent, for example by aligning date and currency formats, naming conventions and units of measure.
    source: https://aws.amazon.com/what-is/data-preparation/
  - id: glossary
    text: A business glossary is a central collection of business terms with their definitions, so everyone who analyzes the data uses the same vocabulary.
    source: https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/data-governance.html
  - id: domain-owner
    text: When each business domain is responsible for its own data, naming the owner of each dataset helps prevent quality problems.
    source: https://aws.amazon.com/what-is/data-mesh/
  - id: stewards
    text: A data quality steward in each major data domain sets standards, adds automated checks and monitors the health of the data.
    source: https://aws.amazon.com/blogs/enterprise-strategy/data-governance-in-the-age-of-generative-ai/
  - id: silo-cost
    text: Data silos can cause duplicate records, inaccuracies and more manual work.
    source: https://aws.amazon.com/what-is/data-silos/
  - id: one-source
    text: Removing data silos lets every query use one synchronized copy of the data, so reports stop contradicting each other.
    source: https://aws.amazon.com/what-is/data-silos/
  - id: glue
    text: AWS Glue is a serverless data integration service used to discover, prepare, move and combine data from several sources.
    source: https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html
  - id: lake-formation
    text: AWS Lake Formation governs, secures and shares data lake data from one place, with fine-grained permissions on data in Amazon S3 and its metadata in the AWS Glue Data Catalog.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html
  - id: datazone
    text: Amazon DataZone lets teams catalog, discover, share and govern data stored on AWS, on premises and with third parties; access requests are approved through a governed workflow.
    source: https://docs.aws.amazon.com/datazone/latest/userguide/what-is-datazone.html
cards:
  - id: ai-adoption-055
    q: Two systems hold accurate and current customer records, but each uses its own customer numbers. Is the data ready to combine for an AI use?
    a: No. The records for the same customer must first be matched across the systems. Accuracy and freshness do not create that link.
    trap: true
    facts: [matching]
  - id: ai-adoption-056
    q: Dates and currencies from two sources now share one format. Does that show which records belong to the same customer?
    a: No. Consistent formats make fields comparable. Matching the records to the same entity is a separate step.
    trap: true
    facts: [formats, matching]
  - id: ai-adoption-058
    q: Two departments report different numbers of "active customers" from the same current data. What should they agree on first?
    a: One shared definition, kept in a business glossary. Better accuracy or fresher data does not settle a difference in meaning.
    trap: true
    facts: [glossary]
  - id: ai-adoption-059
    q: Matched records drift out of date and some never match. Who should be accountable for them?
    a: The named owner in the business domain that holds the data, supported by a data quality steward who sets the standard and monitors it.
    facts: [domain-owner, stewards]
  - id: ai-adoption-060
    q: Each team keeps its own copy of the product list, and their reports disagree. What fixes the cause?
    a: One synchronized source that every team queries, with a named owner. More copies add duplicates and manual work.
    facts: [one-source, silo-cost, domain-owner]
  - id: ai-adoption-061
    q: A business needs pipelines that collect and prepare data from several sources without managing servers. Which AWS service fits?
    a: AWS Glue, a serverless data integration service.
    facts: [glue]
  - id: ai-adoption-062
    q: A company keeps its shared data in a data lake on Amazon S3 and wants to control from one place who can read which parts. Which AWS service fits?
    a: AWS Lake Formation. It manages fine-grained permissions on the data and its catalog entries.
    facts: [lake-formation]
  - id: ai-adoption-063
    q: Staff cannot find what data other departments hold, and every request to use it becomes a separate negotiation. Which AWS service fits?
    a: Amazon DataZone. Teams find data in a catalog and request it through an approval workflow.
    facts: [datazone]
---
AI often needs data that sits in several systems. Accurate, current and accessible data is still not ready to combine until three questions are settled: which records describe the same thing, what each field means, and who keeps the answer correct. An entity is the real thing a record describes, such as a customer or a product.

### How it works

1. Match the records. Use shared identifiers, or a checked mapping between the identifiers of each system.
2. Agree on meaning. Record each business term and its definition in a business glossary.
3. Make formats consistent, such as dates, currencies and units.
4. Name an owner in each business domain. A data quality steward watches the standard and deals with exceptions.
5. Share one governed source instead of copying the data for each project.

| Problem | What fixes it | AWS service |
|---|---|---|
| Data must be collected and prepared from many sources | Data pipelines | AWS Glue |
| Access to a data lake must be controlled in one place | Central permissions | AWS Lake Formation |
| Teams cannot find or request each other's data | Catalog with approved requests | Amazon DataZone |

### Exam cues

- If the question says current and accurate sources that use different identifiers, think record matching, because the link between them is missing.
- If the question says departments disagree on what a term means, think a business glossary, because the data can be correct and still mean different things.
- If the question says copies that disagree, think one synchronized source with an owner, because each extra copy can drift.
- If the question says each data request is negotiated again, think a shared catalog and approval workflow, because one rule replaces many exceptions.

### Remember

- Match records, agree on definitions, then combine.
- Glue prepares data, Lake Formation controls access to a data lake, DataZone helps teams find and request data.
- Each data domain needs a named owner.

> **Trap:** Do not assume a model will work out which records belong together. Matching is a data task that comes before the AI use.
