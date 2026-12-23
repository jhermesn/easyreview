---
title: Security Lake subscribers and rollup Regions
level: professional
order: 20
facts:
  - id: subscribers-admin
    text: The management account designates one delegated Security Lake administrator, which cannot be the management account, and AWS recommends the Log Archive account.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/multi-account-management.html
  - id: subscribers-admin-removal
    text: Removing the delegated Security Lake administrator deletes the data lake and disables Security Lake for the organization's accounts.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/multi-account-management.html
  - id: subscribers-data
    text: A data access subscriber reads S3 objects and is notified of new ones through an HTTPS endpoint or by polling an SQS queue.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/subscriber-data-access.html
  - id: subscribers-query
    text: A query access subscriber queries Lake Formation tables with services such as Athena.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/subscriber-query-access.html
  - id: subscribers-ram
    text: Query access shares the tables through an AWS RAM resource share that the subscriber must accept within 12 hours.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/create-query-subscriber-procedures.html
  - id: subscribers-external
    text: Creating a subscriber takes the subscriber's AWS account ID and an external ID.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/create-query-subscriber-procedures.html
  - id: subscribers-scope
    text: Subscribers get data per source, up to 10 sources each, only from the Region where the subscriber is created.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/subscriber-management.html
  - id: subscribers-rollup
    text: A rollup Region consolidates data replicated from contributing Regions, and cannot itself contribute to another rollup Region.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/add-rollup-region.html
  - id: subscribers-rollup-kms
    text: Rollup replication from a data lake encrypted with a customer managed key to one with S3 managed encryption is not supported.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/add-rollup-region.html
  - id: subscribers-region-config
    text: Each Region keeps data in its own S3 bucket and can have its own sources, retention and storage class settings.
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/manage-regions.html
  - id: subscribers-trail-lake
    text: AWS CloudTrail Lake is closed to new customers from May 31, 2026, while trails continue to be supported.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html
  - id: subscribers-cwl
    text: CloudWatch Logs centralization copies logs across accounts and Regions into one account, only for data that arrives after the rule is created.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogs_Centralization.html
  - id: subscribers-new-accounts
    text: "The delegated administrator can configure Security Lake to collect logs and events automatically from accounts that join the organization later."
    source: https://docs.aws.amazon.com/security-lake/latest/userguide/multi-account-management.html
cards:
  - id: security-lake-005
    q: A SIEM must be told about new Amazon Security Lake objects and fetch them itself. Which subscriber access type fits?
    a: "**Data access**: the SIEM reads the S3 objects, notified by HTTPS or through an SQS queue."
    facts: [subscribers-data]
  - id: security-lake-006
    q: Analysts in another AWS account want to run Athena queries on Security Lake data without receiving object notifications. Which subscriber type fits?
    a: "**Query access**, which shares Lake Formation tables with them."
    facts: [subscribers-query]
  - id: security-lake-007
    q: An Amazon Security Lake query subscriber was created yesterday, but its AWS RAM invitation shows pending and accepting it gives no access. Why?
    a: "The invitation expires after 12 hours.\nDelete the subscriber and create it again."
    trap: true
    facts: [subscribers-ram]
  - id: security-lake-008
    q: An Amazon Security Lake subscriber in one Region needs data from several Regions. What must be set up?
    a: "Make the subscriber's Region a **rollup Region** and add the others as contributing Regions."
    facts: [subscribers-scope, subscribers-rollup]
  - id: security-lake-009
    q: Residency rules say security logs from one AWS Region must not leave it. How should Amazon Security Lake rollup be set?
    a: "Do not make that Region contribute to a rollup Region.\nRollup replicates its data to the other Region."
    trap: true
    facts: [subscribers-rollup]
  - id: security-lake-010
    q: An organization wants to change its Amazon Security Lake delegated administrator by removing the current one first. What is the risk?
    a: "Removal **deletes the data lake** and disables Security Lake for the organization's accounts.\nPlan for the data before changing it."
    trap: true
    facts: [subscribers-admin-removal]
  - id: security-lake-011
    q: Which AWS account should be the Amazon Security Lake delegated administrator?
    a: "The **Log Archive** account. The management account cannot take the role."
    facts: [subscribers-admin]
  - id: security-lake-012
    q: A new AWS customer wants SQL queries over long-term security events and considers CloudTrail Lake. Is it available?
    a: "No. CloudTrail Lake closed to new customers on May 31, 2026.\nSecurity Lake with Athena is one option for querying a central store."
    trap: true
    facts: [subscribers-trail-lake, subscribers-query]
  - id: security-lake-015
    q: "Accounts join an organization every week, and their logs must reach Amazon Security Lake without manual work. What do you set?"
    a: "The delegated administrator's setting for **new organization accounts**, with the sources to collect."
    facts: [subscribers-new-accounts]
---

Security Lake keeps each account's and Region's security data in Amazon S3. Two decisions make it useful: who consumes the data (subscribers) and where it is gathered (rollup Regions).

### How it works

1. The management account names a delegated administrator, which enables Security Lake for member accounts and can turn on collection for accounts that join later.
2. Set sources, retention and storage classes per Region.
3. Optionally add a rollup Region and pick the contributing Regions.
4. Create subscribers with an account ID, an external ID and only the sources they need.
5. Data access subscribers fetch new objects. Query access subscribers accept a resource share and query tables.

| Option | Fits | Watch out for |
| --- | --- | --- |
| Security Lake data access | A tool that ingests files, such as a SIEM | Subscriber handles the objects |
| Security Lake query access | Analysts querying in place | 12-hour share acceptance |
| CloudWatch Logs centralization | Gathering log groups in one account | No history before the rule |
| CloudTrail Lake | Existing customers only | Closed to new customers |

### Exam cues

- If the question says SIEM needs notifications of new security data, think data access subscriber.
- If the question says query without copying the data, think query access subscriber.
- If the question says one place for all Regions, think rollup Region.
- If the question says data must stay in its Region, think no contribution to a rollup from that Region.

### Remember

- One delegated administrator, never the management account.
- Up to 10 sources per subscriber.
- A rollup Region cannot feed another rollup Region.
- Customer managed key sources cannot replicate to an S3 managed encrypted destination.

> **Trap:** Removing the delegated administrator is not a harmless reassignment. It deletes the data lake.
