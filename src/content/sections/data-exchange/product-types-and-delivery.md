---
title: Dataset types and delivery
level: associate
order: 20
facts:
  - id: types
    text: AWS Data Exchange supports Files, API, Redshift, S3 data access and Lake Formation data permission datasets; Lake Formation delivery is labeled Preview as of December 2026.
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html
  - id: files
    text: Files datasets provide exportable assets that subscribers can copy into their own S3 storage or download locally.
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/subscribe-to-data-sets.html
  - id: api
    text: API dataset calls go to Data Exchange-managed endpoints that proxy requests to the API owner's endpoint.
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/data-sets.html
  - id: redshift
    text: Redshift datashare assets give recipients read-only query access without extracting and loading the shared data.
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/data-sets.html
  - id: s3-access
    text: S3 data access assets let subscribers use provider bucket data directly without managing their own copies.
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/data-sets.html
  - id: grants
    text: A Data Exchange sender can grant dataset access to a receiver account for a specified duration; the receiver accepts the grant to obtain access.
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html
  - id: terms
    text: Data Exchange product offers specify duration and a data subscription agreement, and dataset use is subject to that agreement.
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html
  - id: support
    text: As announced by December 2026, Data Exchange stops accepting new subscribers after January 15, 2027 and ends support on February 28, 2028; AWS recommends Marketplace Data as a Service as an alternative.
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/what-is.html
  - id: api-auth
    text: "Calls to an API data set use the Data Exchange SendApiAsset operation, authorized by the IAM action dataexchange:SendApiAsset."
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/api-permissions-ref.html
  - id: auto-export
    text: "Subscribers can export new revisions automatically to their own S3 buckets, up to five, after a bucket policy allows Data Exchange to write."
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/auto-export-rev-s3-console-sub.html
  - id: events
    text: "An active subscriber receives an Amazon EventBridge event when the provider publishes new revisions, in the Region where the data set was published."
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/cloudwatch-events.html
  - id: expiry
    text: "When a subscription expires, access to the product data sets and APIs ends immediately, so critical data must be exported before."
    source: https://docs.aws.amazon.com/data-exchange/latest/userguide/unsubscribe-product.html
cards:
  - id: data-exchange-004
    q: An AWS Data Exchange subscriber needs files in its own S3 bucket. Which dataset delivery type fits?
    a: Files. Export the entitled assets into the subscriber's S3 storage.
    facts: [files]
  - id: data-exchange-005
    q: An AWS Data Exchange subscriber wants to query provider Redshift data without loading a copy. Which asset fits?
    a: A Redshift datashare asset. It grants read-only query access without an extraction and load pipeline.
    facts: [redshift]
  - id: data-exchange-006
    q: An AWS Data Exchange subscriber wants to read provider S3 data without managing a duplicate. Which dataset type fits?
    a: S3 data access. The subscriber accesses the provider's data directly.
    facts: [s3-access]
  - id: data-exchange-007
    q: "Where does an AWS Data Exchange API dataset subscriber send calls, and what authorizes them?"
    a: "To Data Exchange managed endpoints, which proxy to the API owner.\nIAM authorizes the SendApiAsset call."
    facts: [api, api-auth]
  - id: data-exchange-008
    q: What must an AWS Data Exchange receiver do before using a dataset sent through a data grant?
    a: Accept the grant. The sender identifies the receiver account and the access duration.
    facts: [grants]
  - id: data-exchange-011
    q: A company plans its first AWS Data Exchange subscription for March 2027 as the base of a multi-year data program. What is wrong with this plan?
    a: Data Exchange takes no new subscribers after January 15, 2027, and its support ends on February 28, 2028. AWS recommends Marketplace Data as a Service.
    facts: [support]
  - id: data-exchange-012
    q: "Each new revision of an AWS Data Exchange file product must land in the subscriber S3 bucket without manual export. What fits?"
    a: "Automatic revision export, with a bucket policy that lets Data Exchange write."
    facts: [auto-export]
  - id: data-exchange-013
    q: "A pipeline must start when an AWS Data Exchange provider publishes a new revision. What should trigger it?"
    a: "An Amazon EventBridge rule for the revision event, in the Region where the data set was published."
    facts: [events]
  - id: data-exchange-014
    q: "Can a subscriber still query an AWS Data Exchange provider S3 data access product after the subscription expires?"
    a: "No. Access to its data sets and APIs ends immediately.\nExport critical data before then, where the product allows it."
    facts: [expiry]
    trap: true
---
AWS Data Exchange delivery depends on the dataset type. Files create exportable copies; API, Redshift and S3 access expose provider data through different access paths. The announced end of support also affects new adoption.

### How it works

1. Choose the delivery type that matches how the data will be consumed.
2. Subscribe under the product agreement, or accept a data grant addressed to the receiver account.
3. Export files, call the managed API endpoint or query the shared data through its supported access path.
4. Review the offer duration and agreement when planning continued use.

| Dataset type | Delivery | Key distinction |
|---|---|---|
| Files | Exportable assets | Subscriber keeps its own copy |
| API | Calls through a managed endpoint | Data Exchange proxies requests; IAM authorizes calls |
| Redshift | Read-only datashare | No extraction and load required |
| S3 data access | Provider bucket access | No subscriber-managed copy required |
| Lake Formation permissions | Governed lake access | Preview as of December 2026 |

### Exam cues

- If the question says query third-party Redshift data without loading it, think datashare assets, because they provide read-only access.
- If the question says use provider S3 data without keeping another copy, think S3 data access, because it exposes the provider's data directly.
- If the question says receive a chosen dataset through an account-specific grant, think grant acceptance, because access begins when the receiver accepts.
- If the question says react to newly published data, think an EventBridge rule on the revision event, because active subscribers receive one when a provider publishes.

### Remember

- A dataset contains revisions; a revision contains assets.
- New subscribers are not accepted after January 15, 2027.
- Support ends February 28, 2028, with Marketplace Data as a Service recommended as an alternative.
- Access ends when the subscription expires.

> **Trap:** Files delivery and S3 data access are different. Exporting Files creates a copy; S3 data access uses the provider's data directly.
