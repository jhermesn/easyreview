---
title: "Advanced validation and rollout controls"
level: professional
order: 30
facts:
  - id: inline-schema-version
    text: Inline JSON Schema supports version 4.X; use a Lambda validator for another schema version.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile-validators.html#appconfig-creating-configuration-and-profile-validators-json-schema
  - id: lambda-invoke-permission
    text: The validation Lambda must allow appconfig.amazonaws.com to invoke it.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile-validators.html#appconfig-creating-configuration-and-profile-validators-lambda
  - id: lambda-validation-time
    text: A validation Lambda has 15 seconds, including startup latency.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile-validators.html#appconfig-creating-configuration-and-profile-validators-lambda
  - id: lambda-validation-calls
    text: StartDeployment and ValidateConfigurationActivity invoke a configured validation Lambda.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile-validators.html#appconfig-creating-configuration-and-profile-validators-lambda
  - id: ssm-document-schema
    text: Configuration stored in an SSM document must pass an associated JSON Schema before it can be added.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile-validators.html#appconfig-creating-configuration-and-profile-validators-json-schema
  - id: ssm-parameter-validation
    text: SSM parameters do not require a validation method, but AWS recommends a Lambda validation check for new or updated parameter configurations.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile-validators.html#appconfig-creating-configuration-and-profile-validators-json-schema
  - id: linear-growth
    text: LINEAR deployments add the configured growth-factor percentage of targets at evenly spaced intervals.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy.html
  - id: exponential-growth
    text: EXPONENTIAL deployments grow according to G*(2^N), where G is the growth factor and N is the step number starting at zero.
    source: https://docs.aws.amazon.com/appconfig/2019-10-09/APIReference/API_CreateDeploymentStrategy.html#appconfig-CreateDeploymentStrategy-request-GrowthType
  - id: alarm-actions-required
    text: Disabling actions on an associated CloudWatch alarm prevents automatic AppConfig rollback for that alarm.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/monitoring-deployments.html
  - id: environment-targets
    text: An AppConfig environment groups deployment targets and can have CloudWatch alarms associated with it.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-environment.html
  - id: monitor-role-permissions
    text: The alarm-monitoring IAM role must allow cloudwatch:DescribeAlarms and trust appconfig.amazonaws.com.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/setting-up-appconfig.html#getting-started-with-appconfig-cloudwatch-alarms-permissions
  - id: monitor-account
    text: The alarm-monitoring role must be in the current account, and AppConfig monitors only alarms in that account by default.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/setting-up-appconfig.html#getting-started-with-appconfig-cloudwatch-alarms-permissions
  - id: predefined-linear-twenty
    text: AppConfig.Linear20PercentEvery6Minutes releases 20% every six minutes over 30 minutes, followed by 30 minutes of alarm monitoring.
    source: https://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-deployment-strategy-predefined.html
  - id: revert-completed
    text: StopDeployment with AllowRevert can revert a completed deployment within 72 hours of completion and sets its status to REVERTED.
    source: https://docs.aws.amazon.com/appconfig/2019-10-09/APIReference/API_StopDeployment.html
