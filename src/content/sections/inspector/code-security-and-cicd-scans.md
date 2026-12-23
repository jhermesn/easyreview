---
title: Code scanning, SBOMs and scans in any CI system
level: professional
order: 60
facts:
  - id: code-scan-types
    text: Inspector Code Security scans first-party source code, third-party dependencies and infrastructure as code for vulnerabilities.
    source: https://docs.aws.amazon.com/inspector/latest/user/code-security-assessments.html
  - id: code-triggers
    text: Code Security scans can run when a pull request is opened against the default branch or a commit reaches it, on a weekly or monthly schedule, or on demand.
    source: https://docs.aws.amazon.com/inspector/latest/user/code-security-assessments-create-configuration.html
  - id: code-pr-updates
    text: Later updates to an already open pull request do not trigger a new Code Security scan.
    source: https://docs.aws.amazon.com/inspector/latest/user/code-security-assessments-create-configuration.html
  - id: code-lambda
    text: Lambda code scanning analyzes the application code of Lambda functions for issues such as injection and data leaks, and requires Lambda standard scanning.
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning_resources_lambda_code.html
  - id: code-cicd-plugin
    text: Inspector CI/CD plugins, such as those for Jenkins, TeamCity and GitHub Actions, run the SBOM Generator and the Inspector Scan API as a build step; other CI systems can call both in a custom integration, so vulnerabilities are found before deployment.
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-cicd.html
  - id: code-sbomgen
    text: The Inspector SBOM Generator builds CycloneDX SBOMs from container images, archives, directories and local systems.
    source: https://docs.aws.amazon.com/inspector/latest/user/sbom-generator.html
  - id: code-sbom-export
    text: Inspector can export SBOMs for the resources it monitors to Amazon S3 in CycloneDX or SPDX format.
    source: https://docs.aws.amazon.com/inspector/latest/user/sbom-export.html
  - id: code-static-dynamic
    text: AWS recommends automated testing throughout development, complementing static analysis with dynamic testing to find issues static analysis cannot.
    source: https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/sec_appsec_automate_testing_throughout_lifecycle.html
  - id: code-codeguru-end
    text: AWS discontinued support for Amazon CodeGuru Security on November 20, 2025.
    source: https://docs.aws.amazon.com/cli/latest/reference/codeguru-security/index.html
  - id: code-continuous
    text: Continuous ECR scanning rescans eligible images when a relevant new CVE is added.
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-ecr.html#ecr-scan-behavior
cards:
  - id: inspector-025
    q: A team wants vulnerabilities in source code, open source dependencies and Terraform files reported on pull requests. Which Amazon Inspector capability fits?
    a: |-
      Code Security connected to the repository.
      It covers first-party code, dependencies and infrastructure as code.
    facts: [code-scan-types, code-triggers]
  - id: inspector-026
    q: A developer pushes a fix to an open pull request, and Amazon Inspector Code Security does not scan it again. Why?
    a: |-
      Updates to an existing pull request do not trigger a scan.
      Scans run when it is first opened, or when a commit reaches the default branch.
    trap: true
    facts: [code-pr-updates, code-triggers]
  - id: inspector-027
    q: How does Amazon Inspector Lambda code scanning differ from Inspector Code Security?
    a: |-
      Lambda code scanning analyzes the code of Lambda functions.
      Code Security analyzes connected source repositories.
    facts: [code-lambda, code-scan-types]
  - id: inspector-028
    q: A Jenkins build must fail on vulnerable container images before they reach Amazon ECR. How can Amazon Inspector do it?
    a: |-
      With the Inspector Jenkins plugin.
      It generates an SBOM and has the Inspector Scan API assess it during the build.
    facts: [code-cicd-plugin]
  - id: inspector-029
    q: An auditor asks for the software components of all workloads that Amazon Inspector monitors. What produces that?
    a: An Inspector SBOM export to Amazon S3, in CycloneDX or SPDX format.
    facts: [code-sbom-export]
  - id: inspector-030
    q: An image passed the build-time Amazon Inspector scan. Can continuous scanning of the registry be turned off?
    a: |-
      No. The build scan only knows the CVEs published by then.
      Continuous scanning rescans when relevant new CVEs appear.
    trap: true
    facts: [code-continuous]
  - id: inspector-031
    q: A design proposes Amazon CodeGuru Security for scanning code in a new pipeline. What is wrong with it?
    a: |-
      AWS discontinued CodeGuru Security support in November 2025.
      Use Inspector Code Security or a third-party scanner.
    facts: [code-codeguru-end, code-scan-types]
---
Scanning can start long before an image reaches a registry. Inspector can read repositories, assess builds from any CI system and describe the software that is running.

### How it works

1. Connect GitHub, GitHub Enterprise Server or GitLab Self-Managed. Only the default branch is monitored.
2. Choose triggers: changes, a schedule or on demand.
3. In the build, a CI plugin or the SBOM Generator produces an SBOM, and the Scan API returns findings.
4. After release, keep continuous scanning on and export SBOMs when the inventory is needed.

| Scan | Looks at | When |
|---|---|---|
| Code Security | Repository code, dependencies, IaC | Pull request, push, schedule, on demand |
| CI plugin or Scan API | The build's SBOM | During the build |
| Lambda code scanning | Function application code | Lambda resources in Inspector |
| Registry scanning | Images in Amazon ECR | After push |

### Exam cues

- If the question says findings in the repository or on a pull request, think Code Security, because it connects to source control.
- If the question says any CI system must gate on vulnerabilities, think the Inspector plugin or Scan API, because they work from an SBOM.
- If the question says running application has issues that static analysis missed, think dynamic testing in a test environment, because static analysis cannot see them.

### Remember

- Static and dynamic testing complement each other.
- SBOM exports support CycloneDX and SPDX.
- CodeGuru Security is discontinued.

> **Trap:** Code Security and Lambda code scanning are different features with different targets.
