---
title: REST API resources, Lambda permissions and exports
level: associate
order: 65
facts:
  - id: tree
    text: A REST API organizes its resources in a tree, and each resource can expose methods with their own HTTP verbs, such as GET or POST.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-basic-concept.html
  - id: method-integration
    text: A method request defines what a client must send, and the integration request of that method is the internal interface that passes the call to its backend.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-basic-concept.html
  - id: function-policy
    text: API Gateway gets permission to invoke a Lambda function from the resource-based policy of the function; the grant can cover a whole API or one stage, resource or method.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway.html
  - id: auto-grant
    text: The Lambda console, the API Gateway console and AWS SAM templates update the function policy for you; for an existing API you add it yourself, for example with `add-permission`.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway.html
  - id: source-arn
    text: The source ARN in the function permission contains the API ID, so a permission written for one API does not cover another API.
    source: https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway.html
  - id: export
    text: A REST API stage can be exported as an OpenAPI 2.0 or 3.0 file, in JSON or YAML.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-export-api.html
  - id: export-extensions
    text: An export can include the API Gateway extensions, which carry the integration settings and request validators, or Postman extensions; you choose them with the `extensions` parameter.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-export-api.html
  - id: import-modes
    text: Importing an OpenAPI file can overwrite an existing REST API or merge the definition into it.
    source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-import-api.html
cards:
  - id: api-gateway-135
    q: A Lambda function runs fine on its own, but every call through a new API Gateway REST API created with raw API calls fails. Which permission is missing?
    a: "Permission for API Gateway in the resource-based policy of the function.\nConsoles and AWS SAM add it for you. Otherwise add it yourself."
    trap: true
    facts: [function-policy, auto-grant]
  - id: api-gateway-136
    q: An API Gateway REST API is exported and imported in another account to rebuild it. The new API has no integrations. What went wrong in the export?
    a: "The API Gateway extensions were left out.\nWithout them the OpenAPI file describes paths and methods, but not integrations or request validators. Export with `extensions` set to include them."
    trap: true
    facts: [export-extensions, export]
  - id: api-gateway-137
    q: A REST API was rebuilt in Amazon API Gateway from an exported definition and calls the same Lambda functions as the original. Why can it not invoke them?
    a: "The permission in each function policy names the original API ID.\nGrant invoke permission to the new API as well; an OpenAPI file does not change the policy of a function."
    facts: [source-arn, function-policy]
  - id: api-gateway-138
    q: In one API Gateway REST API, GET on a path must read from one backend and POST on the same path must go to another. Does this need two APIs?
    a: "No. Each method of a resource has its own integration.\nCreate both methods on the same resource and point each one at its backend."
    facts: [tree, method-integration]
  - id: api-gateway-139
    q: Only the GET method of one resource in an Amazon API Gateway REST API should be able to invoke a Lambda function. Where is that limit set?
    a: "In the source ARN of the permission in the function policy.\nIt can name one stage, method and resource, or use wildcards for wider access."
    facts: [function-policy, source-arn]
  - id: api-gateway-140
    q: A team edits an OpenAPI file with a few new paths and wants to add them to an existing API Gateway REST API without removing the rest. Which import mode fits?
    a: Merge. Overwrite replaces the current definition with the file.
    facts: [import-modes]
---

A REST API is a tree of resources with methods, and every method leads to its own backend. Two things live outside that tree and are easy to forget: the permission on each Lambda function, and the integration settings that a plain OpenAPI export leaves out.

### How it works

1. Build the resource tree and add methods to each resource. Each method has its own integration.
2. For a Lambda backend, grant API Gateway permission in the resource-based policy of the function. The source ARN limits it to an API, stage, method or resource.
3. Export a stage as OpenAPI 2.0 or 3.0. Include the API Gateway extensions to keep integrations and validators.
4. Import the file to create an API, overwrite one, or merge into one.
5. After building a new API from a file, grant it invoke permission on every Lambda function it calls.

| How the API was built | Function permission |
|---|---|
| Lambda or API Gateway console | Added for you |
| AWS SAM template | Added for you |
| Existing or imported API | Add it yourself |

### Exam cues

- If the question says the function works alone but fails through the API, think the resource-based policy of the function, because API Gateway gets its permission there.
- If the question says move or back up a REST API with its integrations, think an OpenAPI export with API Gateway extensions, because a plain export has no integration settings.
- If the question says a copied API cannot call its functions, think a new grant, because the old permission names the old API ID.

### Remember

- Permission to invoke a function sits on the function, not in the OpenAPI file.
- Export formats: OpenAPI 2.0 or 3.0, JSON or YAML.
- Import modes: overwrite or merge.

> **Trap:** An export and import copies the API definition, not the access it had to Lambda functions.
