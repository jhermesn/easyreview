---
title: Response and semantic caching
level: associate
order: 30
facts:
  - id: exact-vs-semantic
    text: An exact-match cache treats every different string as a new query, while a semantic cache compares embeddings and returns a stored response when an earlier query is similar above a set threshold.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-overview.html
  - id: valkey
    text: ElastiCache for Valkey supports semantic caching with vector search.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching.html
  - id: memorydb
    text: MemoryDB vector search offers Flat and HNSW indexes and can combine the nearest-neighbor search with tag and numeric filters.
    source: https://docs.aws.amazon.com/memorydb/latest/devguide/vector-search-overview.html
  - id: threshold
    text: The similarity threshold trades hit rate against answer quality; AWS advises starting high, at 0.90 to 0.95, and lowering it while monitoring accuracy.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-best-practices.html
  - id: filters
    text: AWS advises using what the application already knows (product, category, region, user segment) as tag or numeric filters that limit what is cached and what counts as a match.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-best-practices.html
  - id: dynamic
    text: Semantic caching suits repeated queries with fairly stable answers; real-time or highly dynamic answers are often poor candidates.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-best-practices.html
  - id: ttl
    text: Set the cache TTL by how often the data or model outputs change; longer TTLs raise the hit rate and the risk of outdated answers.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-best-practices.html
  - id: apigw
    text: When caching is enabled on an API Gateway REST API stage, only GET methods are cached by default; the TTL defaults to 300 seconds with a maximum of 3600.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html
  - id: cloudfront
    text: CloudFront caches responses to GET and HEAD requests, and optionally OPTIONS requests.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesCacheBehavior.html
  - id: cache-key
    text: A CloudFront cache hit needs the same cache key as an earlier request, and the key should hold the values that change the origin's response and no others.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html
  - id: batch
    text: Batch inference processes many prompts asynchronously and writes the responses to Amazon S3.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html
  - id: lookup-cost
    text: A semantic cache hit still calls the embedding model, although it skips the LLM.
    source: https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-architecture.html
  - id: opensearch
    text: A vector index in OpenSearch Serverless can serve as a semantic cache that stores the embeddings of earlier prompts with their answers.
    source: https://aws.amazon.com/blogs/machine-learning/build-a-read-through-semantic-cache-with-amazon-opensearch-serverless-and-amazon-bedrock/
cards:
  - id: genai-cost-and-performance-017
    q: Users of an assistant on Amazon Bedrock ask the same questions in different words. A cache keyed on a hash of the question rarely hits. What fits?
    a: "A **semantic cache**, for example vector search in ElastiCache for Valkey.\nIt matches by meaning, not by exact string."
    facts: [exact-vs-semantic, valkey]
  - id: genai-cost-and-performance-018
    q: A semantic cache in front of Amazon Bedrock returns answers to questions that only look alike. What should change first?
    a: "**Raise the similarity threshold**, then tune it while checking accuracy.\nHit rate falls and matches get stricter."
    facts: [threshold]
  - id: genai-cost-and-performance-019
    q: A semantic cache for an Amazon Bedrock support bot mixes up answers for two product versions whose questions are worded almost the same. What fits?
    a: "**Filter by product and version** in the cache search.\nSimilarity alone may not separate them."
    trap: true
    facts: [filters]
  - id: genai-cost-and-performance-020
    q: A multi-tenant application shares one semantic cache in front of Amazon Bedrock. What keeps one tenant from receiving another tenant's cached answer?
    a: "A **tenant filter** on every lookup and entry, taken from the verified context.\nA similar question from another tenant must not match."
    facts: [filters, exact-vs-semantic]
  - id: genai-cost-and-performance-021
    q: A generative AI assistant answers questions about live stock levels. Should its answers go into a semantic cache with a one-day TTL?
    a: "No. **Live data** is a poor candidate.\nThe cached answer goes stale while still matching."
    trap: true
    facts: [dynamic, ttl]
  - id: genai-cost-and-performance-022
    q: Answers from an Amazon Bedrock application are sent as POST requests through Amazon CloudFront, and nothing is cached. Why?
    a: "CloudFront **does not cache POST responses**.\nFor known questions, a GET with the values that change the answer can be cached."
    trap: true
    facts: [cloudfront, cache-key]
  - id: genai-cost-and-performance-024
    q: An application shows the same few hundred most frequent questions all day, and their source changes once a day. How can Amazon Bedrock answers be ready cheaply?
    a: "**Precompute them with batch inference** after each source update and serve the stored answers."
    facts: [batch, ttl]
  - id: genai-cost-and-performance-057
    q: "A semantic cache in front of an Amazon Bedrock model has a very low hit rate. Can it cost more than having no cache?"
    a: "Yes. **Every request pays for an embedding call and the store**, and only hits save a model call.\n- Compare that cost with the tokens saved, or remove the cache."
    trap: true
    facts: [lookup-cost]
  - id: genai-cost-and-performance-058
    q: "Identical public questions reach a model behind Amazon CloudFront, but as POST requests, so nothing is cached. How can the edge cache answer them?"
    a: "Send a **GET request** whose URL carries a hash of the normalized prompt, model ID and parameters.\n- The hash becomes part of the cache key. Keep personal data out of such a cache."
    facts: [cloudfront, cache-key]
  - id: genai-cost-and-performance-059
    q: "After a prompt template changed, an exact-match cache on AWS still returns answers made with the old one. What was missing from the cache key?"
    a: "The **versions**: prompt, model, parameters and data index.\n- A new version then misses the old entries."
    facts: [cache-key]
---
A response cache returns a stored answer without calling the model. It removes both token cost and generation time, and it is wrong whenever the stored answer no longer fits the new request.

### How it works

1. Build the lookup: an exact key, or an embedding of the question.
2. On a hit, return the stored answer.
3. On a miss, call the model, then store the answer with a TTL.
4. Empty or re-version the cache when the prompt, model or index changes.
5. Store the model ID, parameters, prompt version and data version with each answer, so that old results are not reused.
6. Track hit rate, tokens saved and wrong hits reported by users.

| Cache | Fits | Weak point |
|---|---|---|
| Exact key (normalized prompt, model, parameters, versions, tenant) | Repeats of the same request | Any rewording misses |
| Semantic (ElastiCache for Valkey, MemoryDB, or OpenSearch where it already runs) | Same meaning, different words | Similar is not the same |
| API Gateway or CloudFront | Requests identified by URL and parameters, mainly GET | No match by meaning |
| Precomputed in batch | Known frequent questions | Only what you predicted |

Do not cache answers that are personal, live or meant to vary.

### Exam cues

- If the question says rephrased questions, think semantic cache.
- If the question says identical requests only and no wrong matches, think an exact cache.
- If the question says different answers per user group or product, think filters.
- If the question says POST requests are not cached, think of the HTTP method.

### Remember

- A semantic lookup costs an embedding call on hits and misses.
- Semantic threshold: start at 0.90 to 0.95 and lower with care.
- API Gateway: GET by default, TTL 300 seconds, maximum 3600.
- CloudFront: GET and HEAD, optionally OPTIONS.

> **Trap:** A higher hit rate is not always better. A threshold that is too low saves money by answering a different question.
