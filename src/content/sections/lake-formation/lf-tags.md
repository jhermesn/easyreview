---
title: LF-Tags
level: associate
order: 30
facts:
  - id: attributes
    text: LF-Tags are key-value attributes assigned to Data Catalog resources; grants combine matching tag values with Lake Formation permissions.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html
  - id: separate
    text: LF-Tags and IAM tags are distinct and cannot substitute for one another.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html
  - id: inherit
    text: Tables inherit database LF-Tags, and columns inherit table LF-Tags; resource assignments can override inherited values.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html
  - id: scale
    text: LF-TBAC is recommended for large or rapidly growing catalogs because grants refer to matching attributes instead of individual resource names.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html
  - id: rights
    text: Creating LF-Tags, assigning them to resources and granting data permissions through expressions are separate administrative tasks.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html
  - id: operations
    text: An LF-Tag expression identifies resources, while the grant also specifies operations such as SELECT or CREATE_TABLE.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html
  - id: transition
    text: AWS recommends verifying access through LF-TBAC before revoking older named-resource grants.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html
  - id: share
    text: LF-TBAC can share resources with external principals, accounts, organizations and organizational units through AWS RAM.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-permissions.html
  - id: logic
    text: "In an LF-Tag expression, different keys are combined with AND and the values of one key with OR."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/managing-tag-expressions.html
  - id: external
    text: "DESCRIBE and ASSOCIATE on an LF-Tag can be granted to an external account with the grant option; its data lake administrator can grant them to local principals."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/TBAC-granting-tags.html
  - id: local
    text: "An LF-Tag expression granted to another account can be granted onward by that account data lake administrator to its own principals."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/granting-catalog-perms-TBAC.html
  - id: detect
    text: "AWS shows a pipeline where Glue jobs run sensitive data detection and then tag the detected columns with a sensitive LF-Tag value, and the other columns as public."
    source: https://aws.amazon.com/blogs/big-data/automated-data-governance-with-aws-glue-data-quality-sensitive-data-detection-and-aws-lake-formation/
cards:
  - id: lake-formation-014
    q: A growing Lake Formation catalog needs the same read permission for every table with a particular classification. Which grant method fits?
    a: LF-Tag-based access control. Grant SELECT against the matching classification rather than naming each table.
    facts:
      - scale
      - attributes
      - operations
  - id: lake-formation-015
    q: A Lake Formation table inherits department=finance, but one column needs a different value. What can the administrator do?
    a: Assign an LF-Tag value on the column to override its inherited value.
    facts:
      - inherit
  - id: lake-formation-016
    q: Can an IAM tag substitute for an LF-Tag in Lake Formation data grants?
    a: No. IAM tags and LF-Tags serve separate authorization systems and are not interchangeable.
    facts:
      - separate
    trap: true
  - id: lake-formation-017
    q: Does a matching LF-Tag expression alone specify whether a Lake Formation principal can read or alter a table?
    a: No. The grant must also specify the allowed operation, such as SELECT.
    facts:
      - operations
    trap: true
  - id: lake-formation-018
    q: Which separate administrative tasks set up Lake Formation LF-Tag-based access?
    a: Create LF-Tags, assign them to catalog resources and grant data permissions through expressions.
    facts:
      - rights
  - id: lake-formation-019
    q: When replacing named-resource grants with LF-TBAC in Lake Formation, what should happen before revoking the old grants?
    a: Verify that principals have the intended access through LF-TBAC.
    facts:
      - transition
  - id: lake-formation-020
    q: Can Lake Formation LF-Tag grants share resources with an organizational unit?
    a: Yes. LF-TBAC supports organizational units through AWS RAM.
    facts:
      - share
  - id: lake-formation-054
    q: "A Lake Formation expression lists level=director and region=west or south. Which tables match?"
    a: "Tables with level=director and either region value.\nKeys combine with AND, values of one key with OR."
    facts: [logic]
  - id: lake-formation-055
    q: "A new table is created in a Lake Formation database that already carries the LF-Tag that analysts are granted. Is a new table grant needed?"
    a: "No, if the table keeps the inherited value.\nTables inherit database LF-Tags and the grant follows matching tags."
    facts: [inherit, attributes]
    trap: true
  - id: lake-formation-056
    q: "Personal data columns must get a Lake Formation LF-Tag automatically as new data arrives. What can set the tag?"
    a: "A pipeline that runs AWS Glue sensitive data detection and tags the detected columns.\nGrants on the public value then exclude them."
    facts: [detect, attributes]
---
LF-Tags let AWS Lake Formation grants follow catalog attributes. A grant describes both the resources that match and the operations a principal may perform.

### How it works

1. Define classification keys and values, such as `sensitivity=public` and `sensitivity=restricted`.
2. Assign tags to databases, tables or columns. Override inherited values where a column needs a different classification.
3. Grant operations against matching tag expressions. A SELECT grant for public data can limit readers to matching resources.
4. Verify tag-based access before revoking earlier named-resource grants.

| Task | Purpose |
| --- | --- |
| Create tags | Define the classification vocabulary |
| Assign tags | Classify catalog resources |
| Grant on expressions | Authorize operations on matching resources |

### Exam cues

- If the question says many tables share an access classification, think LF-TBAC, because grants follow matching attributes.
- If the question says one column differs from its table, think an explicit column tag, because it can override inheritance.
- If the question says replace named grants, think access verification first, because AWS recommends confirming the tag-based grants before revocation.
- If the question says classify personal columns automatically, think Glue sensitive data detection followed by column LF-Tags, because tag grants then follow the classification.

### Remember

- Database tags pass to tables; table tags pass to columns.
- The expression selects resources; the permission selects operations.
- LF-Tags can support cross-account sharing through AWS RAM.
- Keys combine with AND; values of one key combine with OR.
- A receiving account administrator grants shared tag expressions to local principals.

> **Trap:** IAM tags do not become LF-Tags. Classify resources in Lake Formation for LF-TBAC grants.
