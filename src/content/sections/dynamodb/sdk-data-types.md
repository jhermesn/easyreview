---
title: "Data types in the AWS SDKs"
level: associate
order: 155
facts:
  - id: typed-values
    text: "Low-level DynamoDB operations such as ExecuteStatement return items as attribute maps with type keys, and a number is a string under N."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_ExecuteStatement.html
  - id: js-document-client
    text: "The DynamoDB document client of the AWS SDK for JavaScript lets code use native types such as Array, Number and Object in place of typed attribute values."
    source: https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/migrate-dynamodb-doc-client.html
  - id: js-unmarshall
    text: "In the AWS SDK for JavaScript, marshall() turns a JavaScript object into DynamoDB JSON and unmarshall() does the reverse."
    source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/programming-with-javascript.html
  - id: boto-decimal
    text: "The Boto3 DynamoDB resource maps the DynamoDB number type to Python Decimal."
    source: https://docs.aws.amazon.com/boto3/latest/reference/customizations/dynamodb.html
  - id: boto-no-float
    text: "The Boto3 DynamoDB type serializer rejects Python float values with a TypeError and asks for Decimal."
    source: https://docs.aws.amazon.com/boto3/latest/_modules/boto3/dynamodb/types.html
  - id: decimal-to-json
    text: "The AWS Python tutorial for an HTTP API with DynamoDB converts Decimal values with float() before json.dumps, and builds a Decimal from the text of the incoming number."
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-dynamo-db.html
cards:
  - id: dynamodb-168
    q: "A Node.js function returns DynamoDB items to a browser with values such as `{\"S\": \"Ana\"}`. Which two fixes return plain values?"
    a: "Use the DynamoDB document client with `GetCommand`, or call `unmarshall()` on the item from the low-level client."
    facts: [js-document-client, js-unmarshall]
  - id: dynamodb-169
    q: "A DynamoDB PartiQL `ExecuteStatement` call selects only two attributes. Does this remove the type keys from the result?"
    a: "No. Selecting attributes changes which values return, not their form.\nThe result is still a map of typed attribute values."
    trap: true
    facts: [typed-values]
  - id: dynamodb-170
    q: "A Python function writes `19.99` as a float with the Boto3 DynamoDB resource and gets a TypeError. What should it write?"
    a: "`Decimal('19.99')`. Boto3 does not accept float for DynamoDB numbers.\nBuild the Decimal from text to keep the exact value."
    trap: true
    facts: [boto-no-float, boto-decimal]
  - id: dynamodb-171
    q: "A Python AWS Lambda function reads a DynamoDB item with Boto3, and `json.dumps` fails on a price. Why, and what fixes it?"
    a: "The price is a `Decimal`, which `json.dumps` does not encode by itself.\nConvert it first, for example with `float()` when an exact decimal value is not needed."
    trap: true
    facts: [decimal-to-json, boto-decimal]
---
Amazon DynamoDB describes each value with a type key, such as `S` for a string and `N` for a number sent as text. Low-level clients show this form. Higher-level clients convert it to the native types of the language, and that conversion has traps for numbers.

### How it works

1. A low-level client sends and receives typed values, such as `{"N": "42"}`.
2. In JavaScript, use the document client, or `marshall()` and `unmarshall()`.
3. In Python, the Boto3 resource converts types. Numbers become `Decimal` in both directions.
4. Convert `Decimal` before you write JSON for an API response.

### Exam cues

- If the question says type keys appear in an API response, think the document client or `unmarshall()`, because the low-level client returns typed values.
- If the question says a float is rejected in Python, think `Decimal`, because Boto3 does not store floats.
- If the question says type keys remain after a projection was added, think conversion in the SDK, because a projection only chooses attributes.

### Remember

- Boto3 numbers: `Decimal`, never `float`.
- `unmarshall()`: typed values to native object.

> **Trap:** A `float` can lose decimal digits. Keep `Decimal`, or a string, for money.
