---
title: Policy as code with Guard, Hooks and pipeline checks
level: professional
order: 330
facts:
  - id: guard-testing
    text: CloudFormation Guard expresses policy rules in a declarative language and has a unit testing framework that runs test files against rules with the test command.
    source: https://docs.aws.amazon.com/cfn-guard/latest/ug/testing-rules.html
  - id: guard-in-pipeline
    text: AWS recommends running cfn-guard in a CI/CD pipeline to validate templates against policy rules before deployment.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/best-practices.html
  - id: guard-config
    text: AWS Config Custom Policy rules evaluate resource configurations with rules written in the CloudFormation Guard language.
    source: https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules_cfn-guard.html
  - id: guard-hook-s3
    text: A Guard Hook reads its Guard rules from an S3 object with a .guard, .zip or .tar.gz extension.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-properties-cloudformation-guardhook-s3location.html
  - id: lambda-hook
    text: A Lambda Hook evaluates with a Lambda function, which allows general programming logic and integration with other AWS services.
    source: https://docs.aws.amazon.com/cloudformation-cli/latest/hooks-userguide/what-is-cloudformation-hooks.html
  - id: stack-filters
    text: Hook stack level filters target or exclude stacks by stack name and stack role.
    source: https://docs.aws.amazon.com/cloudformation-cli/latest/hooks-userguide/hooks-stack-level-filtering.html
  - id: hooks-stacksets
    text: CloudFormation StackSets can deploy a Hook to the accounts of an organizational unit.
    source: https://aws.amazon.com/blogs/devops/deploy-cloudformation-hooks-to-an-organization-with-service-managed-stacksets/
  - id: cfn-lint
    text: cfn-lint checks templates against the resource provider schemas and other rules, finding invalid properties, unsupported values and broken references before deployment.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-lint.html
  - id: cdk-nag
    text: cdk-nag checks CDK constructs through Aspects, supports rule suppressions with a reason, and unsuppressed errors stop cdk deploy.
    source: https://aws.amazon.com/blogs/devops/manage-application-security-and-compliance-with-the-aws-cloud-development-kit-and-cdk-nag/
  - id: proactive-controls
    text: AWS Control Tower proactive controls check resources before deployment and are implemented with CloudFormation Hooks managed by Control Tower.
    source: https://docs.aws.amazon.com/controltower/latest/controlreference/proactive-controls.html
  - id: hooks-terraform
    text: Hooks invoked through Cloud Control API can validate resources provisioned by the Terraform AWS Cloud Control provider.
    source: https://aws.amazon.com/blogs/devops/introducing-aws-cloudformation-hooks-invoked-via-aws-cloud-control-api-ccapi/
  - id: scp-limit
    text: Service control policies set the maximum available permissions for IAM users and roles of member accounts; they grant nothing and do not affect the management account.
    source: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
  - id: validate-template
    text: "The CloudFormation ValidateTemplate call checks a template for syntax errors: whether it is valid JSON or YAML."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-validate-template.html
