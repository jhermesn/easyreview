---
{
  "title": "Encryption and private access",
  "level": "associate",
  "order": 100,
  "facts": [
    {
      "id": "managed-key",
      "text": "An AWS managed DynamoDB key and its policy can be viewed, but the policy cannot be changed; its KMS calls can be audited in CloudTrail.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/encryption.usagenotes.html#dynamodb-kms"
    },
    {
      "id": "transaction-copy",
      "text": "A DynamoDB table using a customer managed key supports transactions, but the service temporarily stores a transaction request copy encrypted with an AWS owned key for durability.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/encryption.usagenotes.html#encryption.usagenotes.encryptiontypes"
    },
    {
      "id": "endpoint-types",
      "text": "DynamoDB gateway endpoints route traffic to DynamoDB public IP addresses through VPC route tables; interface endpoints use private IP addresses and allow on-premises access. Both keep traffic on the AWS network.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/privatelink-interface-endpoints.html#types-of-vpc-endpoints-for-ddb"
    },
    {
      "id": "endpoint-cost",
      "text": "DynamoDB gateway endpoints have no endpoint charge; interface endpoints are billed.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/privatelink-interface-endpoints.html#types-of-vpc-endpoints-for-ddb"
    },
    {
      "id": "encrypted-resources",
      "text": "DynamoDB encryption at rest covers table data, local and global secondary indexes, streams, global tables and backups on durable storage.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/EncryptionAtRest.html"
    },
    {
      "id": "customer-key",
      "text": "With a customer managed key for DynamoDB, the customer manages the key policy and can audit KMS calls in CloudTrail.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/encryption.usagenotes.html#dynamodb-kms"
    },
    {
      "id": "endpoint-url",
      "text": "DynamoDB interface endpoint clients must use the endpoint-specific URL; AWS warns against private hosted zones that override DynamoDB endpoint DNS names.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/privatelink-interface-endpoints.html#privatelink-considerations"
    },
    {
      "id": "index-key",
      "text": "DynamoDB local and global secondary indexes use the base table encryption key.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/encryption.usagenotes.html#encryption.usagenotes.tabledata"
    },
    {
      "id": "dax-key-restriction",
      "text": "Customer managed KMS keys cannot encrypt DynamoDB Accelerator (DAX) clusters at rest.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/encryption.usagenotes.html#encryption.usagenotes.encryptiontypes"
    },
    {
      "id": "cross-account-policy",
      "text": "Cross-account DynamoDB table access requires permission in the table resource policy and in the caller identity policy.",
      "source": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-cross-account-access.html"
    }
  ],
  "cards": [
    {
      "id": "dynamodb-084",
      "q": "A team needs to view an AWS managed key for a DynamoDB table and audit its use. Can the team also change its key policy?",
      "a": "No. The team can view the key and policy and audit KMS calls in CloudTrail, but cannot change that policy.",
      "trap": true,
      "facts": [
        "managed-key"
      ]
    },
    {
      "id": "dynamodb-085",
      "q": "A team needs to control the encryption key policy for a DynamoDB table and audit key use. Which key type fits?",
      "a": "A customer managed key. The customer manages its policy and can audit KMS calls in CloudTrail.",
      "facts": [
        "customer-key"
      ]
    },
    {
      "id": "dynamodb-086",
      "q": "Does DynamoDB encryption at rest cover only the base table data?",
      "a": "No. It also covers secondary indexes, streams, global tables and backups on durable storage.",
      "trap": true,
      "facts": [
        "encrypted-resources"
      ]
    },
    {
      "id": "dynamodb-087",
      "q": "Which DynamoDB data is protected by encryption at rest, and which key protects its secondary indexes?",
      "a": "Table data, secondary indexes, streams, global tables and backups are covered on durable storage. Both secondary index types use the base table key.",
      "facts": [
        "encrypted-resources",
        "index-key"
      ]
    },
    {
      "id": "dynamodb-088",
      "q": "An on-premises application needs private network access to DynamoDB. Which VPC endpoint type fits?",
      "a": "An interface endpoint. It provides access using private IP addresses and supports on-premises access; a gateway endpoint does not.",
      "facts": [
        "endpoint-types"
      ]
    },
    {
      "id": "dynamodb-089",
      "q": "A workload in a VPC needs private access to DynamoDB without an endpoint charge. Which endpoint type fits?",
      "a": "A gateway endpoint. It uses route tables, keeps traffic on the AWS network and has no endpoint charge.",
      "facts": [
        "endpoint-types",
        "endpoint-cost"
      ]
    },
    {
      "id": "dynamodb-090",
      "q": "A team compares DynamoDB VPC endpoints for access from a VPC. How do their endpoint charges differ?",
      "a": "Gateway endpoints have no endpoint charge; interface endpoints are billed.",
      "facts": [
        "endpoint-cost"
      ]
    },
    {
      "id": "dynamodb-091",
      "q": "A security standard requires customer managed KMS keys for every stored copy of DynamoDB data. Can a DynamoDB Accelerator (DAX) cluster meet that encryption requirement?",
      "a": "No. DAX cluster encryption at rest does not support customer managed KMS keys.",
      "trap": true,
      "facts": [
        "dax-key-restriction"
      ]
    },
    {
      "id": "dynamodb-102",
      "q": "What permissions allow a caller in another account to read a DynamoDB table?",
      "a": "Grant the read action in both the table resource policy and the caller identity policy.",
      "facts": [
        "cross-account-policy"
      ]
    },
    {
      "id": "dynamodb-124",
      "q": "Does using public DynamoDB IP addresses through a gateway VPC endpoint mean application traffic leaves the AWS network?",
      "a": "No. A gateway endpoint routes DynamoDB public IP traffic over the AWS network. Interface endpoints use private IP addresses.",
      "facts": [
        "endpoint-types"
      ]
    }
  ],
  "revised": [
    {
      "date": "2026-12-10",
      "note": "DAX cluster encryption notes now distinguish its customer managed key restriction from DynamoDB table key choices.",
      "cards": []
    },
    {
      "date": "2026-12-13",
      "note": "Flashcards were rewritten to match the depth of every exam that maps this section.",
      "cards": [
        "dynamodb-086",
        "dynamodb-089"
      ]
    },
    {
      "date": "2026-12-17",
      "note": "Endpoint notes now distinguish public service IP addresses from the private network route used by gateway endpoints.",
      "cards": []
    }
  ]
}
---
Amazon DynamoDB protects stored data with encryption and provides VPC endpoints for private network access. The key choice controls who manages access to the key; the endpoint choice controls the network path.

