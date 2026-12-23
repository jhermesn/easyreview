---
title: Tagging for cost allocation at organization scale
level: professional
order: 190
facts:
  - id: schema
    text: "A tagging schema agrees the mandatory tag keys, the acceptable values and naming conventions, and who can create new keys, and confirms that values hold no personal data."
    source: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/defining-and-publishing-a-tagging-schema.html
  - id: example-keys
    text: "The AWS example schema makes application ID, business unit ID, cost center and owner mandatory tags for cost allocation."
    source: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/defining-and-publishing-a-tagging-schema.html
  - id: account-model
    text: "Account-based cost allocation needs the least effort and does not depend on accurate resource tagging."
    source: https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/building-a-cost-allocation-strategy.html
  - id: account-tags
    text: "Organizations account tags, once activated for cost allocation, apply to all metered usage of the account, including charges that cannot be tagged at resource level."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/account-tags-cost-allocation.html
  - id: delay
    text: "A new tag key can take up to 24 hours to appear for activation, and after activation billing tools can take up to another 24 hours to show the change."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html
  - id: manager
    text: "In an organization, only the management account can access the cost allocation tags manager."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html
  - id: case
    text: "Tag keys are case sensitive, so CostCenter and costcenter are separate keys."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html
  - id: backfill
    text: "A backfill applies each tag key's current activation status from the current month or any of the previous 12 months, and a new request is allowed once every 24 hours."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html
  - id: backfill-remove
    text: "A backfill can also remove a currently inactive tag key from the cost data of past months."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html
  - id: no-new-values
    text: "A backfill does not add tags to past usage: costs from before a resource had the tag stay untagged."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html
  - id: absent
    text: "A cost category rule can use the Is absent operator on a tag key to match costs that do not have that key."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html
  - id: sensitive
    text: "AWS says not to put personal or other sensitive information in tags, because many services, including billing, can access them."
    source: https://docs.aws.amazon.com/tag-editor/latest/userguide/best-practices-and-strats.html
  - id: backfill-status-only
    text: "The only thing a backfill changes is the active or inactive status of tag keys in past months. It does not correct inconsistent tag values from those months."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html
  - id: category-groups-values
    text: "A cost category rule can match several tag values with operators such as Is, Contains and Starts with, and put their costs under one name."
    source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html
cards:
  - id: billing-and-cost-management-107
    q: "A company with one AWS account per team wants cost per team with the least tagging work. What should it rely on first?"
    a: "The account structure.\nTag resources only where several owners share one account."
    facts: [account-model]
  - id: billing-and-cost-management-108
    q: "Some charges in an account cannot be tagged on any resource, yet they must show under the account's business unit. What helps?"
    a: "An Organizations account tag, activated for cost allocation.\nIt applies to all metered usage of the account."
    facts: [account-tags]
  - id: billing-and-cost-management-109
    q: "A cost allocation tag is activated today. Resources were tagged months ago, but earlier months in Cost Explorer show nothing. What should be requested?"
    a: "A cost allocation tag backfill from an earlier month, up to 12 months back."
    facts: [backfill]
  - id: billing-and-cost-management-110
    q: "A resource was first tagged in June. Will a cost allocation tag backfill from January give its January costs that tag value?"
    a: "No. A backfill changes whether the key is active in past months; it adds no tags to past usage."
    trap: true
    facts: [no-new-values]
  - id: billing-and-cost-management-111
    q: "Cost reports show both `CostCenter` and `costcenter` as tag keys. Does AWS treat them as one?"
    a: "No. Tag keys are case sensitive. Fix the convention and the resources, and activate the agreed key."
    trap: true
    facts: [case]
  - id: billing-and-cost-management-112
    q: "Finance wants to see how much spend, in money, lacks the `project` tag. How can an AWS cost category isolate it?"
    a: "Add a rule with `Is absent` on the `project` tag key, then view its cost.\nThat measures coverage by spend, not by resource count."
    facts: [absent]
  - id: billing-and-cost-management-113
    q: "A team wants to store the project owner's personal phone number in a resource tag for support. Is that advisable?"
    a: "No. Tags are visible to many services, including billing. Keep personal data out of them."
    facts: [sensitive]
  - id: billing-and-cost-management-127
    q: "Past AWS costs carry the tag values `web`, `Web` and `web-team` for one team. Will a cost allocation tag backfill merge them?"
    a: "No. A backfill only changes whether the tag key is active in past months; the values stay as they were.\nGroup them with a cost category rule, and enforce allowed values from now on."
    trap: true
    facts: [backfill-status-only, category-groups-values]
---
At organization scale, cost allocation fails more from inconsistency than from missing tools. A small agreed schema, the account structure and backfill keep reports usable. Think accounts first, then tags for what is shared inside them.

### How it works

1. Agree a short schema: mandatory keys, allowed values, naming case and owners.
2. Use accounts to separate owners, and account tags to describe them.
3. Tag resources that share an account.
4. Activate keys in the management account and wait for the data refresh.
5. Backfill earlier months if needed, and track the untagged spend.

| Cost | How to allocate it |
|---|---|
| One owner per account | Account, account tags |
| Shared account | Resource tags |
| Cannot be tagged | Account tags, or cost category rules and split charges |

### Exam cues

- If the question says least effort allocation across teams, think separate accounts, because it needs no accurate tagging.
- If the question says past months after activating a tag, think backfill, because it applies the key's active status to past months. It helps only where the resource already had the tag.
- If the question says untagged spend, think a cost category rule with `Is absent`, because it matches costs that do not have the key.
- If the question says mixed spellings of a key, think a case convention, because keys are case sensitive.
- If the question says inconsistent tag values in past months, think a cost category rule, because backfill does not change values.

### Remember

- Activation: up to 24 hours to list a key, up to 24 more to show data.
- Backfill: up to 12 months, one request every 24 hours.
- No personal or secret data in tags.
- Backfill works on tag keys. It leaves the values as they were.

> **Trap:** Backfill does not invent tags. Untagged history stays untagged.
