---
title: Parsing and custom transformations
level: associate
order: 20
facts:
  - id: default
    text: "The default parser extracts only text, from text, HTML, Word, Excel and PDF files, and has no usage charge."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html
  - id: advanced
    text: "For documents with figures, charts, tables or images, AWS recommends Amazon Bedrock Data Automation or a foundation model as the parser."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html
  - id: bda
    text: "The Bedrock Data Automation parser is a managed service that needs no prompt and is priced by the number of pages or images."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html
  - id: fm
    text: "A foundation model parser lets you customize the extraction prompt and is priced by input and output tokens."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html
  - id: all-pdf
    text: "Once an advanced parser is chosen, it parses every PDF in the data source, including text-only PDFs, and charges for them."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-advanced-parsing.html
  - id: parser-fixed
    text: "The parsing strategy type of a data source can't be changed after it is connected; settings inside the same type, such as the parsing prompt, can be updated."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-customize-ingestion.html
  - id: own-chunking
    text: "To use your own chunking logic, choose the no chunking strategy, name a transformation Lambda function and give an S3 bucket for the files it reads and writes."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-custom-transformation.html
  - id: enrich
    text: "A transformation Lambda function can also run after a built-in chunking strategy to add metadata to each chunk."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-custom-transformation.html
  - id: override
    text: "When chunk-level and file-level metadata use the same key, the chunk-level value wins."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-custom-transformation.html
  - id: multimodal
    text: "For multimodal content, multimodal embeddings suit visual similarity and image queries, while the Bedrock Data Automation parser turns speech and images into text such as transcripts."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html
  - id: asym
    text: "Parsing and chunking errors made at ingestion can only be fixed by ingesting the corpus again, while query settings can be changed without touching storage."
    source: https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentperf03-bp03.html
  - id: bda-image-text
    text: "Outside a knowledge base, Bedrock Data Automation can also process images directly: its standard output has a summary and the text found in the image, with bounding boxes and confidence scores."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-ouput-image.html
cards:
  - id: bedrock-knowledge-bases-009
    q: "An Amazon Bedrock knowledge base cannot answer questions whose answers are in charts inside PDF files. What do you change?"
    a: "Use an advanced parser: Bedrock Data Automation or a foundation model.\nThe default parser extracts only text."
    facts: [default, advanced]
  - id: bedrock-knowledge-bases-010
    q: "Which Amazon Bedrock Knowledge Bases parser lets you write your own instructions for extracting content from complex pages?"
    a: "A foundation model parser.\nIts prompt can be customized, and you pay per input and output token."
    facts: [fm]
  - id: bedrock-knowledge-bases-011
    q: "A data source of an Amazon Bedrock knowledge base has mostly plain text PDFs and uses an advanced parser. Do the plain ones avoid parsing charges?"
    a: "No.\nThe chosen parser handles all PDF files in the data source and charges for them."
    trap: true
    facts: [all-pdf]
  - id: bedrock-knowledge-bases-012
    q: "You need chunking rules that Amazon Bedrock Knowledge Bases does not offer. How do you set up ingestion?"
    a: "No chunking plus a transformation Lambda function and an S3 bucket.\nYour function does the splitting."
    facts: [own-chunking]
  - id: bedrock-knowledge-bases-013
    q: "You want to keep fixed-size chunking in an Amazon Bedrock knowledge base but tag every chunk with a section label. What do you add?"
    a: "A transformation Lambda function that writes chunk-level metadata.\nThe built-in strategy still does the splitting."
    facts: [enrich]
  - id: bedrock-knowledge-bases-014
    q: "In an Amazon Bedrock knowledge base, a file's metadata and a transformation Lambda function both set `category` on a chunk. Which value applies?"
    a: "The value from the Lambda function.\nChunk-level metadata takes precedence."
    facts: [override]
  - id: bedrock-knowledge-bases-015
    q: "Users of an Amazon Bedrock knowledge base want to upload a product photo and find similar items. Parser or multimodal embeddings?"
    a: "Multimodal embeddings.\nThey support visual similarity and image queries. Parsing to text suits questions about what was said or written."
    facts: [multimodal]
  - id: bedrock-knowledge-bases-016
    q: "Can you move an existing Amazon Bedrock knowledge base data source from a foundation model parser to Bedrock Data Automation?"
    a: "No, add a new data source.\nThe parser type is locked; only settings within that type can change."
    trap: true
    facts: [parser-fixed]
  - id: bedrock-knowledge-bases-071
    q: "An application must read the text in uploaded photos and know where in the image it is, with no knowledge base. Which Amazon Bedrock feature does this?"
    a: "**Bedrock Data Automation**. Its image output has the detected text with bounding boxes and confidence scores."
    facts: [bda-image-text]
---
Parsing turns raw files into the content that gets chunked. A transformation Lambda function adds your own step during ingestion. If the text never gets extracted, no retrieval setting can find it.

| Parser | Fits | Cost |
|---|---|---|
| Default | Text-only documents | No charge |
| Bedrock Data Automation | Tables and images with no prompt to write | Per page or image |
| Foundation model | Extraction that needs your own prompt | Per token |

### How it works

1. The parser extracts content from each file.
2. The chunking strategy splits it, unless you choose none.
3. A Lambda function, if set, reads the files from S3, splits or enriches them and writes them back.
4. The chunks are embedded and indexed.

### Exam cues

- If the question says tables or figures in PDFs, think advanced parsing, because the default reads text only.
- If the question says custom extraction instructions, think foundation model parser, because its prompt can be changed.
- If the question says chunking logic of your own, think no chunking plus Lambda, because a transformation function then splits the files itself.
- If the question says extract text from images and its position, think Bedrock Data Automation on its own, because it returns bounding boxes without a knowledge base.
- If the question says lowest cost for plain text, think default parser, because it has no usage charge.

### Remember

- Parser type is locked per data source.
- Chunk metadata beats file metadata.
- Test parsing on a sample first: an ingestion mistake means ingesting again.

> **Trap:** An advanced parser applies to every PDF in the data source. Put text-only files in another data source if their parsing cost matters.