### How it works

1. DynamoDB encrypts table data and related resources at rest, including secondary indexes, streams, global tables and backups. Both kinds of secondary index use the base table's encryption key.
2. Choose an AWS managed key to view the key and audit its use in AWS CloudTrail. Choose a customer managed key when you also need to manage the key policy. DynamoDB Accelerator (DAX), the in-memory cache for DynamoDB, cannot use customer managed keys for cluster encryption at rest.
3. A table using a customer managed key can use transactions. DynamoDB temporarily stores a transaction request copy under an AWS owned key for durability.
4. Use a gateway endpoint for VPC access through a route table, or an interface endpoint for access using private IP addresses, including from on premises. Both keep traffic on the AWS network.
5. For a DynamoDB interface endpoint, configure the client with its endpoint-specific URL. Avoid private DNS overrides of DynamoDB endpoint names.

### Exam cues

- If the question says another account needs table access, think both resource and identity policies, because each side must allow the action.

- If the question says audit key use but AWS manages the key policy, think AWS managed key, because its key and policy are visible and its KMS calls appear in CloudTrail.
- If the question says control the key policy, think customer managed key, because the customer manages its access policies.
- If the question says reach DynamoDB privately from on premises, think interface endpoint, because a gateway endpoint does not provide on-premises access.
- If the question says configure a DynamoDB interface endpoint client, think endpoint-specific URL, because private DNS overrides can route requests unexpectedly.

### Remember

- A gateway endpoint uses DynamoDB public IP addresses while keeping traffic on the AWS network; an interface endpoint uses private IP addresses.

- Local and global secondary indexes use the base table's encryption key.
- DAX clusters do not support customer managed KMS keys for encryption at rest.
- Gateway endpoints have no endpoint charge; interface endpoints are billed.

> **Trap:** A customer managed table key does not encrypt the temporary transaction request copy. DynamoDB uses an AWS owned key for that copy.
