---
{
  "title": "Graph models, query languages and loading",
  "level": "associate",
  "order": 20,
  "facts": [
    {
      "id": "graph-elements",
      "text": "Neptune represents relationships and properties as statements whose subject identifies the source, predicate identifies the relationship or property, and object identifies the target or value.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/feature-overview-data-model.html"
    },
    {
      "id": "property-graph-languages",
      "text": "Gremlin queries property graphs through traversal steps and openCypher is a declarative language for them; both can query the same Neptune property-graph data however it was loaded.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/access-graph-queries.html"
    },
    {
      "id": "sparql",
      "text": "SPARQL uses graph-pattern matching to query RDF data, rather than the property-graph data accessed by Gremlin and openCypher.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/access-graph-queries.html"
    },
    {
      "id": "load-access",
      "text": "Neptune bulk loading reads files from S3 with less overhead than many inserts, using an IAM role with Read and List access, an S3 VPC endpoint and an HTTP request; SSE-KMS needs kms:decrypt and SSE-C is unsupported.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/bulk-load.html"
    },
    {
      "id": "analytics",
      "text": "Neptune Analytics loads graph data from S3 or from Neptune Database into memory for algorithms, analytical queries and vector search in traversals.",
      "source": "https://docs.aws.amazon.com/neptune-analytics/latest/userguide/what-is-neptune-analytics.html"
    },
    {
      "id": "traversal-choice",
      "text": "DynamoDB adjacency lists model relationships, while AWS recommends Neptune for complex real-time multi-node or multi-level graph traversals.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-adjacency-graphs.html"
    },
    {
      "id": "use-cases",
      "text": "Neptune serves highly connected data such as recommendation engines, fraud detection, knowledge graphs, drug discovery and network security.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/intro.html"
    },
    {
      "id": "load-region",
      "text": "The S3 bucket for a Neptune bulk load must be in the same AWS Region as the cluster.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/bulk-load-data.html"
    },
    {
      "id": "gremlin-files",
      "text": "The Gremlin CSV load format puts vertices and edges in separate files.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/bulk-load-tutorial-format-gremlin.html"
    },
    {
      "id": "rdf-formats",
      "text": "RDF data loads as N-Triples, N-Quads, RDF/XML or Turtle.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/bulk-load-tutorial-format.html"
    },
    {
      "id": "vpc",
      "text": "Neptune endpoints are reachable inside its VPC, usually from compute running there, or through a public endpoint if one is enabled.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/security-vpc.html"
    },
    {
      "id": "bfs",
      "text": "Breadth-first search finds nodes level by level outward from starting nodes; Neptune Analytics provides it as an algorithm.",
      "source": "https://docs.aws.amazon.com/neptune-analytics/latest/userguide/bfs-standard.html"
    },
    {
      "id": "dms-target",
      "text": "AWS DMS can migrate relational data into Neptune as a target endpoint.",
      "source": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Target.Neptune.html"
    },
    {
      "id": "dms-sources",
      "text": "Neptune is not in the list of AWS DMS source endpoints for data migration.",
      "source": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Introduction.Sources.html"
    },
    {
      "id": "streams-out",
      "text": "Neptune Streams records every change to the graph, in order, so other systems can consume the changes.",
      "source": "https://docs.aws.amazon.com/neptune/latest/userguide/streams.html"
    }
  ],
  "cards": [
    {
      "id": "neptune-006",
      "q": "A Neptune graph was populated through Gremlin. Can an application query those property-graph records with openCypher?",
      "a": "Yes. Both languages query the same Neptune property-graph data regardless of how it was loaded.",
      "facts": [
        "property-graph-languages"
      ],
      "trap": true
    },
    {
      "id": "neptune-007",
      "q": "An application stores RDF data in Neptune. Which query language fits?",
      "a": "SPARQL, which matches patterns against RDF graphs.",
      "facts": [
        "sparql"
      ]
    },
    {
      "id": "neptune-008",
      "q": "A Neptune application expresses relationship queries as successive traversal steps. Which language fits?",
      "a": "Gremlin. Each step follows graph relationships.",
      "facts": [
        "property-graph-languages"
      ]
    },
    {
      "id": "neptune-009",
      "q": "A large initial Neptune import is using individual mutation requests. Which loading mechanism should it evaluate?",
      "a": "The bulk loader, which reads S3 files with lower overhead for large datasets.",
      "facts": [
        "load-access"
      ]
    },
    {
      "id": "neptune-010",
      "q": "Which access components does the Neptune bulk-loader workflow need to retrieve S3 files?",
      "a": "An IAM role with S3 Read and List access and an S3 VPC endpoint. Start loading through an HTTP request.",
      "facts": [
        "load-access"
      ]
    },
    {
      "id": "neptune-011",
      "q": "A Neptune bulk import uses SSE-KMS objects. Which extra key permission is needed?",
      "a": "kms:decrypt, in addition to access to the S3 objects.",
      "facts": [
        "load-access"
      ]
    },
    {
      "id": "neptune-012",
      "q": "A graph workload combines vector similarity with algorithms across most of the graph. Which Neptune offering fits?",
      "a": "Neptune Analytics. Its in-memory graph supports analytical algorithms and vector search within traversals.",
      "facts": [
        "analytics"
      ]
    },
    {
      "id": "neptune-013",
      "q": "A DynamoDB adjacency-list design must evolve into complex real-time multi-hop traversals. Which AWS database should be evaluated?",
      "a": "Amazon Neptune. AWS recommends it for these complex graph workflows.",
      "facts": [
        "traversal-choice"
      ]
    },
    {
      "id": "neptune-022",
      "q": "A Neptune bulk load must read CSV files from a bucket in another AWS Region. Can the loader use the bucket where it is?",
      "a": "No. The bucket must be in the cluster's Region, so copy the files there first.",
      "trap": true,
      "facts": [
        "load-region"
      ]
    },
    {
      "id": "neptune-023",
      "q": "Which Neptune Analytics algorithm visits a graph level by level from a starting node?",
      "a": "Breadth-first search (BFS).",
      "facts": [
        "bfs"
      ]
    },
    {
      "id": "neptune-027",
      "q": "Changes in an Amazon Neptune graph must reach another data store continuously. Can AWS DMS use Neptune as the source?",
      "a": "No. Neptune is a DMS target, not a source.\nUse Neptune Streams and a consumer that reads the change log.",
      "facts": [
        "dms-target",
        "dms-sources",
        "streams-out"
      ],
      "trap": true
    }
  ],
  "diagrams": [
    {
      "id": "neptune-bulk-files",
      "title": "Bulk load from S3",
      "width": 800,
      "height": 180,
      "nodes": [
        {
          "id": "files",
          "label": "S3 files",
          "icon": "res-simple-storage-service-bucket",
          "x": 90,
          "y": 55,
          "w": 250,
          "h": 72,
          "tone": "storage"
        },
        {
          "id": "graph",
          "label": "Neptune",
          "icon": "neptune",
          "x": 460,
          "y": 55,
          "w": 250,
          "h": 72,
          "tone": "database"
        }
      ],
      "edges": [
        {
          "from": "files",
          "to": "graph",
          "step": 1
        }
      ],
      "steps": [
        "After an HTTP loader request, Neptune assumes the S3 read role and retrieves files through the S3 VPC endpoint."
      ],
      "facts": [
        "load-access"
      ]
    }
  ]
}
---
Neptune is a graph database for highly connected data, such as fraud rings, recommendations, knowledge graphs and network security. It separates property-graph queries from RDF queries. Choose the graph model and language together, then use bulk loading for a large initial dataset.

