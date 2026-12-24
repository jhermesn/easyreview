---
title: "DataBrew recipe steps, file types and encryption"
level: associate
order: 15
facts:
  - id: file-types
    text: "DataBrew reads CSV, Microsoft Excel (.xlsx), JSON, ORC and Parquet files from Amazon S3 or from an upload."
    source: https://docs.aws.amazon.com/databrew/latest/dg/supported-data-file-sources.html
  - id: folder-type
    text: "When DataBrew imports a folder, all the files in it must have the same file type."
    source: https://docs.aws.amazon.com/databrew/latest/dg/supported-data-file-sources.html
  - id: athena-formats
    text: "The Athena list of supported data formats has CSV, JSON, Avro, ORC, Parquet and others, but no Excel format."
    source: https://docs.aws.amazon.com/athena/latest/ug/supported-serdes.html
  - id: phone
    text: "FORMAT_PHONE_NUMBER rewrites a phone number column in one standard format, E.164 by default; without a default region, a number with no country code stays as it is."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.FORMAT_PHONE_NUMBER.html
  - id: count-distinct
    text: "COUNT_DISTINCT returns the number of distinct values of the chosen columns in a new column and ignores empty and null values."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.functions.COUNT_DISTINCT.html
  - id: flag-duplicates
    text: "FLAG_DUPLICATE_ROWS adds a column that marks each row that exactly matches an earlier row; it does not count values or remove rows."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.FLAG_DUPLICATE_ROWS.html
  - id: nest-map
    text: "NEST_TO_MAP puts chosen columns into one column of key-value pairs, with the column names as keys, and converts all values to one common type."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.NEST_TO_MAP.html
  - id: nest-array
    text: "NEST_TO_ARRAY puts chosen columns into a list of values in their original order, without the column names."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.NEST_TO_ARRAY.html
  - id: nest-struct
    text: "NEST_TO_STRUCT also uses the column names as keys, but keeps the order and the data type of each column."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.NEST_TO_STRUCT.html
  - id: encrypt
    text: "A DataBrew job can encrypt the data it writes with SSE-S3 or SSE-KMS and its logs with KMS keys; only symmetric KMS keys work."
    source: https://docs.aws.amazon.com/databrew/latest/dg/encryption-at-rest.html
  - id: encrypt-scope
    text: "Encryption turned on for a DataBrew job covers both its Amazon S3 output and its CloudWatch logs."
    source: https://docs.aws.amazon.com/databrew/latest/dg/encryption-security-configuration.html
  - id: encrypt-role
    text: "For SSE-KMS, the key policy must allow the IAM role that is passed to the DataBrew job."
    source: https://docs.aws.amazon.com/databrew/latest/dg/encryption-security-configuration.html
cards:
  - id: data-preparation-075
    q: "Business teams upload Excel workbooks to Amazon S3, and analysts must clean them with no code. Which AWS service reads the files as they are?"
    a: "**AWS Glue DataBrew**. It reads `.xlsx` files, next to CSV, JSON, ORC and Parquet.\nAthena has no Excel format, so the files would need a conversion first."
    facts: [file-types, athena-formats]
  - id: data-preparation-076
    q: "Phone numbers arrive in many formats in an AWS Glue DataBrew project. Which step makes them uniform with the least work?"
    a: "**`FORMAT_PHONE_NUMBER`**, with a default region for numbers that have no country code.\nIt replaces a chain of split, replace and extract steps."
    facts: [phone]
  - id: data-preparation-077
    q: "An AWS Glue DataBrew recipe must report how many different customers a column holds. `COUNT_DISTINCT` or `FLAG_DUPLICATE_ROWS`?"
    a: "**`COUNT_DISTINCT`**.\n`FLAG_DUPLICATE_ROWS` only marks rows that repeat an earlier row."
    facts: [count-distinct, flag-duplicates]
  - id: data-preparation-078
    q: "Several columns in AWS Glue DataBrew must become one column that still shows which value came from which column. `NEST_TO_ARRAY` or `NEST_TO_MAP`?"
    a: "**`NEST_TO_MAP`**. The column names become the keys.\n`NEST_TO_ARRAY` keeps only a list of values."
    facts: [nest-map, nest-array]
  - id: data-preparation-079
    q: "Columns of different types must be nested in AWS Glue DataBrew and keep both their names and their types. Which step fits?"
    a: "**`NEST_TO_STRUCT`**.\n`NEST_TO_MAP` keeps the names but converts all values to one common type."
    trap: true
    facts: [nest-struct, nest-map]
  - id: data-preparation-080
    q: "An AWS Glue DataBrew job with SSE-KMS output fails with an access error on the key. What do you check?"
    a: "The **key policy** and the permissions of the **IAM role passed to the job**.\nBoth the S3 output and the logs are encrypted when job encryption is on."
    facts: [encrypt-role, encrypt-scope]
---
A DataBrew recipe is built from ready-made steps. Choosing the step that does the whole job is shorter and safer than a chain of text replacements.

### How it works

1. Connect the files. Supported types are CSV, Excel, JSON, ORC and Parquet.
2. Pick a step for each problem in the data and check the preview.
3. Turn on encryption for the job, and allow its role in the KMS key policy.
4. Run the job to write the encrypted output and logs.

| Step | Result |
|---|---|
| `FORMAT_PHONE_NUMBER` | Phone numbers in one standard format |
| `COUNT_DISTINCT` | The number of distinct values |
| `FLAG_DUPLICATE_ROWS` | A mark on each repeated row |
| `NEST_TO_MAP` | Names and values, one common type |
| `NEST_TO_ARRAY` | A list of values with no names |
| `NEST_TO_STRUCT` | Names and values, each with its own type |

### Exam cues

- If the question says Excel files in S3 and no code, think DataBrew, because it reads `.xlsx` files directly.
- If the question says one column with the original column names as keys, think `NEST_TO_MAP`, because an array drops the names.
- If the question says find repeated rows, think `FLAG_DUPLICATE_ROWS`, because `COUNT_DISTINCT` returns only a number.
- If the question says encrypt DataBrew output with your own key, think SSE-KMS on the job and the job role in the key policy, because the role makes the calls to KMS.

### Remember

- `FORMAT_PHONE_NUMBER` uses E.164 by default.
- `COUNT_DISTINCT` ignores empty and null values.
- One folder, one file type.

> **Trap:** `FORMAT_PHONE_NUMBER` with no default region leaves a number without a country code unchanged. Set the region, or take it from a country column.
