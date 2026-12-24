---
title: Importing, generating and refactoring stacks
level: professional
order: 320
facts:
  - id: import-purpose
    text: Resource import brings existing resources into a new or existing stack through a change set, using a template that describes the whole stack and identifiers for each resource.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources-manually.html
  - id: import-policy
    text: Every resource being imported must have a DeletionPolicy attribute, which can be any value; resources already in the stack do not need one.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources-manually.html
  - id: import-no-changes
    text: An import operation does not allow creating or deleting resources or changing property configurations.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources-manually.html
  - id: import-no-match-check
    text: CloudFormation does not check that the template matches the actual resource configuration, so AWS recommends drift detection after an import and before further operations.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources-manually.html
  - id: nesting
    text: An existing stack can be nested into another through resource import, but only one level; a stack cannot be imported into a child stack, and a stack with children cannot be imported.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources-manually.html
  - id: auto-import
    text: With the import existing resources option on a change set, CloudFormation imports existing resources whose static custom names match the template; they need DeletionPolicy Retain or RetainExceptOnCreate and must not belong to another stack.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources-automatically.html
  - id: iac-generator
    text: IaC generator scans the resources of an account in one Region, builds a template from selected resources and their related ones, and that template can import them or migrate them to a CDK app.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/generate-IaC.html
  - id: refactor
    text: Stack refactoring moves resources between stacks, splits or merges stacks and can rename logical IDs while preserving the existing resources and data.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-refactoring.html
  - id: refactor-limits
    text: A stack refactor cannot create or delete resources or change their configuration, does not support stacks with stack policies, and supports only fully mutable resource types.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-refactoring.html
  - id: move-by-import
    text: To move a resource by import, set DeletionPolicy Retain, remove it from the source stack and import it into the target stack.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/refactor-stacks.html
  - id: import-support
    text: Not all resource types support import; a removed resource of an unsupported type cannot be imported into another stack or back into the source stack.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/refactor-stacks.html
  - id: write-only-properties
    text: "IaC generator cannot read write-only properties, such as a database password or the code location of a Lambda function. In most cases it turns them into template parameters, and you supply the values before the import."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/generate-IaC-write-only-properties.html
cards:
  - id: cloudformation-241
    q: A VPC that was created by hand must be managed by a CloudFormation stack without being recreated. What operation fits, and what must the template declare for it?
    a: "Resource import, with a `DeletionPolicy` on the imported resource.\n`Retain` keeps the VPC safe if it is later removed from the stack."
    facts: [import-purpose, import-policy]
  - id: cloudformation-242
    q: A CloudFormation import template sets a property that differs from the live resource. Will the import fix the resource or reject the template for the mismatch?
    a: "Neither. Import changes no properties, and CloudFormation does not compare them.\nRun drift detection afterwards to find the difference."
    trap: true
    facts: [import-no-changes, import-no-match-check]
  - id: cloudformation-243
    q: An account has many related resources created by hand and no templates for them. Which CloudFormation feature produces a starting template?
    a: "**IaC generator**.\nIt scans the Region, adds related resources to a template and lets you import them or move to CDK."
    facts: [iac-generator]
  - id: cloudformation-244
    q: A CloudFormation template declares a bucket with a fixed name that already exists outside any stack. How can a change set adopt it instead of failing to create it?
    a: "Turn on import of existing resources for the change set.\nThe name must be static, and the resource needs `Retain` or `RetainExceptOnCreate`."
    facts: [auto-import]
  - id: cloudformation-245
    q: A large CloudFormation stack must be split in two and some logical IDs renamed, without replacing anything. What fits?
    a: "**Stack refactoring**.\nIt moves and renames resources while keeping them and their data."
    facts: [refactor]
  - id: cloudformation-246
    q: A team wants one CloudFormation stack refactor that moves a resource and also changes one of its properties. Does that work?
    a: "No. Refactoring only reorganizes resources.\nUpdate the stack first, then refactor."
    trap: true
    facts: [refactor-limits]
  - id: cloudformation-247
    q: A resource must move between CloudFormation stacks by removing and importing it. What must happen before it is removed from the source stack?
    a: "Set `DeletionPolicy: Retain` and confirm the type supports import.\nOtherwise it is deleted, or cannot be brought into any stack again."
    trap: true
    facts: [move-by-import, import-support]
  - id: cloudformation-248
    q: A CloudFormation stack that already has its own nested stacks must become a child of another stack by import. Is that possible?
    a: "No. Import supports only one level of nesting.\nA stack that has children cannot be imported."
    trap: true
    facts: [nesting]
  - id: cloudformation-283
    q: "IaC generator builds a CloudFormation template for an existing Lambda function, and the template asks for a parameter for the code location. Why, and what do you do?"
    a: "The code properties are write-only, so CloudFormation cannot read them from the function.\nCheck the warnings in the console, supply the real values and then import the resource."
    facts: [write-only-properties, iac-generator]
---
These features bring resources under CloudFormation, or reorganize what it already manages, without deleting and recreating them. The mental model: change who owns a resource, not the resource.

### How it works

1. Find what to adopt, by hand or with an IaC generator scan.
2. Write the template so that it matches the live configuration.
3. Create a change set that imports, and review it.
4. Execute it, then run drift detection.
5. Later, move resources between stacks with a refactor or with Retain and import.

| Need | Use |
|---|---|
| Adopt resources you can describe | Resource import |
| Adopt resources you have no template for | IaC generator |
| Adopt by matching custom names during a deployment | Import existing resources on a change set |
| Reorganize stacks or rename logical IDs | Stack refactoring |
| Move a type that refactoring does not support | Retain, remove, import |

### Exam cues

- If the question says manage an existing database or VPC without replacement, think import with a reviewed change set and `Retain`, because an import cannot create, delete or change resources.
- If the question says generate a template from what is already running, think IaC generator, because it scans the account and builds the template.
- If the question says split a stack with no interruption, think stack refactoring, because it keeps the physical resources.

### Remember

- Each imported resource needs a `DeletionPolicy`.
- Import and refactoring change no resource configuration.
- Check type support before removing anything from a stack.
- IaC generator cannot fill in write-only properties. Read its warnings before the import.

> **Trap:** A successful import does not mean the template matches reality. CloudFormation did not compare the values.

> **Trap:** A stack with a stack policy cannot be refactored, whatever the policy allows.
