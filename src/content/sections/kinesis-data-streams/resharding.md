---
title: "Resharding a provisioned stream"
level: associate
order: 15
facts:
  - id: hot-cold
    text: "Metrics show hot shards, which receive much more data than expected, and cold shards, which receive much less. Split the hot ones to add capacity for their hash keys, and merge the cold ones."
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-resharding-strategies.html
  - id: cost-direction
    text: "Splitting shards raises the capacity and cost of a stream; merging shards lowers both."
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-resharding-strategies.html
  - id: split-all
    text: "Splitting every shard doubles the capacity of the stream, which can be more than the load needs."
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-resharding-strategies.html
  - id: update-limits
    text: "One UpdateShardCount call cannot go above double or below half of the current shard count, and a stream can be scaled this way at most ten times in a rolling 24 hours."
    source: https://docs.aws.amazon.com/kinesis/latest/APIReference/API_UpdateShardCount.html
  - id: parent-first
    text: "If a consumer reads child shards before it has read all data in the parent shards, records for a hash key can be read out of order. Read the parents to the end first."
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-after-resharding.html
  - id: parent-end
    text: "A null next shard iterator means that a consumer has read all the data in a closed parent shard."
    source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-using-sdk-java-after-resharding.html
  - id: kcl-order
    text: "The KCL adapts to splits and merges and processes child shards only after their parent shard is completed and checkpointed."
    source: https://docs.aws.amazon.com/streams/latest/dev/kcl.html
cards:
  - id: kinesis-data-streams-054
    q: "One shard of a provisioned Kinesis Data Streams stream is overloaded and several others are almost idle. How should the stream be resharded?"
    a: "Split the hot shard and merge cold ones. That adds capacity where the load is without paying for a doubled stream."
    facts: [hot-cold, split-all]
  - id: kinesis-data-streams-055
    q: "A provisioned Kinesis Data Streams stream has 10 shards and must reach 60 before a known peak. Can one UpdateShardCount call do it?"
    a: "No. One call can at most double the count, so go 10 to 20 to 40 to 60. Start early, because ten scalings in 24 hours is the limit."
    trap: true
    facts: [update-limits]
  - id: kinesis-data-streams-056
    q: "A custom Kinesis Data Streams consumer reads records of one key out of order right after a reshard. What is wrong?"
    a: "It reads child shards before it has finished the parent shards. Read each parent until the next iterator is null, then start on its children."
    facts: [parent-first, parent-end]
  - id: kinesis-data-streams-057
    q: "Must a KCL application be changed to keep record order when a Kinesis Data Streams shard is split?"
    a: "No. The KCL finishes and checkpoints the parent shard before it processes the child shards."
    facts: [kcl-order]
---
Resharding changes the number of shards in a provisioned stream. A split turns one shard into two, and a merge turns two into one. On-demand streams do not need it, because Kinesis manages their shards.

### How it works

1. Use shard-level metrics to find hot and cold shards.
2. Split a hot shard, merge cold shards, or let `UpdateShardCount` change the total for the whole stream.
3. New records go to the child shards. Old records stay in the closed parent shards until retention ends.
4. A consumer that needs order reads each parent to the end, then its children. The KCL does this for you.

| Goal | Action | Cost |
|---|---|---|
| Relieve one overloaded shard | Split that shard | One more shard |
| Stop paying for idle shards | Merge cold shards | Fewer shards |
| Raise capacity of the whole stream | `UpdateShardCount` | Up to double in one call |

### Exam cues

- If the question says one shard is hot and the rest are idle, think split that shard, because doubling the whole stream costs more than the load needs.
- If the question says cut the cost of an underused provisioned stream, think merge cold shards, because fewer shards cost less.
- If the question says order breaks after resharding, think parent shards first, because unread records remain in them.
- If the question says a large peak on a known date, think several `UpdateShardCount` calls ahead of time, because each one can at most double the stream.

### Remember

- `UpdateShardCount`: between half and double the current count, ten times in 24 hours.
- Closed parent shards still hold unread records.

> **Trap:** A split does not help when all the load has one partition key. That key still maps to a single shard.
