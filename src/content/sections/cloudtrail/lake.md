---
title: Lake
level: associate
order: 80
facts:
  - id: lake-query
    text: CloudTrail Lake supports SQL queries over events and converts row-based JSON to columnar
      Apache ORC format.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html#cloudtrail-lake
  - id: lake-store
    text: A Lake event data store is an immutable collection of events selected through advanced event
      selectors.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html#cloudtrail-lake
  - id: lake-retention-extend
    text: The One-year extendable retention pricing option allows retention up to 3,653 days.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html#cloudtrail-lake
  - id: lake-retention-seven
    text: The Seven-year retention pricing option allows retention up to 2,557 days.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html#cloudtrail-lake
  - id: lake-organization
    text: An organization event data store can collect events from multiple accounts and Regions.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html#cloudtrail-lake-eds
  - id: lake-scan-cost
    text: CloudTrail Lake queries are billed according to data scanned.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html#cloudtrail-lake-queries
  - id: lake-copy
    text: Previously retained trail events can be copied into a new or existing event data store.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html#cloudtrail-lake-eds
  - id: lake-key
    text: Lake event data stores are encrypted by default; an associated customer KMS key cannot later
      be removed or changed.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html#cloudtrail-lake-eds
  - id: lake-closure
    text: CloudTrail Lake closed to new customers on May 31, 2026; existing customers retain access and
      Lake receives critical bug fixes and security updates.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html#cloudtrail-lake-service-availability-change
  - id: lake-existing-org
    text: Existing organization event data stores continue to support new member accounts and expansion
      to additional Regions.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html#cloudtrail-lake-service-availability-change
  - id: lake-existing-account
    text: Existing account-level event data stores support their existing accounts and additional
      Regions but do not extend ingestion to newly added organization accounts.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html#cloudtrail-lake-service-availability-change
  - id: lake-other-features
    text: The Lake availability change does not close CloudTrail trails or Insights.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html#cloudtrail-lake-service-availability-change
  - id: lake-no-trail
    text: CloudTrail Lake aggregates events directly into event data stores without requiring a trail.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake.html#cloudtrail-lake
  - id: lake-dashboards
    text: "CloudTrail Lake provides managed dashboards for event trends and custom dashboards whose widgets query event data stores."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/lake-dashboard.html
  - id: lake-query-integrity
    text: "CloudTrail can validate saved Lake query result files after delivery to detect modification or deletion."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-query-results-validation.html#cloudtrail-query-results-validation-use-cases
  - id: lake-pricing
    text: "CloudTrail Lake charges for ingestion and for data scanned by queries; with one-year extendable retention pricing the first 366 days of storage come with the ingestion price, and longer storage is billed as used."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-manage-costs.html
  - id: lake-exclude
    text: "A Lake event data store can exclude AWS KMS and Amazon RDS Data API management events, and advanced event selectors can filter out other events before they are ingested."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-event-data-store-cloudtrail.html
  - id: lake-channel
    text: "A CloudTrail Lake integration uses a channel to bring activity events from partner applications or your own sources outside AWS into an event data store."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/query-event-data-store-integration.html
  - id: lake-time-range
    text: "A start and an end eventTime in a Lake query limit the data scanned, which limits its cost."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-manage-costs.html
