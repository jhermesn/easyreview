---
title: Connectors and document-level access
level: professional
order: 60
facts:
  - id: cutoff
    text: "Since September 30, 2026, customer-managed knowledge bases can't create new Confluence, SharePoint, Salesforce or Web Crawler connectors; existing ones keep working, and AWS recommends a managed knowledge base for them."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/data-source-connectors.html
  - id: managed
    text: "A managed knowledge base has native connectors, including S3, SharePoint, Confluence, Web Crawler, Google Drive, OneDrive and Custom; a customer-managed one offers S3 and Custom."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html
  - id: secret
    text: "For a SharePoint source you store the credentials in a Secrets Manager secret, and the knowledge base service role needs permission to read it."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-permissions.html
  - id: customer-open
    text: "In a customer-managed knowledge base with an S3 source, all synced data is available to anyone with bedrock:Retrieve permission, whatever permissions it had before."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html
  - id: acl
    text: "ACL-aware retrieval in a managed knowledge base ingests each document's allow and deny lists and filters results by the user context you send; deny wins over allow."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-acl.html
  - id: not-auth
    text: "ACL filtering is not authorization: the knowledge base doesn't authenticate users, so your application must do it and pass a verified identity."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-acl.html
  - id: no-context
    text: "Without a userContext in Retrieve, data sources with ACLs enabled return no results, and documents without an ACL are not returned to anyone."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-acl.html
  - id: realtime
    text: "Crawled permissions are as fresh as the last sync; many connectors, such as SharePoint and Confluence, also verify access with the source at query time, while S3 and Custom do not."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-acl.html
  - id: s3-acl
    text: "For an S3 source, access lists come from a global ACL file by key prefix or from per-document metadata files, which take precedence; the entries name users by email."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-ds-s3-acl.html
  - id: q-accessor
    text: "Amazon Q Business data accessors let verified software vendors retrieve content from an existing Amazon Q index, with user authorization through IAM Identity Center."
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/data-accessors.html
  - id: q-closed
    text: "Amazon Q Business is no longer open to new customers; AWS points to AWS Quick."
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/qbusiness-availability-change.html
  - id: kendra
    text: "Amazon Kendra filters search results by user or group using document access lists; Kendra is no longer open to new customers."
    source: https://docs.aws.amazon.com/kendra/latest/dg/user-context-filter.html
  - id: q-s3-acl
    text: "For an S3 source, Amazon Q Business reads permissions from a JSON file in the same bucket that allows or denies users and groups per key prefix, and everyone can access a prefix that the file does not list."
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/s3-user-management.html
  - id: q-topics
    text: "Topic controls in Amazon Q Business decide how it responds to a topic in chat."
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/guardrails.html
  - id: permission-set
    text: "An IAM Identity Center permission set gives users and groups access to AWS accounts."
    source: https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html
cards:
  - id: bedrock-knowledge-bases-041
    q: "You need a new knowledge base over SharePoint on Amazon Bedrock. Which type do you create?"
    a: "A managed knowledge base.\nSince September 30, 2026, customer-managed ones can't create new SharePoint connectors."
    facts: [cutoff, managed]
  - id: bedrock-knowledge-bases-042
    q: "Restricted S3 files were synced into a customer-managed Amazon Bedrock knowledge base. Who can retrieve their content?"
    a: "Anyone allowed to call bedrock:Retrieve on it.\nThe original file permissions don't apply."
    trap: true
    facts: [customer-open]
  - id: bedrock-knowledge-bases-043
    q: "An application calls Retrieve on an Amazon Bedrock managed knowledge base with ACLs enabled but sends no userContext. What comes back?"
    a: "Nothing from the ACL-enabled sources.\nRetrieval fails closed."
    trap: true
    facts: [no-context]
  - id: bedrock-knowledge-bases-044
    q: "Can ACL-aware retrieval in an Amazon Bedrock managed knowledge base replace user sign-in in your application?"
    a: "No.\nIt filters by the identity you send and cannot check that it is real. Authenticate first."
    facts: [not-auth, acl]
  - id: bedrock-knowledge-bases-045
    q: "A user lost access to a document an hour ago. Why is an Amazon Bedrock managed knowledge base with an S3 ACL file still returning it?"
    a: "S3 access lists have no real-time check.\nUpdate the ACL and resync. Connectors such as SharePoint also check the source at query time."
    facts: [realtime, s3-acl]
  - id: bedrock-knowledge-bases-046
    q: "A document is listed as ALLOW for a user's group and DENY for the user in an Amazon Bedrock managed knowledge base. Is it returned?"
    a: "No.\nDeny overrides allow."
    facts: [acl]
  - id: bedrock-knowledge-bases-047
    q: "A SharePoint data source of an Amazon Bedrock knowledge base needs credentials. Where do they go and who reads them?"
    a: "In a Secrets Manager secret that the knowledge base service role can read."
    facts: [secret]
  - id: bedrock-knowledge-bases-048
    q: "An organization already runs an Amazon Q Business index and wants a verified vendor's application to search it with the user's permissions. What avoids a second index?"
    a: "A Q Business data accessor.\nThe vendor retrieves from the existing index with authorized user access. Q Business takes no new customers."
    facts: [q-accessor, q-closed]
  - id: bedrock-knowledge-bases-092
    q: "A prefix is missing from the S3 access control file of an Amazon Q Business data source. Who can see answers from its documents?"
    a: "**All users**.\nAdd an entry for each restricted prefix. A Bedrock managed knowledge base with ACLs does the opposite and returns a document without an ACL to nobody."
    trap: true
    facts: [q-s3-acl, no-context]
  - id: bedrock-knowledge-bases-093
    q: "Two groups may see different documents that Amazon Q Business has already indexed. Do Identity Center permission sets or topic controls enforce that?"
    a: "Neither. Permission sets cover **AWS accounts**, and topic controls cover **subjects**.\nDocument access comes from the ACL of the data source."
    trap: true
    facts: [permission-set, q-topics, q-s3-acl]
---
Connectors copy content from where people keep it into a knowledge base. Once copied, the source system no longer guards it, so access control has to be designed again.

| Need | Option |
|---|---|
| Per-user filtering over SaaS sources | Managed knowledge base with ACL awareness |
| Hard separation of a few audiences | One knowledge base per audience, controlled by IAM |
| Many small tenants | Metadata filters set by your backend |
| Source no connector covers | Custom data source with direct ingestion |
| Existing Q Business or Kendra index | Reuse it, for current customers |

### How it works

1. The connector reads documents with credentials from Secrets Manager.
2. With ACL awareness, it also ingests who may read each one.
3. Your application authenticates the user.
4. It sends the user context with the query, and the results are filtered.

### Exam cues

- If the question says answers must respect document permissions, think managed knowledge base with ACL-aware retrieval and a verified user context, because results are filtered by the identity you send.
- If the question says strict isolation between two groups, think separate knowledge bases, because IAM can control each.
- If the question says new SharePoint or Confluence connector, think managed knowledge base, because customer-managed ones can't create these connectors since September 30, 2026.

### Remember

- No userContext means no results from ACL sources.
- Deny beats allow.
- S3 prefix not in the ACL file: open to all in Amazon Q Business.
- S3 and Custom have no real-time permission check.

> **Trap:** ACL filtering trusts the identity you pass. Never take it from the request body a user controls.