cards:
  - id: cloudformation-249
    q: A team changes its CloudFormation Guard rules often and wants to know that a change did not break them before any Hook uses them. What should the pipeline run?
    a: "Guard unit tests with the `test` command.\nThe test files state which inputs should pass, fail or be skipped."
    facts: [guard-testing]
  - id: cloudformation-250
    q: The same compliance rules must check CloudFormation templates in a pipeline and also evaluate resources that already run. Which language avoids writing them twice?
    a: "**CloudFormation Guard**.\nUse `cfn-guard` in the pipeline and AWS Config Custom Policy rules for existing resources."
    facts: [guard-in-pipeline, guard-config]
  - id: cloudformation-251
    q: A CloudFormation policy must look up data in another AWS service before it allows a resource. Guard Hook or Lambda Hook?
    a: "**Lambda Hook**.\nA function can run general logic and call other services. Guard rules are declarative."
    facts: [lambda-hook]
  - id: cloudformation-252
    q: A CloudFormation Hook blocks the stacks of a platform pipeline that have an approved exception. How can the Hook skip them without being disabled for everyone?
    a: "Exclude them with stack level filters, by stack name or stack role."
    facts: [stack-filters]
  - id: cloudformation-253
    q: A CloudFormation template has a misspelled property and a reference to a missing resource. Which pipeline check is meant to find this before deployment, Guard or cfn-lint?
    a: "**cfn-lint**.\nIt checks schemas and references. Guard checks your policy rules."
    trap: true
    facts: [cfn-lint]
  - id: cloudformation-254
    q: A CDK team wants rule checks during synthesis and a recorded reason for each accepted exception. What fits?
    a: "**cdk-nag** with rule suppressions.\nIt works as an Aspect, and unsuppressed errors stop the deployment."
    facts: [cdk-nag]
  - id: cloudformation-255
    q: An AWS Control Tower landing zone needs ready-made checks that stop noncompliant resources before CloudFormation creates them, without writing rules. What should be enabled?
    a: "Control Tower **proactive controls** on the organizational units.\nThey are CloudFormation Hooks that Control Tower manages."
    facts: [proactive-controls]
  - id: cloudformation-256
    q: A security team deploys CloudFormation Hooks and assumes that no principal can now create a noncompliant resource through a direct service API call. Which control is the hard permission limit?
    a: "A **service control policy**.\nHooks run on CloudFormation and Cloud Control API operations. An SCP limits what member account principals can do."
    trap: true
    facts: [scp-limit, hooks-terraform]
  - id: cloudformation-271
    q: "A pipeline runs CloudFormation ValidateTemplate on every template. Does this stop templates that break the encryption rules of the company?"
    a: "No. It checks **syntax** only.\nAdd policy rules with CloudFormation Guard in the pipeline."
    trap: true
    facts: [validate-template, guard-in-pipeline]
---
Policy as code turns a written rule into an automatic check. The same rule can run at several points: while code is written, in the pipeline, right before provisioning and on live resources.

### How it works

1. Write rules and unit tests, and keep them in version control.
2. Lint and check templates in the pipeline.
3. Enforce again at provisioning with a Hook, so that other pipelines and manual stack operations are checked too.
4. Roll the Hook out to accounts with StackSets, in `WARN` first, then `FAIL`.
5. Evaluate existing resources with AWS Config.

| Check | Catches | When |
|---|---|---|
| cfn-lint | Schema and reference errors | Before deployment |
| Guard in the pipeline | Policy violations in templates | Before deployment |
| cdk-nag | Policy violations in constructs | At synthesis |
| Change set | Replacements and removals | Before execution |
| Guard or Lambda Hook | Policy violations at provisioning | Before create, update or delete |
| AWS Config | Noncompliant live resources | After provisioning |
| SCP | Actions that must never happen | At every API call in member accounts |

### Exam cues

- If the question says block at provisioning with rules and no code, think Guard Hook with rules in S3, because the Hook reads declarative rules from an object.
- If the question says the check needs custom logic or a lookup, think Lambda Hook, because a function allows general logic and calls to other services.
- If the question says managed checks across enrolled organizational units, think Control Tower proactive controls, because Control Tower manages the Hooks behind them.
- If the question says resources created by Terraform AWSCC must be checked, think Hooks on Cloud Control API, because that provider provisions through the API and Hooks can validate it.

### Remember

- Hook exceptions can be stack name or stack role filters.
- SCPs grant nothing and do not affect the management account.
- `ValidateTemplate` checks syntax, not policy.
- A pipeline check does not protect against changes made outside the pipeline.

> **Trap:** A passing lint does not mean the template follows your policy, and a passing Guard run does not mean the template is valid.

> **Trap:** Hooks are not a permission boundary. A direct service API call does not go through a stack.