cards:
  - id: cloudtrail-020
    q: An existing CloudTrail Lake customer needs SQL analysis over retained activity from multiple
      organization accounts. Which feature fits?
    a: An organization event data store. Lake stores immutable selected events in ORC and supports SQL
      queries. Maximum retention is 3,653 or 2,557 days depending on pricing. Lake closed to new
      customers on May 31, 2026.
    facts:
      - lake-query
      - lake-store
      - lake-organization
      - lake-retention-extend
      - lake-retention-seven
      - lake-closure
  - id: cloudtrail-043
    q: An existing CloudTrail Lake customer has only account-level event data stores and adds
      organization accounts after the availability change. Will those stores ingest the new
      accounts' events automatically?
    a: No. Existing account-level stores do not extend ingestion to newly added accounts. An
      organization event data store provides that organization coverage.
    trap: true
    facts:
      - lake-existing-account
      - lake-existing-org
  - id: cloudtrail-044
    q: "How can an existing CloudTrail Lake customer analyze events collected across accounts and Regions?"
    a: "Use an organization event data store to collect the events and run SQL queries in CloudTrail Lake."
    facts:
      - lake-organization
      - lake-query
  - id: cloudtrail-045
    q: "A team needs to analyze older trail events with SQL in CloudTrail Lake. How can it make those events available?"
    a: "Copy the previously retained trail events into a new or existing event data store, then query them."
    facts:
      - lake-copy
      - lake-query
  - id: cloudtrail-065
    q: "An existing AWS CloudTrail Lake customer needs visual summaries of audit activity and widgets for its own event queries. Which dashboard choices fit?"
    a: "Use managed dashboards for event trends and custom dashboards for widgets that query event data stores."
    facts: [lake-dashboards]
  - id: cloudtrail-066
    q: "An existing AWS CloudTrail Lake customer saves investigation query results and must detect later modification or deletion. What feature fits?"
    a: "CloudTrail query results integrity validation checks the saved result files after delivery."
    facts: [lake-query-integrity]
  - id: cloudtrail-081
    q: "An existing CloudTrail Lake customer wants lower Lake cost and does not analyze encryption calls. What should change in the event data store?"
    a: "Exclude AWS KMS management events, so they are not ingested. Lake charges for ingestion as well as for scanned data."
    facts: [lake-exclude, lake-pricing]
  - id: cloudtrail-082
    q: "An existing CloudTrail Lake customer must query user activity of an on-premises application together with AWS events. How do the events get in?"
    a: "Through a Lake integration. Its channel delivers events from outside AWS into an event data store."
    facts: [lake-channel]
  - id: cloudtrail-083
    q: "A CloudTrail Lake query over one week of activity scans years of events. What makes it cheaper?"
    a: "A start and an end `eventTime` in the query. The price follows the data scanned."
    facts: [lake-time-range, lake-scan-cost]
---
CloudTrail Lake lets existing customers analyze retained audit events with SQL, a language for selecting and combining stored records. It stores selected events in an event data store, an immutable collection whose retained records cannot be changed.

### How it works

1. Choose the events using advanced selectors without creating a trail. An organization event data store can collect activity across accounts and Regions.
2. Lake converts JSON records into Apache ORC, a columnar format that organizes stored data by field for queries. Previously retained trail events can also be copied into a store.
3. Choose the retention pricing option, which determines how long events can remain available. Retention means how long stored events are kept.
4. Query the retained events with SQL. Charges depend on data scanned. Stores are encrypted by default; once a customer KMS key is associated, it cannot be removed or changed. Stores · Queries

Since May 31, 2026, Lake has been closed to new customers. Existing customers retain access, with critical bug fixes and security updates. Existing organization stores support new member accounts; account-level stores do not extend ingestion to newly added organization accounts. CloudTrail trails and Insights remain available.

### Exam cues

- If the question says an existing Lake customer needs SQL over organization activity, think an organization event data store, because it collects across accounts and Regions.
- If the question says account-level stores must cover newly added accounts, think organization store coverage, because account-level stores do not extend to those accounts after the availability change.
- If the question says swap the KMS key associated with a store, think an immutable key association, because Lake does not allow removing or replacing that key.
- If the question says reduce the cost of Lake queries, think a time range on eventTime, because the charge follows the data scanned.
- If the question says audit events from outside AWS in Lake, think an integration with a channel, because the channel writes them into the event data store.

### Remember

- Managed dashboards show event trends; custom dashboards query event data stores through widgets.
- Saved query results support integrity validation to detect modification or deletion.

- One-year extendable retention pricing: maximum 3,653 days.
- Seven-year retention pricing: maximum 2,557 days.
- SQL query charges follow data scanned.
- New-customer closure: May 31, 2026. Older questions may describe Lake as available to new customers.

> **Trap:** The Lake availability change applies to Lake. It does not mean that CloudTrail trails or Insights have closed.
