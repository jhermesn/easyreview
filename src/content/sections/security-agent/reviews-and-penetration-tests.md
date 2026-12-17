---
title: Penetration test setup and finding remediation
level: associate
order: 20
facts:
  - id: domain-verification
    text: Public penetration test domains require ownership proof through a DNS TXT record or an HTTP verification route.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/enable-penetration-test.html#_step_1_configure_domain
  - id: private-verification
    text: PRIVATE_VPC verification is available for private tests and checks that the configured domain resolves to a private IP address.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/enable-penetration-test.html#_step_1_configure_domain
  - id: vpc
    text: Testing private applications requires VPC connectivity configured with suitable subnets and security groups.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/enable-penetration-test.html#_optional_configure_vpc_settings
  - id: secrets
    text: AWS Security Agent can retrieve stored test credentials from AWS Secrets Manager.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/enable-penetration-test.html#_optional_configure_secrets_for_test_credentials
  - id: lambda-credentials
    text: A configured Lambda function can supply credentials dynamically during a penetration test.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/enable-penetration-test.html#_optional_configure_lambda_functions_for_test_credentials
  - id: logging
    text: Penetration test logs can be stored in CloudWatch with a role allowed to write to the chosen log group.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/enable-penetration-test.html#_optional_configure_cloudwatch_logging
  - id: non-production
    text: AWS recommends isolated non-production targets because penetration tests can change data or disrupt services despite protective controls.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/security-best-practices.html#_use_non_production_environments_for_penetration_testing
  - id: findings
    text: Penetration test findings report severity, supporting evidence and reproduction steps to help an operator evaluate a vulnerability.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/review-penetration-findings.html#_step_6_review_finding_details
  - id: remediation
    text: For a connected private repository, AWS Security Agent can propose a penetration test fix in a pull request; S3 source fixes are downloadable diffs.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/remediate-finding.html
  - id: retest
    text: A penetration test rerun checks eligible findings from its latest completed full run before looking for new findings.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/review-penetration-findings.html
  - id: retest-exclusions
    text: Automatic retesting excludes accepted findings, false positives and findings the agent could not confirm.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/review-penetration-findings.html
  - id: review-fixes
    text: Generated remediation code needs human review and testing before deployment.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/security-best-practices.html#_review_and_test_generated_remediation_code
  - id: private-code-review
    text: Code review security guidance is limited to private repositories; public repository penetration test fixes are supplied as diffs.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/security-best-practices.html#_code_repository_access
  - id: concurrency
    text: The adjustable penetration test concurrency quota is five runs per account per Region.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/quotas.html#_configuration_quotas
  - id: spaces-limit
    text: The adjustable Agent Space quota is 100 per account per Region.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/quotas.html#_configuration_quotas
  - id: projects-limit
    text: The adjustable penetration test project quota is 1,000 per account per Region.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/quotas.html#_configuration_quotas
  - id: monthly-design
    text: The adjustable monthly design review quota is 200 per account per Region.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/quotas.html#_operations_quotas
  - id: monthly-code
    text: The adjustable monthly pull request code review quota is 1,000 per account per Region.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/quotas.html#_operations_quotas
  - id: monthly-pentest
    text: The adjustable monthly continuous penetration test quota is 500 runs per account per Region.
    source: https://docs.aws.amazon.com/securityagent/latest/userguide/quotas.html#_operations_quotas
cards:
  - id: security-agent-004
    q: AWS Security Agent must test an application reachable only inside a VPC. What networking setup is needed?
    a: Configure VPC access with suitable subnets and security groups.
    facts: [vpc]
  - id: security-agent-005
    q: AWS Security Agent needs a fresh application token for each penetration test. Which credential source fits?
    a: A Lambda function that supplies credentials dynamically.
    facts: [lambda-credentials]
  - id: security-agent-006
    q: A team has a proposed AWS Security Agent penetration test fix in a pull request. What should happen before deployment?
    a: Review and test the change, then rerun the penetration test to check the fix.
    facts: [remediation, review-fixes, retest]
  - id: security-agent-007
    q: Do AWS Security Agent guardrails make production the recommended penetration test environment?
    a: No. AWS recommends isolated non-production targets because tests can still disrupt services or alter data.
    trap: true
    facts: [non-production]
  - id: security-agent-008
    q: An AWS Security Agent account already has five penetration tests running in a Region. Which quota should the operator check before starting another?
    a: The adjustable concurrent penetration test quota for that account and Region.
    facts: [concurrency]
  - id: security-agent-009
    q: AWS Security Agent must test a public application domain. How does the owner prove control of the target?
    a: Add a DNS TXT record or host the required HTTP verification route.
    facts: [domain-verification]
  - id: security-agent-010
    q: AWS Security Agent needs a stored username and password for an authenticated penetration test. Which AWS service can supply them?
    a: AWS Secrets Manager.
    facts: [secrets]
  - id: security-agent-011
    q: Will the next AWS Security Agent penetration test automatically retest a previous finding marked as accepted?
    a: No. Accepted findings are excluded from automatic retesting of previous findings.
    trap: true
    facts: [retest-exclusions]
---
AWS Security Agent tests a running application for exploitable weaknesses. Operators configure access, examine findings and review proposed fixes.

### How it works

1. Choose an isolated non-production target and verify its domain. Public targets use DNS or HTTP proof; private targets can use PRIVATE_VPC verification.
2. Configure VPC access for private applications, test credentials from Secrets Manager or Lambda, and CloudWatch logging as needed.
3. Inspect severity, evidence and reproduction steps. Request remediation for a connected repository or download an S3 source diff.
4. Review and test the fix. On the next run, eligible previous findings are retested before new testing.

### Exam cues

- If the question says credentials must be generated during testing, think Lambda, because it can provide credentials dynamically.
- If the question says a finding was fixed, think retest, because a proposed code change still needs confirmation.

### Remember

- Per account and Region: five concurrent penetration tests, 100 Agent Spaces and 1,000 penetration test projects. All are adjustable quotas.
- Monthly per account and Region: 200 design reviews, 1,000 pull request code reviews and 500 continuous penetration test runs.
- Accepted findings, false positives and unconfirmed findings are excluded from automatic previous-finding retests.
- Code review guidance requires private repositories. Public repository penetration test fixes arrive as diffs.

> **Trap:** Protective controls do not remove the risk of changing target data or disrupting an application.
