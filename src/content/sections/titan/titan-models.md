---
title: Titan models in Bedrock
level: associate
order: 10
facts:
  - id: family
    text: The Amazon Titan models in Amazon Bedrock include Titan Text Embeddings V2, Titan Multimodal Embeddings G1 and Titan Image Generator G1 v2.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-models.html
  - id: text-limits
    text: The input limit of Titan Text Embeddings V2 is 8,192 tokens or 50,000 characters, and its vectors have 1,024 (default), 512 or 256 dimensions.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html
  - id: text-languages
    text: Titan Text Embeddings V2 is optimized for English with support for many other languages, and cross-language queries give weaker results.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html
  - id: text-params
    text: Inference parameters such as maxTokenCount and topP do not apply to Titan text embedding models.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html
  - id: text-chunk
    text: For retrieval, AWS recommends splitting long documents into logical segments such as paragraphs or sections.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html
  - id: rpm
    text: Bedrock limits embedding models by a requests per minute (RPM) quota instead of a tokens per minute quota.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html
  - id: batch
    text: "Amazon Titan Text Embeddings offers low latency calls, recommended for the retrieval step, and throughput optimized batch jobs for faster indexing."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html
  - id: mm-limits
    text: Titan Multimodal Embeddings G1 takes English text of up to 256 tokens and images up to 25 MB, and returns vectors of 1,024 (default), 384 or 256 dimensions.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-multiemb-models.html
  - id: mm-space
    text: Titan Multimodal Embeddings G1 puts text, images or both into one shared semantic space, for uses such as searching images by text.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-multiemb-models.html
  - id: mm-finetune
    text: Titan Multimodal Embeddings G1 can be fine-tuned with image and text pairs.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-multiemb-models.html
  - id: watermark
    text: Titan Image Generator adds an invisible watermark and C2PA metadata to the images it generates.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-image-models.html
  - id: lifecycle
    text: A Bedrock model is Active, Legacy or End-of-Life; after end of life, requests to it fail unless a private arrangement exists. The state can differ by Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle-legacy.html
  - id: mm-request
    text: "A Titan Multimodal Embeddings G1 request carries the image as a base64-encoded string in the inputImage field of the JSON body."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-titan-embed-mm.html
  - id: mm-average
    text: "Sending inputText and inputImage together to Titan Multimodal Embeddings G1 returns one vector that averages the text and image embeddings."
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-titan-embed-mm.html
cards:
  - id: titan-002
    q: A team wants users to search a photo catalog with written descriptions. Which Amazon Titan model fits?
    a: "Titan Multimodal Embeddings G1.\nIt puts text and images in one shared space."
    facts: [mm-space]
  - id: titan-003
    q: A pipeline sends multi-page documents to Amazon Titan Multimodal Embeddings G1 for text retrieval. What is the problem?
    a: "Its text input stops at 256 tokens.\nUse Titan Text Embeddings V2, which takes up to 8,192, on logical segments."
    trap: true
    facts: [mm-limits, text-limits, text-chunk]
  - id: titan-004
    q: A knowledge base in Korean is queried in German using Amazon Titan Text Embeddings V2. What should the team expect?
    a: "Weaker results.\nCross-language queries are sub-optimal with this model."
    facts: [text-languages]
  - id: titan-005
    q: A developer adds maxTokenCount and topP to an Amazon Titan Text Embeddings request. Are they valid?
    a: "No. These embedding models do not support inference parameters such as those."
    facts: [text-params]
  - id: titan-006
    q: "An indexing job sends one request for each chunk to an Amazon Bedrock embedding model and is throttled. Which quota is it hitting?"
    a: "**Requests per minute**, not tokens per minute.\nUse batch inference to index the corpus."
    trap: true
    facts: [rpm, batch]
  - id: titan-007
    q: What do images from Amazon Titan Image Generator carry to show they were generated?
    a: "An invisible watermark and C2PA metadata."
    facts: [watermark]
  - id: titan-008
    q: "A new Amazon Bedrock project wants to build on an older Titan model. What should the team check first?"
    a: "Its **lifecycle state** in the Region it will use.\nRequests to an end-of-life model fail."
    facts: [lifecycle]
  - id: titan-009
    q: "A developer puts an S3 URI in the inputImage field of an Amazon Titan Multimodal Embeddings G1 request, and it fails. What does the field expect?"
    a: "The image itself as a **base64-encoded string**.\nRead the object, encode it and place it in the JSON body."
    facts: [mm-request]
  - id: titan-010
    q: "An Amazon Titan Multimodal Embeddings G1 request has both a product photo and its description. Does it return two vectors?"
    a: "No. It returns **one vector** that averages both.\nSend two requests to get separate vectors."
    trap: true
    facts: [mm-average]
---
Amazon Titan is an earlier model family from AWS. Today it matters mostly for embeddings, the number vectors that let software compare meaning.

### How it works

1. Send text, an image or both to an embedding model.
2. Get back a vector of the chosen size.
3. Store it in a vector database, which does the similarity search.

| Model | Input | Vector sizes | Use |
|---|---|---|---|
| Text Embeddings V2 | Text up to 8,192 tokens | 1,024, 512, 256 | Documents and RAG |
| Multimodal Embeddings G1 | English text up to 256 tokens, image up to 25 MB | 1,024, 384, 256 | Image and text search |
| Image Generator G1 v2 | Prompts and images | Not an embedding model | Check its lifecycle state first |

Titan here is not the family for generating text. Pick a text model from the Bedrock catalog for that.

### Exam cues

- If the question says embed documents for retrieval, think Titan Text Embeddings.
- If the question says search images with text, think multimodal embeddings, because both share one space.
- If the question says quicker responses, think fewer dimensions, at the cost of detail.
- If the question says prove an image was generated, think the watermark.

### Remember

- Text V2: 8,192 tokens; 1,024, 512 or 256.
- Multimodal G1: 256 tokens; 1,024, 384 or 256.
- Embedding quota: requests per minute.
- Multimodal G1: base64 image; text plus image gives one averaged vector.

> **Trap:** The multimodal model is not the better choice for long text. Its text limit is small.
