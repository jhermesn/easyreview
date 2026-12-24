---
title: Trails and event selectors
level: associate
order: 20
facts:
  - id: trail-destination
    text: A trail configures ongoing delivery of selected CloudTrail events to an S3 bucket.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-trails
  - id: selector-default
    text: Trails created without specific selectors record all read and write management events, with no
      data or network activity events.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/APIReference/API_PutEventSelectors.html#API_PutEventSelectors
  - id: data-opt-in
    text: S3 object and Lambda invocation data events require explicit selection and incur additional
      charges.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html
  - id: s3-selector
    text: Advanced selectors can select S3 object data events with eventCategory Data, resources.type
      AWS::S3::Object and resources.ARN StartsWith a bucket or object prefix.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced
  - id: lambda-selector
    text: Advanced selectors use resources.type AWS::Lambda::Function for Lambda function data events.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html#creating-data-event-selectors-advanced
  - id: selector-fields
    text: Advanced data event selectors can filter eventName and readOnly to include specific operations
      or read versus write activity.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/filtering-data-events.html#filtering-data-events
  - id: global-services
    text: Global service events are included by default in console-created trails; multiple
      single-Region trails should include them only once to avoid duplicates.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-global-service-events
  - id: console-multi-region
    text: "A trail created in the CloudTrail console applies to all enabled Regions (a multi-Region trail); a single-Region trail can only be created with the CLI or API."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-create-a-trail-using-the-console-first-time.html#cloudtrail-create-a-trail-using-the-console-first-time
  - id: first-copy-free
    text: "The first copy of management events in each Region for an account is delivered free; more trails delivering the same management events, such as an extra single-Region trail beside a multi-Region trail, incur CloudTrail charges."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-trail-manage-costs.html
  - id: sns-delivery-notice
    text: "A trail can publish an Amazon SNS notification when CloudTrail delivers log files, which it does about every 5 minutes."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/how-cloudtrail-works.html
  - id: update-multi-region
    text: An existing single-Region trail can be updated to apply to all enabled Regions using update-trail with --is-multi-region-trail from its home Region.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-create-and-update-a-trail-by-using-the-aws-cli-update-trail.html
  - id: management-exclusions
    text: "A CloudTrail trail can omit AWS KMS or Amazon RDS Data API management events; those exclusions do not affect Event history."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html#logging-management-events-with-the-cloudtrail-console-trail
  - id: org-admin
    text: "The management account or a delegated CloudTrail administrator manages an organization trail."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html#creating-trail-organization
  - id: org-members
    text: "Users with CloudTrail permissions in member accounts can view an organization trail but cannot change or stop it."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html#creating-trail-organization
  - id: org-delivery
    text: "An organization trail delivers selected activity from organization accounts to a shared S3 bucket."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html#creating-trail-organization
  - id: global-service-sources
    text: "IAM, AWS STS and Amazon CloudFront produce global service events, which CloudTrail delivers only to trails that include them. For these services the events are recorded in us-east-1."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#cloudtrail-concepts-global-service-events
  - id: kms-volume
    text: "AWS KMS calls such as Encrypt, Decrypt and GenerateDataKey typically make up more than 99% of KMS events and are logged as read events; rare calls such as Disable, Delete and ScheduleKey are write events."
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html
  - id: sns-data-events
    text: "SNS Publish and PublishBatch calls on a topic are CloudTrail data events, so they are logged only when the resource type AWS::SNS::Topic is selected."
    source: https://docs.aws.amazon.com/sns/latest/dg/logging-using-cloudtrail.html