### How it works

1. Represent entities as vertices and relationships as edges. Properties attach values to graph elements.
2. For a property graph, use Gremlin traversal steps or declarative openCypher queries. Both languages access the same stored property graph.
3. For RDF data, use SPARQL graph-pattern queries.
4. Put import files in Amazon S3, provide a read role and an S3 VPC endpoint, and submit an HTTP loader request. Neptune retrieves the files using that role. The bucket is in the cluster's Region. Gremlin CSV keeps vertices and edges in separate files; RDF uses formats such as Turtle or N-Quads.
5. For algorithms across much of a graph, load data into Neptune Analytics from S3 or Neptune Database. Analytics combines in-memory graph algorithms with vector search.
6. To load relational data from a running database, use AWS DMS with Neptune as the target. To send changes out of Neptune, use Neptune Streams.

| Requirement | Choice | Reason |
|---|---|---|
| Stepwise property-graph traversal | Gremlin | Traversal steps follow relationships |
| Declarative property-graph queries | openCypher | Shares property-graph data with Gremlin |
| RDF pattern queries | SPARQL | Targets the RDF model |

Run clients such as Lambda functions or notebooks where they can reach the VPC, unless you enable a public endpoint.

### Exam cues

- If the question says a large initial import with many individual inserts, think Neptune bulk loader, because it reduces loading overhead.
- If the question says deep, changing real-time relationship traversals, think Neptune, because AWS recommends it beyond DynamoDB adjacency-list workflows.
- If the question says algorithms across most of a graph plus vector similarity, think Neptune Analytics, because those operations run on its in-memory graph.
- If the question says read changes from Neptune, do not think AWS DMS, because Neptune is a DMS target and not a source.

### Remember

- A property graph loaded through one supported language remains queryable through the other.
- Bulk loading needs S3 permissions, an S3 VPC endpoint and a bucket in the same Region.
- Breadth-first search works outward level by level.
- SSE-KMS loading needs `kms:decrypt`; SSE-C loading is unsupported.

> **Trap:** SPARQL targets RDF. It does not provide another language for the property graph shared by Gremlin and openCypher.
