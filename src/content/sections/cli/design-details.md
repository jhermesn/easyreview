---
title: "Paginating CLI results"
level: associate
order: 30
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
---
The AWS CLI follows service pages for supported list commands, so scripts can collect complete results without requesting every page themselves. Page size controls each service call, while an output limit controls how many items the CLI returns.

### How it works

1. For supported paginated commands, the CLI retrieves all pages by default, using the service-specific default page size.
2. Set `--page-size` to change how many items each service call requests. A smaller page can reduce timeouts without limiting the total results retrieved.
3. Set `--max-items` to limit the items in CLI output. If more results remain, the CLI returns a `NextToken`.
4. Pass that token as `--starting-token` to resume the listing. Do not pass a null or empty starting token.

### Exam cues

- If a supported list command must return all results, think automatic pagination, because the CLI follows the service's pages by default.
- If a large list request times out, think a smaller `--page-size`, because it reduces items requested per service call without limiting total results.
- If a script needs a limited batch and must continue later, think `--max-items` and the returned `NextToken`, because the token can be passed as `--starting-token` to resume.

### Remember

- `--page-size` changes the number of items requested per service call; it does not cap total results.
- `--max-items` limits CLI output and can return a `NextToken` when more items remain.
- Do not pass a null or empty `--starting-token`.

> **Trap:** `--page-size` is not an output limit. Use `--max-items` to limit CLI output.
