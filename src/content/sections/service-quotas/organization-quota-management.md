---
title: Quotas across an organization
level: professional
order: 20
facts:
  - id: template-new
    text: A quota request template automatically requests the configured increases for accounts created in the organization after template association is enabled; updating it does not change existing accounts.
    source: https://docs.aws.amazon.com/servicequotas/latest/userguide/organization-templates.html
  - id: template-limits
    text: A request template holds up to 10 quotas, needs AWS Organizations with all features, and is not supported in China Regions or opt-in Regions.
    source: https://docs.aws.amazon.com/servicequotas/latest/userguide/organization-templates.html
  - id: request-api
    text: Quota increases for an account can be requested in the console or with the RequestServiceQuotaIncrease API, and Support can approve, deny or partially approve them.
    source: https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html
  - id: usage-alarm
    text: For services that publish usage metrics, a CloudWatch alarm on m1/SERVICE_QUOTA(m1)*100 above 80 warns that usage is nearing the quota.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Quotas-Visualize-Alarms.html
  - id: monitoring-account
    text: A CloudWatch cross-account observability monitoring account can graph and alarm on quota usage of its linked source accounts.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Quotas-Visualize-Alarms.html
  - id: auto-adjust
    text: Automatic Management auto-adjust requests work only for quotas with automated approval and are not guaranteed; a refused one should be followed by a manual request.
    source: https://docs.aws.amazon.com/servicequotas/latest/userguide/automatic-management.html
  - id: advisor
    text: Trusted Advisor service limit checks turn yellow at 80% and red at 100% of a limit, and quota and usage data can take up to 24 hours to update.
    source: https://docs.aws.amazon.com/awssupport/latest/user/service-limits.html
  - id: dr-quotas
    text: AWS advises setting service quotas in a disaster recovery Region high enough to scale up to production capacity.
    source: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html
  - id: per-account
    text: Service quotas are enforced separately for each AWS account, so putting workloads in different accounts stops them consuming each other's quotas.
    source: https://docs.aws.amazon.com/accounts/latest/reference/welcome-multiple-accounts.html
  - id: lambda-shared
    text: By default an account has a limit of 1,000 concurrent Lambda executions across all functions in a Region.
    source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html
cards:
  - id: service-quotas-007
    q: An organization wants every new account to start with higher quotas in selected Regions. Which Service Quotas feature fits?
    a: |-
      A quota request template with association enabled.
      It requests the increases automatically for accounts created in the organization.
    facts: [template-new]
  - id: service-quotas-008
    q: An administrator raises a value in the Service Quotas request template. Do existing organization accounts get the new quota?
    a: |-
      No. Request it for each existing account, for example through the API.
      A template only affects accounts created afterwards.
    trap: true
    facts: [template-new, request-api]
  - id: service-quotas-009
    q: A platform team needs a Service Quotas request template to cover 25 quotas for new accounts. Can one template do it?
    a: |-
      No. A template holds up to 10 quotas.
      The remaining ones need separate requests after the account exists.
    trap: true
    facts: [template-limits, request-api]
  - id: service-quotas-010
    q: One account must watch quota usage for many linked accounts and alarm before a limit is hit. What can it use in CloudWatch?
    a: |-
      Alarms in a cross-account observability monitoring account on usage divided by `SERVICE_QUOTA()`.
      This works for services that publish usage metrics.
    facts: [usage-alarm, monitoring-account]
  - id: service-quotas-011
    q: Service Quotas Automatic Management is set to auto-adjust. Can a team assume every quota increase will happen?
    a: |-
      No. Only quotas with automated approval can be adjusted, and approval is not guaranteed.
      Watch for failures and file a manual request.
    trap: true
    facts: [auto-adjust]
  - id: service-quotas-012
    q: A recovery Region passes a small test but runs at low capacity. Which Service Quotas check protects a real failover?
    a: |-
      Verify that its quotas allow scaling to full production capacity.
      Raise them before the event, not during it.
    facts: [dr-quotas]
  - id: service-quotas-013
    q: A batch workload in one AWS account exhausts Lambda concurrency and throttles a customer API in the same Region. What design change separates their quotas?
    a: |-
      Move them to different accounts.
      Quotas are enforced per account, and Lambda concurrency is shared by all functions in an account and Region by default.
    facts: [per-account, lambda-shared]
  - id: service-quotas-014
    q: A team relies on AWS Trusted Advisor to learn about a limit being approached during a sudden spike. Is this enough?
    a: |-
      No. Its quota and usage data can lag up to 24 hours.
      Add CloudWatch usage alarms where the service publishes metrics.
    trap: true
    facts: [advisor, usage-alarm]
---
In an organization, the same workload runs in many accounts and Regions, and each one has its own quotas. Quota management means setting them for new accounts, raising them in existing ones and watching usage before it reaches the limit.

### How it works

1. New accounts: a request template asks for increases automatically.
2. Existing accounts and Regions: request increases one by one, from the console or automation.
3. Watch usage with CloudWatch alarms, Automatic Management and Trusted Advisor.
4. Check the recovery Region's quotas in every recovery test.
5. When a quota cannot be raised, change the design: more accounts, smaller cells or a different service pattern.

| Tool | Use |
|---|---|
| Request template | new accounts |
| Usage alarm | early warning where metrics exist |
| Automatic Management | notify, and optionally request |
| Trusted Advisor | periodic second view |

### Exam cues

- If the question says new accounts keep hitting default limits, think request template.
- If the question says one workload starves another, think separate accounts.
- If the question says a fixed quota blocks growth, think redesign or split across accounts, because a request will not raise it.

### Remember

- Template: up to 10 quotas, new accounts only.
- Trusted Advisor: 80% yellow, 100% red.
- Lambda default: 1,000 concurrent executions per account and Region.

> **Trap:** A template does not update existing accounts.
