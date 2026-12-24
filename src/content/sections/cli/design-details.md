---
title: "CLI login and pagination"
level: associate
order: 30
revised:
  - date: 2026-12-17
    note: Console login supplies temporary CLI credentials, associates the selected identity with a profile, and stores refresh information in a local cache.
    cards: []
facts:
  - id: auto-pages
    text: For supported paginated list commands, the AWS CLI retrieves all pages by default using the
      service-specific default page size.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-pagination.html#cli-usage-pagination-serverside
  - id: page-size
    text: The --page-size option changes the items requested per service call without limiting the total
      results retrieved; smaller pages can reduce timeouts.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-pagination.html#cli-usage-pagination-pagesize
  - id: max-items
    text: The --max-items option limits items in CLI output and returns a NextToken if more items remain.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-pagination.html#cli-usage-pagination-maxitems
  - id: starting-token
    text: Pass the CLI NextToken as --starting-token to resume; do not pass a null or empty starting
      token.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-pagination.html#cli-usage-pagination-startingtoken
  - id: login-temporary-credentials
    text: "AWS CLI aws login obtains temporary credentials through console sign-in and manages their refresh for the local development session."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html#cli-configure-sign-in-with-profile
  - id: login-browser-identity
    text: "AWS CLI aws login lets a developer select an active AWS console session or authenticate through a browser, then associates the selected session with a CLI profile."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html#cli-configure-sign-in-login-command
  - id: login-cache
    text: "AWS CLI console login stores temporary credentials and the metadata needed to refresh them in a local login cache."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html#cli-configure-sign-in-sharing-login-creds
  - id: named-profiles
    text: "AWS CLI profiles group credentials and configuration, allowing each profile to use different credentials, Regions and output formats."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html#cli-configure-files-format-profile
  - id: profile-selection
    text: "The AWS CLI uses the default profile when none is selected; AWS_PROFILE selects a named profile for the shell, and --profile overrides that selection for a command."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html#cli-configure-files-using-profiles
  - id: plaintext-files
    text: "The AWS CLI shared config and credentials files use a plaintext format."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html#cli-configure-files-format
  - id: development-federation
    text: "AWS recommends federation through an identity provider, such as IAM Identity Center, instead of IAM user credentials for application development."
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html#cli-configure-files-format-profile
  - id: terminate-dry-run
    text: "For EC2 TerminateInstances, a dry run checks the permission and terminates nothing. The answer is DryRunOperation with permission and UnauthorizedOperation without it."
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html#API_TerminateInstances_RequestParameters
cards:
  - id: cli-001
    q: A script uses the AWS CLI to inventory resources across a paginated list operation. Does it
      need to request each page manually?
    a: No. For supported paginated list commands, the AWS CLI retrieves all pages by default.
    facts:
      - auto-pages
  - id: cli-002
    q: An AWS CLI inventory times out while retrieving a large list. How can the team reduce the
      size of each service request?
    a: Reduce the service page size. The CLI can still retrieve the complete list across multiple
      requests.
    facts:
      - page-size
  - id: cli-003
    q: An AWS CLI automation needs to process a limited batch of list results and continue later.
      What should it retain?
    a: Retain the returned continuation token and use it to resume the listing.
    facts:
      - max-items
      - starting-token
  - id: cli-015
    q: "A developer uses the AWS CLI with different AWS identities and Regions for two projects. How can the developer keep those settings separate?"
    a: "Use named profiles, each with its own credentials, Region and output settings."
    facts: [named-profiles]
  - id: cli-016
    q: "An AWS CLI shell selects a profile through AWS_PROFILE, but one command needs another profile. Which setting takes precedence?"
    a: "The command's --profile option overrides AWS_PROFILE. Without an explicit profile selection, the CLI uses default."
    facts: [profile-selection]
  - id: cli-018
    q: "A developer plans to copy an AWS CLI credentials file into a shared project folder. How should the developer handle authentication?"
    a: "Keep credential files private and prefer federation for development. The shared files are plaintext, so copying them can expose credentials."
    facts: [plaintext-files, development-federation]
  - id: cli-020
    q: "The AWS CLI command `aws ec2 terminate-instances --dry-run` returns `UnauthorizedOperation`. What does this say about the caller and the instance?"
    a: "The caller has no permission to terminate the instance, and nothing was terminated.\nWith the permission, the answer is `DryRunOperation`, and the instance still keeps running."
    trap: true
    facts: [terminate-dry-run]
---
The AWS CLI can use console sign-in for local development and follow service pages for supported list commands. Console login supplies temporary credentials; pagination lets scripts collect complete results without requesting every page themselves.

### How it works

1. For console-based local development access, run `aws login` with the intended `--profile`. Select an active console session or sign in through the browser to associate the identity with that profile.
2. The CLI obtains temporary credentials and manages refresh during the session. It keeps temporary credentials and refresh metadata in a local login cache.
3. For supported paginated commands, the CLI retrieves all pages by default, using the service-specific default page size.
4. Set `--page-size` to change how many items each service call requests. A smaller page can reduce timeouts without limiting the total results retrieved.
5. Set `--max-items` to limit the items in CLI output. If more results remain, the CLI returns a `NextToken`.
6. Pass that token as `--starting-token` to resume the listing. Do not pass a null or empty starting token.

### Exam cues

- If the question says use an AWS console identity for local CLI development without long-term access keys, think `aws login`, because it obtains temporary credentials through browser authentication.
- If a supported list command must return all results, think automatic pagination, because the CLI follows the service's pages by default.
- If a large list request times out, think a smaller `--page-size`, because it reduces items requested per service call without limiting total results.
- If a script needs a limited batch and must continue later, think `--max-items` and the returned `NextToken`, because the token can be passed as `--starting-token` to resume.

### Remember

- Console login uses a local cache for temporary credentials and refresh metadata.
- `--page-size` changes the number of items requested per service call; it does not cap total results.
- `--max-items` limits CLI output and can return a `NextToken` when more items remain.
- Do not pass a null or empty `--starting-token`.

> **Trap:** `--page-size` is not an output limit. Use `--max-items` to limit CLI output.