cards:
  - id: cloudtrail-004
    q: A CloudTrail trail existed before an S3 download, but S3 data events were disabled. Can its
      management events identify the download?
    a: No. S3 GetObject is a data event and had to be selected when the request occurred.
    trap: true
    facts:
      - data-opt-in
      - selector-default
  - id: cloudtrail-005
    q: How can a CloudTrail trail audit reads of one S3 object prefix and invocations of one Lambda
      function?
    a: Use advanced data event selectors. Select AWS::S3::Object or AWS::Lambda::Function and restrict
      resources.ARN. Use readOnly or eventName to narrow activity.
    facts:
      - s3-selector
      - lambda-selector
      - selector-fields
  - id: cloudtrail-024
    q: How does a CloudTrail trail capture S3 GetObject and DeleteObject for a chosen bucket?
    a: Enable S3 object data events for that bucket. Data event logging is opt-in and incurs additional
      charges.
    facts:
      - data-opt-in
      - s3-selector
  - id: cloudtrail-051
    q: "A trail is created in the CloudTrail console. Which Regions does it log?"
    a: "All enabled Regions. Console trails are multi-Region; a single-Region trail needs the CLI or API."
    facts: [console-multi-region]
  - id: cloudtrail-056
    q: "An account has a multi-Region CloudTrail trail for management events and adds a second, single-Region trail with the same events. Is the second trail free?"
    a: "No. Only the first copy of management events per Region is free; the duplicate delivery incurs CloudTrail charges."
    trap: true
    facts: [first-copy-free]
  - id: cloudtrail-057
    q: "A team wants an automated process to start each time AWS CloudTrail delivers new log files to S3. What can the trail send?"
    a: "An Amazon SNS notification on each log file delivery."
    facts: [sns-delivery-notice]
  - id: cloudtrail-064
    q: An existing AWS CloudTrail trail only logs a single Region, and the security team wants it to cover all enabled Regions. Must they create a new trail?
    a: No. Update the existing trail from its home Region with `update-trail --is-multi-region-trail` (or in the console) so it applies to all enabled Regions.
    facts:
      - update-multi-region
  - id: cloudtrail-069
    q: "An AWS CloudTrail trail excludes AWS KMS management events. Are those events also excluded from CloudTrail Event history?"
    a: "No. The trail exclusion does not affect Event history. Trails can exclude AWS KMS or Amazon RDS Data API management events."
    facts: [management-exclusions]
  - id: cloudtrail-074
    q: "Who can manage an AWS CloudTrail organization trail, and what can member accounts do?"
    a: "The management account or a delegated administrator manages it. Authorized member users can view the trail but cannot change or stop it."
    facts: [org-admin, org-members]
  - id: cloudtrail-075
    q: "How can AWS CloudTrail collect selected activity from organization member accounts in one S3 bucket?"
    a: "Create an organization trail that delivers the selected events to the shared bucket."
    facts: [org-delivery]
  - id: cloudtrail-078
    q: "A single-Region CloudTrail trail in eu-west-1 records EC2 changes but no IAM changes. Why, and what fixes it?"
    a: "**IAM is a global service, and its events are recorded in us-east-1.**\nUse a multi-Region trail, which includes global service events."
    trap: true
    facts: [global-service-sources, console-multi-region]
  - id: cloudtrail-079
    q: "CloudTrail cost rises because a data lake decrypts many objects with AWS KMS. Which trail setting lowers it, and which KMS events are still useful to keep?"
    a: "Exclude KMS events from the trail. To keep rare changes such as Disable, Delete and ScheduleKey, log only write management events instead, because Decrypt and GenerateDataKey are read events."
    facts: [kms-volume, management-exclusions]
  - id: cloudtrail-080
    q: "An AWS CloudTrail trail logs all management events, but calls to Amazon SNS Publish are missing. Why?"
    a: "Publish is a data event. Select the SNS topic resource type in the data event settings of the trail."
    trap: true
    facts: [sns-data-events, data-opt-in]
---
A trail is the CloudTrail configuration that sends selected events to S3 for an ongoing audit record. An event selector is a filter that decides which activity the trail records.

### How it works

1. Choose the destination bucket and Region coverage. A multi-Region trail covers enabled Regions; the console creates this kind of trail.
2. Choose the events. Without specific selectors, the trail records read and write management events. Add data events explicitly for object operations or function invocations.
3. Narrow data collection with advanced selectors. An ARN, or Amazon Resource Name, identifies a resource. Use the fields below to select its activity.

| Selector field | Meaning | Example selection |
|---|---|---|
| `eventCategory` | Category to collect | `Data` |
| `resources.type` | Resource kind | `AWS::S3::Object` or `AWS::Lambda::Function` |
| `resources.ARN` | Resource identifier or prefix | `StartsWith` the chosen S3 prefix |
| `eventName` | API operation | Selected object operations |
| `readOnly` | Read or write activity | Read operations only |

AWS data event selection · Advanced selector fields

### Exam cues

- If the question says centrally collect member account activity, think an organization trail, because it delivers selected events to a shared S3 bucket.
- If the question says a member wants to stop an organization trail, think management account or delegated administrator, because members can view the trail but cannot change it.
- If the question says audit one S3 prefix, think advanced data event selectors, because a resource ARN filter limits collection to that prefix.
- If the question says audit a Lambda invocation, think data event selectors, because function invocations require explicit selection.
- If the question says a trail was created in the console, think all enabled Regions, because console-created trails are multi-Region.
- If the question says IAM, STS or CloudFront activity is missing from a trail, think global service events, because a trail must include them.
- If the question says CloudTrail cost jumped with heavy use of KMS keys, think excluding KMS events, because calls such as Decrypt are management events in very high volume.
- If the question says who published to an SNS topic, think data events, because Publish is not a management event.

### Remember

- Trails can exclude KMS or RDS Data API management events; Event history does not inherit those exclusions.

- Data events are opt-in and incur additional charges.
- Console-created trails cover all enabled Regions.
- Single-Region trails can be updated in place from their home Region to apply to all enabled Regions (`--is-multi-region-trail`).
- First copy of management events per Region: free. Duplicate trails for the same events: charged.
- SNS can notify on each log file delivery (about every 5 minutes).
- IAM, STS and CloudFront events are global service events, recorded in `us-east-1`.

> **Trap:** An existing trail is not evidence that an S3 download was recorded. Its data event selection must have included that operation when it happened.
