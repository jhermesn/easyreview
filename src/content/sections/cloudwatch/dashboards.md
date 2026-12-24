---
title: Dashboards
level: associate
order: 120
facts:
  - id: dash-purpose
    text: CloudWatch dashboards combine selected metric and alarm views across Regions.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html#CloudWatch_Dashboards
  - id: dash-global
    text: CloudWatch dashboards belong to an account globally rather than to a single Region.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_PutDashboard.html#API_PutDashboard
  - id: dash-graph
    text: Graph widgets display one or more metrics.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create-and-work-with-widgets.html#create-and-work-with-widgets
  - id: dash-alarm
    text: A single-alarm widget shows its metric graph and state; an alarm status widget shows alarm
      names and states without graphs.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create-and-work-with-widgets.html#create-and-work-with-widgets
  - id: dash-explorer
    text: Metrics explorer widgets follow resources matching tags or resource properties as those
      resources are created or deleted.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create-and-work-with-widgets.html#create-and-work-with-widgets
  - id: dash-text
    text: Text widgets support Markdown for operational guidance.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create-and-work-with-widgets.html#create-and-work-with-widgets
  - id: dash-log-widget
    text: After running a Logs Insights query, use Add to dashboard to create a widget for it.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_ExportQueryResults.html#CWL_ExportQueryResults
  - id: dash-log-refresh
    text: Dashboard log queries run when the dashboard loads and refreshes and count toward concurrent
      Logs Insights query usage.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_ExportQueryResults.html#CWL_ExportQueryResults
  - id: dash-query-cost
    text: AWS recommends limiting log groups and time ranges and avoiding frequent dashboard query
      refreshes to reduce Logs Insights query charges.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html#CWL_QuerySyntax
  - id: dash-put
    text: PutDashboard creates a dashboard or replaces the entire contents of an existing dashboard with
      the supplied JSON DashboardBody.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_PutDashboard.html#API_PutDashboard
  - id: term-widget
    text: A widget is a dashboard panel that displays data or explanatory text.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create-and-work-with-widgets.html#create-and-work-with-widgets
  - id: dash-share-email
    text: A CloudWatch dashboard can be shared with up to five email recipients who sign in with their own passwords.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-dashboard-sharing.html
  - id: dash-share-public
    text: Public dashboard sharing allows viewing by anyone who possesses the URL.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-dashboard-sharing.html
  - id: dash-share-sso
    text: SAML single sign-on through Amazon Cognito grants the provider's users access to every CloudWatch dashboard in the account.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-dashboard-sharing.html
  - id: dash-cross-account-region
    text: The cross-account cross-Region console can combine metrics from several accounts and Regions in a dashboard in a monitoring account.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html
  - id: dash-cross-role
    text: Configure CloudWatch-CrossAccountSharingRole in sharing accounts for cross-account cross-Region console access.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Cross-Account-Cross-Region.html#setup_sharing_account
  - id: dash-observability-region
    text: CloudWatch cross-account observability links source accounts to a monitoring account for metrics, logs, and traces within a Region.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html
  - id: cross-region-math
    text: "A CloudWatch dashboard graph can apply metric math to selected metrics from different Regions."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html#create_xaxr_dashboard_API
  - id: no-auto-region-aggregate
    text: "CloudWatch does not automatically aggregate metric data across Regions."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/GetSingleMetricAllDimensions.html
  - id: dash-cross-alarm
    text: In the cross-account console, a monitoring account can select an existing alarm of a sharing account and add it to a cross-account dashboard.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/create-alarm-xaxr-dashboard.html
  - id: dash-cfn
    text: The CloudFormation resource AWS::CloudWatch::Dashboard takes the dashboard definition as a JSON string in DashboardBody, and Ref returns the dashboard name.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-cloudwatch-dashboard.html