cards:
  - id: appconfig-007
    q: An AWS AppConfig freeform configuration requires a newer JSON Schema version than 4.X. How should the team validate it?
    a: Use a Lambda validator. Inline JSON Schema supports version 4.X.
    trap: true
    facts: [inline-schema-version]
  - id: appconfig-008
    q: What permission and runtime constraint apply to an AWS AppConfig validation Lambda?
    a: Allow appconfig.amazonaws.com to invoke the function. Validation has 15 seconds including startup.
    facts: [lambda-invoke-permission, lambda-validation-time]
  - id: appconfig-009
    q: Which AWS AppConfig operations invoke a configured validation Lambda?
    a: StartDeployment and ValidateConfigurationActivity.
    facts: [lambda-validation-calls]
  - id: appconfig-011
    q: Does AWS AppConfig require the same validation setup for SSM documents and Parameter Store parameters?
    a: No. An SSM document requires its associated JSON Schema. Parameter validation is optional, although AWS recommends a Lambda check.
    trap: true
    facts: [ssm-document-schema, ssm-parameter-validation]
  - id: appconfig-013
    q: How do AWS AppConfig LINEAR and EXPONENTIAL deployment strategies differ?
    a: LINEAR adds equal growth-factor increments at evenly spaced intervals. EXPONENTIAL grows according to G*(2^N), starting with N equal to zero.
    facts: [linear-growth, exponential-growth]
  - id: appconfig-016
    q: An AWS AppConfig environment has a configured alarm and monitoring permissions, but someone disabled the alarm's actions. Will that alarm trigger automatic rollback?
    a: No. Automatic rollback does not occur for an associated alarm with disabled actions.
    trap: true
    facts: [alarm-actions-required]
  - id: appconfig-017
    q: What IAM setup does AWS AppConfig require to monitor CloudWatch alarms for rollback?
    a: An environment monitoring role with cloudwatch:DescribeAlarms that trusts appconfig.amazonaws.com. The role must belong to the current account.
    facts: [environment-targets, monitor-role-permissions, monitor-account]
  - id: appconfig-018
    q: What rollout and bake times does AppConfig.Linear20PercentEvery6Minutes use in AWS AppConfig?
    a: Release 20% every six minutes over 30 minutes, then monitor alarms for another 30 minutes.
    facts: [predefined-linear-twenty]
  - id: appconfig-020
    q: An AWS AppConfig deployment completed an hour ago and the team must restore its previous configuration. Which API option supports this?
    a: StopDeployment with AllowRevert. Completed deployments can be reverted within 72 hours, changing their status to REVERTED.
    facts: [revert-completed]
---
AWS AppConfig supports custom validation and controlled rollouts for configuration changes. At professional depth, the key is matching each validator and deployment strategy to its constraints, then ensuring the environment can monitor alarms and recover when needed.

### How it works

1. Choose validation for the configuration source. Inline JSON Schema supports version 4.X; use a Lambda validator for another schema version. An SSM document must pass its associated JSON Schema before it can be added. Parameter Store parameters do not require validation, though AWS recommends a Lambda check for new or updated configurations.
2. Configure a Lambda validator to allow `appconfig.amazonaws.com` to invoke it. It has 15 seconds, including startup latency. `StartDeployment` and `ValidateConfigurationActivity` invoke a configured validation Lambda.
3. Choose a rollout pattern. `LINEAR` adds the configured growth-factor percentage of targets at evenly spaced intervals. `EXPONENTIAL` grows by `G*(2^N)`, where `G` is the growth factor and `N` is the step number starting at zero.
4. Associate CloudWatch alarms with the AppConfig environment, which groups deployment targets. The alarm-monitoring IAM role must trust `appconfig.amazonaws.com`, allow `cloudwatch:DescribeAlarms`, and be in the current account. AppConfig monitors alarms in that account by default. Disabled alarm actions prevent automatic rollback for that alarm.
5. For `AppConfig.Linear20PercentEvery6Minutes`, release 20% every six minutes over 30 minutes, then monitor alarms for 30 minutes.
6. To revert a completed deployment, call `StopDeployment` with `AllowRevert` within 72 hours of completion. Its status becomes `REVERTED`.

### Exam cues

- If the question requires JSON Schema newer than 4.X, think Lambda validator, because inline JSON Schema supports version 4.X.
- If the question asks what invokes a configured validation Lambda, think `StartDeployment` and `ValidateConfigurationActivity`, because both operations invoke it.
- If the question contrasts SSM documents with Parameter Store parameters, think required associated schema for the document and optional validation for the parameter, because their requirements differ.
- If the question asks how rollout patterns differ, think equal increments at even intervals for `LINEAR` and `G*(2^N)` for `EXPONENTIAL`.
- If the question describes an associated alarm whose actions are disabled, think no automatic rollback for that alarm, because disabled actions prevent it.
- If the question requires restoring a completed deployment within 72 hours, think `StopDeployment` with `AllowRevert`, because it changes the status to `REVERTED`.

### Remember

- A validation Lambda has **15 seconds including startup** and must allow `appconfig.amazonaws.com` to invoke it.
- `AppConfig.Linear20PercentEvery6Minutes` takes **30 minutes** to release, then has **30 minutes** of alarm monitoring.
- The alarm-monitoring role must be in the current account; AppConfig monitors alarms in that account by default.
- `StopDeployment` with `AllowRevert` can revert a completed deployment within **72 hours**.

> **Trap:** A configured alarm does not guarantee automatic rollback if its actions are disabled.
