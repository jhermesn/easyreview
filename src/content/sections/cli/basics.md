---
title: "CLI basics"
level: foundational
order: 5
revised:
  - date: 2026-12-17
    note: Named profiles separate CLI credentials and settings, and shared credential files need protection because they are plaintext.
    cards: []
facts:
  - id: command-line
    text: "The AWS Command Line Interface (AWS CLI) is an open-source tool for working with AWS services through commands in a command-line shell."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html#cli-chap-welcome
  - id: region-option
    text: "The AWS CLI --region option overrides configured and environment Region settings for one command."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-options.html#cli-configure-options-list
  - id: describe-dry-run
    text: "For EC2 describe-instances, --dry-run checks permission and reports DryRunOperation or UnauthorizedOperation as an error response."
    source: https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html#options
  - id: describe-filters
    text: "EC2 describe-instances filters restrict results to instances that satisfy the selected criteria."
    source: https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html#description
  - id: skeleton-input
    text: "AWS CLI --generate-cli-skeleton input prints a sample JSON input without sending an API request."
    source: https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html#options
  - id: local-config-files
    text: "AWS CLI settings entered with aws configure are stored locally: sensitive credentials in the shared credentials file and configuration such as the Region in the config file."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html#cli-configure-files-where
  - id: short-term
    text: "For the AWS CLI, AWS recommends short-term credentials, from a console login (aws login) or IAM Identity Center. Long-term IAM user keys are listed as not recommended."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-authentication.html
cards:
  - id: cli-009
    q: "An administrator wants to script AWS tasks from a terminal. Which tool fits?"
    a: "The AWS Command Line Interface (AWS CLI)."
    facts: [command-line]
  - id: cli-010
    q: "How can an AWS CLI command use a different Region for a single invocation?"
    a: "Pass --region with the desired Region."
    facts: [region-option]
  - id: cli-011
    q: "What does EC2 describe-instances --dry-run report when permission is granted?"
    a: "DryRunOperation in an error response. The request is not performed."
    facts: [describe-dry-run]
  - id: cli-012
    q: "How can an AWS CLI user obtain a sample JSON input for an EC2 describe-instances command?"
    a: "Use --generate-cli-skeleton input."
    facts: [skeleton-input]
  - id: cli-013
    q: "How can EC2 describe-instances return only instances that match selected criteria?"
    a: "Provide --filters to select matching instances."
    facts: [describe-filters]
  - id: cli-019
    q: "A developer sets up the AWS CLI on a laptop. Should they create IAM user access keys for it?"
    a: "No. AWS recommends **short-term credentials**, from `aws login` or IAM Identity Center.\nIt lists long-term IAM user keys as not recommended."
    trap: true
    facts: [short-term]
---
The AWS CLI controls AWS services with commands from a terminal, which makes tasks easy to script.

### How it works

1. Install the CLI and configure access. Prefer short-term credentials, from `aws login` or IAM Identity Center, over long-term IAM user keys.
2. Use named profiles to group credentials, Regions and output formats for different identities or projects. The CLI uses `default` when no profile is selected. Set `AWS_PROFILE` for a shell session, or pass `--profile` for a command; the command option takes precedence.
3. Settings entered with `aws configure` go in local files: credentials in the shared credentials file and settings such as the Region in the config file. These files are plaintext, so protect any credentials they contain.
4. Run commands that call AWS APIs.
5. Combine commands in scripts.

### Exam cues

- If the question says use separate CLI identities for separate projects, think named profiles, because each profile can hold different credentials and configuration.
- If the question says override a shell's CLI profile for one command, think `--profile`, because it takes precedence over `AWS_PROFILE`.
- If the question says use another Region for one CLI command, think `--region`, because it overrides the configured Region for that invocation.
- If the question says check EC2 describe-instances permissions without performing the request, think `--dry-run`, because its error response indicates whether permission exists.
- If the question says create a sample CLI input, think `--generate-cli-skeleton input`, because it prints a JSON template without making a request.
- If the question says commands or scripts from a terminal, think the AWS CLI.

### Remember

- Open-source command-line tool.
- Shared config and credentials files are plaintext; keep credential files private.

> **Trap:** The CLI and the console call the same AWS APIs; the CLI suits automation.