cards:
  - id: cloudwatch-031
    q: A team needs a CloudWatch dashboard showing CPU, an alarm state, and recent log error counts. How
      can it build one?
    a: Use a metric graph and an alarm widget. Run a Logs Insights aggregation and choose Add to
      dashboard for a log query widget.
    facts:
      - dash-graph
      - dash-alarm
      - dash-log-widget
  - id: cloudwatch-082
    q: Are CloudWatch dashboards Regional, and how does PutDashboard update an existing dashboard?
    a: Dashboards are global within an account. PutDashboard replaces the complete dashboard contents
      with the supplied JSON DashboardBody.
    facts:
      - dash-global
      - dash-put
  - id: cloudwatch-083
    q: A CloudWatch dashboard with Logs Insights widgets refreshes frequently and query usage rises.
      What should operators change?
    a: Reduce refresh frequency and narrow the queried groups and time range. Each dashboard load or
      refresh starts its log queries again.
    facts:
      - dash-log-refresh
      - dash-query-cost
  - id: cloudwatch-084
    q: An EC2 fleet changes often and a CloudWatch dashboard must follow instances with a specific
      environment tag. Which widget fits?
    a: A metrics explorer widget. It follows matching tags or resource properties as resources are
      created or deleted.
    facts:
      - dash-explorer
  - id: cloudwatch-155
    q: Which CloudWatch dashboard sharing options support named recipients, public access, and workforce single sign-on?
    a: Email sharing for up to five recipients, public link sharing, or SAML SSO through Amazon Cognito for all account dashboards.
    facts: [dash-share-email, dash-share-public, dash-share-sso]
  - id: cloudwatch-156
    q: A team needs CloudWatch metrics from several accounts and Regions on one dashboard. Which console feature fits?
    a: Cross-account cross-Region dashboards in a monitoring account. Configure CloudWatch-CrossAccountSharingRole in the sharing accounts.
    facts: [dash-cross-account-region, dash-cross-role]
  - id: cloudwatch-157
    q: Operators need CloudWatch metrics, logs, and traces across accounts within one Region. Which sharing model fits?
    a: CloudWatch cross-account observability. Link source accounts to a monitoring account within that Region.
    facts: [dash-observability-region]
  - id: cloudwatch-167
    q: "How can a CloudWatch dashboard combine selected metrics from different AWS Regions?"
    a: "Use a metric math expression in a dashboard graph. CloudWatch does not automatically aggregate data across Regions."
    facts: [cross-region-math, no-auto-region-aggregate]
  - id: cloudwatch-282
    q: An operations account has a cross-account CloudWatch dashboard and must show alarms that exist in other accounts. Must it create the alarms again?
    a: No. Choose the other account in the console, select the alarm and add it to the cross-account dashboard.
    facts: [dash-cross-alarm]
  - id: cloudwatch-283
    q: How does an AWS CloudFormation template define the content of a CloudWatch dashboard?
    a: "With `AWS::CloudWatch::Dashboard` and a JSON string in `DashboardBody`.\n`Ref` returns the dashboard name."
    facts: [dash-cfn]
---
A CloudWatch dashboard puts metric graphs, alarm states, and log query results in one view. A widget is an individual panel that displays one of those views.

### How it works

1. Create a dashboard in the console or supply a JSON `DashboardBody` to `PutDashboard`. Dashboards are global within an account and can show resources from different Regions.
2. Add widgets that answer the operational question. Use the table below to choose their contents.
3. For a log query widget, run a Logs Insights query and choose `Add to dashboard`. The query runs again when the dashboard loads or refreshes.
4. Keep log queries focused on the necessary log groups and time range. Avoid frequent refreshes, because they repeat query work and increase query charges.
5. Choose a sharing method for viewers. Single sign-on (SSO) uses an identity provider integrated with Amazon Cognito through Security Assertion Markup Language (SAML).
6. For metrics across accounts and Regions, configure sharing accounts and a monitoring account for the cross-account cross-Region console. For metrics, logs, and traces across accounts within a Region, use CloudWatch cross-account observability.

| Widget | Use |
|---|---|
| Graph | One or more metric series |
| Single alarm | The alarm's metric graph and current state |
| Alarm status | Names and states of multiple alarms without graphs |
| Logs Insights query | Results from a saved dashboard query |
| Metrics explorer | Metrics for resources matching tags or properties, following resource changes |
| Text | Markdown guidance for operators |

| Sharing method | Audience |
|---|---|
| Email | Up to five recipients with passwords |
| Public link | Anyone with the URL |
| SAML SSO | Provider users; all account dashboards |

### Exam cues

- If the question says combine selected measurements across Regions, think dashboard metric math, because CloudWatch does not automatically aggregate Regions.
- If the question says show CPU, alarm state, and log error counts together, think metric, alarm, and Logs Insights widgets, because each supplies a different view.
- If the question says follow a changing fleet by tags, think metrics explorer, because matching resources are added or removed automatically.
- If the question says dashboard query usage rose after faster refreshes, think repeated log queries, because every refresh runs them again.
- If the question says dashboards for SSO users, think SAML through Cognito, because sharing covers all account dashboards.
- If the question says one metric dashboard across accounts and Regions, think cross-account cross-Region console, because it combines remote metric views.
- If the question says one view of alarms from several accounts, think a cross-account cross-Region dashboard, because it accepts existing alarms of sharing accounts.

### Remember

- Dashboard scope is global within the account; displayed metrics can come from multiple Regions.
- A dashboard refresh runs its Logs Insights queries and consumes concurrent query capacity.
- `PutDashboard` replaces the entire dashboard body when updating an existing dashboard.
- Email sharing supports up to five recipients; public sharing requires only the URL.

> **Trap:** Sending only a new widget to `PutDashboard` replaces the existing contents. Send the complete intended dashboard body.
