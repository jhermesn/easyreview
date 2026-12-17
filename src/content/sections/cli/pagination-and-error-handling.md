---
title: Pagination and error handling
level: associate
order: 10
facts:
  - id: no-paginate
    text: The --no-paginate option stops automatic token following and returns only the first service
      page.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-pagination.html#cli-usage-pagination-nopaginate
  - id: order
    text: If a service changes item order, different --page-size and --max-items values can cause
      missing or duplicate results; align them or retrieve the complete list.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-pagination.html
  - id: retry-default
    text: AWS CLI v2 uses standard retry mode by default, with two retries after the initial call for
      three total attempts.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-retries.html#cli-usage-retries-modes-standard.title
  - id: attempt-config
    text: AWS_RETRY_MODE and AWS_MAX_ATTEMPTS configure retry behavior; max_attempts includes the
      initial call.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-retries.html#cli-usage-retries-configure
  - id: authorization
    text: Access denied errors require checking identity and permissions; invalid command parameters
      require correcting syntax or values.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html
  - id: syntax-code
    text: CLI return code 252 indicates invalid command syntax, an unknown parameter or an incorrect
      parameter value that prevents execution.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html
  - id: config-code
    text: CLI return code 253 indicates invalid environment or configuration, including missing
      credentials.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html
  - id: service-code
    text: CLI return code 254 indicates the request reached the service and the service returned an
      error.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html
  - id: s3-codes
    text: For S3 transfer commands, code 1 indicates a failed transfer and code 2 can indicate skipped
      files; code 2 also represents command parsing failures.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html
  - id: debug
    text: The --debug option shows processing details including parameter parsing, requests, raw
      responses and formatted output.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-troubleshooting.html#general-debug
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
  - id: pager
    text: AWS CLI v2 uses a client-side display pager by default; --no-cli-pager disables that display
      pager without disabling API pagination.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-pagination.html#cli-usage-pagination-clientside
diagrams:
  - id: cli-pagination
    title: The CLI follows service pages
    width: 800
    height: 190
    nodes:
      - id: request
        label: CLI request
        icon: command-line-interface
        tone: devtools
        x: 30
        y: 60
        w: 210
        h: 86
      - id: page
        label: Service page
        icon: res-server
        tone: neutral
        x: 295
        y: 60
        w: 210
        h: 86
      - id: next
        label: Next CLI request
        icon: command-line-interface
        tone: devtools
        x: 560
        y: 60
        w: 210
        h: 86
    edges:
      - from: request
        to: page
        step: 1
      - from: page
        to: next
        step: 2
    steps:
      - Fetch page
      - Follow continuation
cards:
  - id: cli-006
    q: An AWS CLI command returns an access denied error during an infrastructure deployment. What
      should the team check?
    a: Check the caller identity and permissions.
    facts:
      - authorization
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
  - id: cli-004
    q: A team disables the AWS CLI display pager in an inventory script. Does this stop automatic
      retrieval of service pages?
    a: No. The display pager and API pagination are separate. Disabling the display pager does not
      disable pagination.
    trap: true
    facts:
      - pager
---
The AWS Command Line Interface (CLI) reports errors that help identify why a command failed. For an access denied error, check the caller's identity and permissions.

### How it works

1. Check the command's return code, the process status reported to the script, and inspect the error details.
2. For access denied, check the caller's identity and permissions. For invalid parameters, correct the syntax or values.
3. Use `--debug` to inspect processing details, including parameter parsing, requests and responses.
4. For supported paginated list commands, the CLI retrieves every page by default with the service's default page size. A smaller `--page-size` requests fewer items per call, which can avoid timeouts without capping the total.
5. To work in batches, set `--max-items`. When more items remain, keep the returned `NextToken` and pass it as `--starting-token` on the next call; never pass a null or empty token.

### Exam cues

- If a deployment command returns access denied, think check the caller's identity and permissions, because the error points to an access problem.
- If a command has invalid parameters, think correct the syntax or values, because the request needs correction.
- If a large list command times out, think a smaller `--page-size`, because each service call returns fewer items while the CLI still retrieves every page.
- If a script must handle a limited batch and continue later, think `--max-items` with `--starting-token`, because the returned `NextToken` marks where to resume.

### Remember

- Return code `252` indicates invalid syntax or parameters; `253` indicates an invalid environment or configuration; `254` means the service returned an error.
- For S3 transfers, code `1` indicates a failed transfer, while code `2` can indicate skipped files.
- AWS CLI v2 shows output through a client-side pager by default; `--no-cli-pager` turns off that display pager but not API pagination.

> **Trap:** Return code `2` can also mean a command parsing failure; its meaning depends on the command.
