---
title: Safe text-to-SQL answers
level: professional
order: 80
facts:
  - id: risk
    text: "Running arbitrary SQL is a security risk in text-to-SQL applications; AWS advises precautions such as restricted roles, read-only databases and sandboxing."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-prereq-structured.html
  - id: separate
    text: "GenerateQuery converts a question into SQL without running it, so your workflow can act on the query."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-generate-query.html
  - id: accuracy
    text: "The accuracy of generated SQL varies with context, table schemas and intent, so evaluate the queries before relying on them."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-generate-query.html
  - id: context
    text: "Table and column descriptions and curated pairs of question and SQL can improve query generation."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-structured-create.html
  - id: not-guardrail
    text: "Table and column inclusions and exclusions only guide accuracy; they are not a substitute for guardrails."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-structured-create.html
  - id: timeout
    text: "A structured knowledge base can set a maximum query time after which the query times out."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-structured-create.html
  - id: rpu
    text: "Redshift Serverless usage limits cap the RPU hours used in a period and can turn off user queries when reached."
    source: https://docs.aws.amazon.com/redshift/latest/mgmt/serverless-workgroup-max-rpu.html
  - id: ast
    text: "Deterministic validators that inspect the SQL syntax tree can flag risky queries, such as unbounded scans or missing filters, and send feedback for a bounded number of retries."
    source: https://aws.amazon.com/blogs/machine-learning/text-to-sql-solution-powered-by-amazon-bedrock/
  - id: rls
    text: "Amazon Redshift row-level security policies restrict which rows a user or role gets from a query."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_rls.html
  - id: identity
    text: "A structured knowledge base is configured with one way to authenticate to the query engine: its service role, a database user or a Secrets Manager secret."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-structured-create.html
  - id: ten
    text: "When RetrieveAndGenerate answers from a structured store, only 10 retrieved results are used to generate the response."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-generate-query.html
  - id: no-logs
    text: "Knowledge base log delivery isn't supported for knowledge bases with a structured data store."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-bases-logging.html
cards:
  - id: bedrock-knowledge-bases-056
    q: "What reliably stops an Amazon Bedrock text-to-SQL assistant from changing data: a prompt instruction or database permissions?"
    a: "Database permissions.\nUse a restricted, read-only identity. A prompt can be ignored or bypassed."
    facts: [risk]
  - id: bedrock-knowledge-bases-057
    q: "Excluding a salary column in an Amazon Bedrock structured knowledge base configuration: is that enough to protect it?"
    a: "No.\nExclusions only guide SQL accuracy. Deny access in the database."
    trap: true
    facts: [not-guardrail, risk]
  - id: bedrock-knowledge-bases-058
    q: "An Amazon Bedrock structured knowledge base writes wrong joins because column names are cryptic. What do you try first?"
    a: "Add table and column descriptions and curated example queries."
    facts: [context, accuracy]
  - id: bedrock-knowledge-bases-059
    q: "A pipeline on Amazon Bedrock must reject SQL with unbounded scans before it runs. How is it built?"
    a: "GenerateQuery, then a validator that parses the SQL, then execution.\nParsing is deterministic; asking a model to judge is not."
    facts: [separate, ast]
  - id: bedrock-knowledge-bases-060
    q: "Each user of an Amazon Bedrock text-to-SQL assistant may see only their region's rows in Redshift. Where is that enforced?"
    a: "With row-level security under an identity that represents the user.\nA shared role gets the same rows for everyone. GenerateQuery lets your code run the SQL itself."
    trap: true
    facts: [rls, identity, separate]
  - id: bedrock-knowledge-bases-061
    q: "Generated SQL from an Amazon Bedrock structured knowledge base can run for a very long time. What limits it?"
    a: "A query timeout in the knowledge base configuration, plus Redshift usage limits for cost."
    facts: [timeout, rpu]
  - id: bedrock-knowledge-bases-062
    q: "An Amazon Bedrock RetrieveAndGenerate answer over a table lists only some of 40 matching rows. Why?"
    a: "Generation uses 10 retrieved results.\nAggregate in the query, or run the SQL and show the rows yourself."
    facts: [ten, separate]
  - id: bedrock-knowledge-bases-063
    q: "You want an audit trail of questions and SQL for an Amazon Bedrock structured knowledge base. Can knowledge base log delivery provide it?"
    a: "No.\nIt isn't supported for structured stores, so log in your application."
    trap: true
    facts: [no-logs]
---
In text to SQL, the database computes the numbers and the model only writes the query and words the result. The risk moves to the query: it can be wrong, expensive or see too much.

### How it works

1. Generate the SQL from the question.
2. Validate it by parsing it, and allow only the statements and tables you expect.
3. Run it with a restricted read-only identity, a timeout and usage limits.
4. Answer from the returned rows and keep the query with the answer.

### Exam cues

- If the question says prevent writes or data leaks, think database permissions, because they hold whatever the model writes.
- If the question says check SQL before running it, think GenerateQuery plus a parser-based validator.
- If the question says improve accuracy, think descriptions and curated queries before a bigger model.
- If the question says per-user rows, think row-level security.

### Remember

- Inclusions and exclusions are accuracy hints, not security.
- RetrieveAndGenerate uses 10 results from a structured store.
- Log question, SQL and row count yourself, and say that there is no answer when validation fails or nothing returns.

> **Trap:** A knowledge base connects with one configured identity. Row-level rules apply to that identity, not to the person typing.
