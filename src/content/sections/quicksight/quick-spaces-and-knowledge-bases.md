---
title: AWS Quick spaces and knowledge bases
level: professional
order: 70
facts:
  - id: index-not-bedrock
    text: "A Quick knowledge base is indexed content that lives in Quick Index. Several knowledge bases can share one index, and access is still enforced for each knowledge base."
    source: https://docs.aws.amazon.com/quick/latest/userguide/knowledge-base-integrations.html
  - id: bedrock-kb
    text: "Quick can connect up to two Amazon Bedrock managed knowledge bases per Quick instance, in the same Region. Knowledge bases with a self-managed vector store are not supported."
    source: https://docs.aws.amazon.com/quick/latest/userguide/byo-bedrock-kb-limitations.html
  - id: sources
    text: "Quick builds knowledge bases from Amazon S3, Confluence, Google Drive, OneDrive, SharePoint and a web crawler."
    source: https://docs.aws.amazon.com/quick/latest/userguide/data-access-integrations.html
  - id: data-access
    text: "A data access integration only sets up the connection to a content source. Agents and chat cannot use that content until a knowledge base is created from it."
    source: https://docs.aws.amazon.com/quick/latest/userguide/data-access-integrations.html
  - id: space
    text: "A Quick space collects files, dashboards, topics, knowledge bases and application actions for one team or domain."
    source: https://docs.aws.amazon.com/quick/latest/userguide/working-with-spaces.html
  - id: chat-scope
    text: "By default Quick chat can use every knowledge base that the user has access to. Adding a space to the conversation grounds the answers in the content of that space."
    source: https://docs.aws.amazon.com/quick/latest/userguide/data-access-integrations.html
  - id: roles
    text: "Owners of a Quick space upload files, link resources and share the space. Viewers ask questions and download files."
    source: https://docs.aws.amazon.com/quick/latest/userguide/working-with-spaces.html
  - id: share-assets
    text: "Sharing a Quick space does not give access to the resources linked in it: each user also needs access to the resource itself. Files uploaded to the space are open to everyone with access to the space."
    source: https://docs.aws.amazon.com/quick/latest/userguide/working-with-spaces.html
  - id: space-limits
    text: "A Quick space cannot contain another space, and holds at most 20 resources of each type, such as dashboards or knowledge bases."
    source: https://docs.aws.amazon.com/quick/latest/userguide/working-with-spaces.html
  - id: file-limits
    text: "A Quick space takes up to 10,000 files while its storage stays below 10 GB, against 20 files in a regular chat. One file can be 500 MB for PDF, Word and PowerPoint, and 50 MB for other types."
    source: https://docs.aws.amazon.com/quick/latest/userguide/working-with-spaces.html
  - id: acl-sync
    text: "Quick copies changes in document permissions when the knowledge base refreshes, every 24 hours by default. The schedule can be changed. For an Amazon S3 source, a change has no effect before the next sync."
    source: https://docs.aws.amazon.com/quick/latest/userguide/acl-best-practices-kb.html
  - id: acl-live
    text: "For supported integrations, Quick also checks access to a document in the source system in real time when it returns results."
    source: https://docs.aws.amazon.com/quick/latest/userguide/acl-best-practices-kb.html
  - id: acl-research
    text: "Knowledge bases with document-level access control lists (ACLs) do not work with Quick Research."
    source: https://docs.aws.amazon.com/quick/latest/userguide/acl-best-practices-kb.html
  - id: byoi
    text: With Bring Your Own Index, Quick can use an existing Amazon Q Business index, so a migration can start without disrupting current use.
    source: https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/qbusiness-availability-change.html
cards:
  - id: quicksight-068
    q: "A team already has an Amazon Bedrock knowledge base on its own OpenSearch cluster. Can AWS Quick connect to it?"
    a: "No. Quick connects only to Bedrock **managed** knowledge bases, not to ones with a self-managed vector store.\nIt accepts up to two, in the same Region as Quick."
    trap: true
    facts: [bedrock-kb]
  - id: quicksight-069
    q: "In AWS Quick, a user connects a Google Drive data access integration, but agents find none of its content. What is missing?"
    a: "A **knowledge base** built from the integration.\nThe integration alone only holds the connection to the source."
    facts: [data-access]
  - id: quicksight-070
    q: "An AWS Quick user wants answers based on one project's documents, not on everything they can open. What should they add to the chat?"
    a: "The project's **space**.\nWithout one, chat can use every knowledge base the user has access to."
    facts: [chat-scope, space]
  - id: quicksight-071
    q: "The owner of an AWS Quick space shares it with a colleague, who still cannot open a dashboard linked in it. Why?"
    a: "Sharing a space does not share the resources linked in it.\nThe colleague also needs access to the dashboard itself."
    trap: true
    facts: [share-assets]
  - id: quicksight-072
    q: "Someone uploads a confidential file straight into a shared AWS Quick space. Who can read it?"
    a: "**Everyone with access to the space.**\nOnly linked resources keep their own access rules."
    trap: true
    facts: [share-assets]
  - id: quicksight-073
    q: "An ACL-aware AWS Quick knowledge base reads documents from Amazon S3, and one permission is removed there. When does Quick apply the change?"
    a: "At the next **refresh**, every 24 hours by default.\nShorten the schedule or refresh by hand when that is too late."
    facts: [acl-sync]
  - id: quicksight-074
    q: "Must every department that uses AWS Quick have its own Quick Index to keep its knowledge base private?"
    a: "No. Many knowledge bases can share one index.\nAccess is enforced for each knowledge base."
    facts: [index-not-bedrock]
  - id: quicksight-075
    q: "A user must ask questions over 300 files in AWS Quick. Attach them to the chat or use a space?"
    a: "Use a **space**: it takes up to 10,000 files below 10 GB in total.\nA regular chat takes 20 files."
    facts: [file-limits]
  - id: amazon-q-018
    q: "An existing Amazon Q Business customer moves to Quick. Must all documents be indexed again at the start?"
    a: "No. **Bring Your Own Index** connects the existing Q Business index to Quick.\n- The data sources can move later."
    trap: true
    facts: [byoi]
---
An AWS Quick space is a shared folder of knowledge and tools for one team. It narrows what the assistant looks at, and it does not change what each person may open.

### How it works

1. A data access integration connects Quick to a source, such as SharePoint or Amazon S3.
2. A knowledge base selects content from that source. Quick Index stores it.
3. A space groups knowledge bases, dashboards, uploaded files and actions.
4. A user adds the space to a chat, and the answers rest on its content.
5. Quick checks access to each linked resource for each user.

| Content in a space | Who can use it |
|---|---|
| Uploaded file | Everyone with access to the space |
| Linked dashboard or knowledge base | Only users who also have access to that resource |

### Exam cues

- If the question says answers mix in content from other teams, think of a space added to the chat, because default chat can use everything the user has access to.
- If the question says a space member cannot see a linked item, think of access to the item, because sharing a space does not share its assets.
- If the question says reuse a knowledge base from Amazon Bedrock, check that it is a managed one in the same Region, because self-managed vector stores are not supported.
- If the question says revoked access to files in Amazon S3 must take effect quickly, think of the refresh schedule, because permissions are copied at the refresh.

### Remember

- At most two Bedrock managed knowledge bases per Quick instance.
- 20 resources of each type per space, and no space inside a space.
- 10,000 files and less than 10 GB per space. 20 files in a regular chat.
- Permission changes: copied every 24 hours by default. Some integrations also check the source in real time.

> **Trap:** A knowledge base with document-level ACLs is safer for chat, but Quick Research cannot use it. Research needs a separate knowledge base without ACLs.
