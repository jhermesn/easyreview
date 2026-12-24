---
title: "Object metadata, tags and metadata tables"
level: associate
order: 345
facts:
  - id: system-user
    text: "Amazon S3 maintains system-defined metadata itself, and you can set user-defined metadata when you upload an object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html
  - id: lowercase
    text: "Amazon S3 stores the keys of user-defined metadata in lowercase."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html
  - id: copy-to-change
    text: "User-defined metadata cannot be edited after the upload; the way to change it is to copy the object and set the new metadata."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html
  - id: head
    text: "HeadObject returns the metadata of an object without the object itself."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html
  - id: tags
    text: "Object tags are key-value pairs that can be added at upload or to existing objects, with at most 10 tags for each object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-tagging.html
  - id: annotations
    text: "S3 annotations attach named text of up to 1 MB each to an object after upload, without changing the object."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html
  - id: metadata-tables
    text: "S3 Metadata captures the metadata of objects in a general purpose bucket automatically in read-only, managed Apache Iceberg tables."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/metadata-tables-overview.html
  - id: journal
    text: "The journal table is required and records changes in near real time, but only those made after the configuration was created."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/metadata-tables-overview.html
  - id: inventory
    text: "The optional live inventory table lists all objects and versions, first fills in what already exists, and then usually shows changes within one hour."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/metadata-tables-overview.html
  - id: query
    text: "After integration with the AWS Glue Data Catalog, metadata tables can be queried with Amazon Athena, Amazon EMR or Amazon Redshift."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/metadata-tables-querying.html
cards:
  - id: s3-400
    q: "The value of a user-defined metadata field on an existing Amazon S3 object is wrong. How is it corrected?"
    a: "**Copy the object** and set the new metadata in the copy.\nObject tags can be changed without a copy."
    trap: true
    facts: [copy-to-change, tags]
  - id: s3-401
    q: "A label on Amazon S3 objects changes several times during their life. User-defined metadata or object tags?"
    a: "**Object tags**, because they can be set on existing objects.\nUser-defined metadata is fixed at upload."
    facts: [tags, copy-to-change]
  - id: s3-402
    q: "A function needs only the author field of large Amazon S3 objects. How does it avoid downloading them?"
    a: "Call **HeadObject**.\nIt returns the metadata without the body."
    facts: [head]
  - id: s3-403
    q: "A team must select objects by owner tag and date across millions of Amazon S3 objects with SQL, without reading each one. Which feature fits?"
    a: "**S3 Metadata** with a live inventory table, queried from Athena.\nA HeadObject call for each object would be slow."
    facts: [metadata-tables, inventory, query]
  - id: s3-404
    q: "Amazon S3 Metadata was enabled today with only the journal table. Can it list objects uploaded last year?"
    a: "No. The journal table records **changes after** it was set up.\nAdd the **live inventory table**, which also covers existing objects."
    trap: true
    facts: [journal, inventory]
  - id: s3-405
    q: "Three pipelines write the same department under different metadata names in Amazon S3, and filters miss files. Does S3 correct the names?"
    a: "No. S3 only turns the keys of user-defined metadata into lowercase.\nAgree on **one naming scheme** and check it in every upload path."
    facts: [system-user, lowercase]
---
An S3 object carries data about itself in several forms. They differ in who sets them, whether they can change and how you search them.

### How it works

1. S3 records system metadata, such as size and time.
2. The uploader adds user-defined metadata, tags or both.
3. Tags and annotations can be changed later. User-defined metadata needs a copy.
4. S3 Metadata gathers all of it in tables that you query with SQL.

| Kind | Set | Change later | Fits |
|---|---|---|---|
| System-defined | By S3, a few values by you | Only the values you control | Size and dates (S3), storage class (you) |
| User-defined | At upload | Copy the object | Facts that stay fixed, such as the author |
| Object tags | Upload or later | Yes | Classification, up to 10 |
| Annotations | After upload | Yes | Longer text, up to 1 MB each |

| Table | Holds |
|---|---|
| Journal (required) | Changes since setup |
| Live inventory (optional) | All current objects and versions |

### Exam cues

- If the question says find objects by tag or date with SQL, think S3 Metadata, because the tables are ready to query.
- If the question says read metadata without the content, think HeadObject, because it returns no body.
- If the question says the label changes, think object tags, because no copy is needed.

### Remember

- 10 tags for each object.
- Live inventory: changes usually within an hour. Journal: near real time.
- Metadata tables are read-only.

> **Trap:** S3 does not check that names or values follow your scheme. `Owner` in one pipeline and `author` in another stay two different fields.
