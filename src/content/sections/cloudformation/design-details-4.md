---
title: Conditions, Parameter Types, and Mappings
level: associate
order: 310
facts:
  - id: condition-functions
    text: "CloudFormation conditions use Fn::Equals for comparisons, Fn::And and Fn::Or to combine conditions, and Fn::Not to invert a result; Fn::If selects between values."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-conditions.html
  - id: condition
    text: A Condition attached to a resource controls whether CloudFormation creates that resource.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/conditions-section-structure.html#associate-conditions-with-resources
  - id: parameter-list-types
    text: "CloudFormation input types include String, Number, List<Number>, and CommaDelimitedList; AWS-specific types accept identifiers for existing resources."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/parameters-section-structure.html#parameters-section-structure-properties
  - id: mapping
    text: "Mappings stores literal values in two key levels; Fn::FindInMap retrieves a value using both keys."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/mappings-section-structure.html#mappings-section-structure
  - id: findinmap-keys
    text: "Fn::FindInMap takes MapName, TopLevelKey, and SecondLevelKey to locate a value in a mapping; an optional DefaultValue supplies a fallback for a missing key."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-findinmap.html#w2aac24c25b7
  - id: split
    text: "Fn::Split divides a source string at a specified delimiter and returns the resulting strings as a list."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-split.html#w2aac24c67b9
cards:
  - id: cloudformation-230
    q: "How can a CloudFormation resource require two independently defined conditions to be true before creation?"
    a: "Use Fn::And to combine the conditions and attach the result with Condition to the component resource."
    facts: [condition-functions, condition]
  - id: cloudformation-231
    q: "Which CloudFormation functions compare values, combine or invert conditions, and choose a conditional property value?"
    a: "Use Fn::Equals to compare, Fn::And or Fn::Or to combine, Fn::Not to invert, and Fn::If to choose a value."
    facts: [condition-functions]
  - id: cloudformation-217
    q: "Which CloudFormation parameter types accept scalar text, a scalar number, a numeric list, and a text list?"
    a: "Use String, Number, List<Number>, and CommaDelimitedList, respectively."
    facts: [parameter-list-types]
  - id: cloudformation-218
    q: "What arguments does CloudFormation Fn::FindInMap use to traverse a two-level mapping?"
    a: "MapName identifies the mapping; TopLevelKey chooses the outer entry and SecondLevelKey chooses its value."
    facts: [mapping, findinmap-keys]
  - id: cloudformation-226
    q: "A CloudFormation application template receives a delimiter-separated configuration string but needs a list. Which intrinsic function converts it?"
    a: "Fn::Split. Supply the delimiter and source string to obtain a list of strings."
    facts: [split]
---
Conditions, parameter types, mappings, and string functions let one CloudFormation template adapt to its inputs. Each tool has a narrow job, and exam options often swap them.

### How it works

1. A `Condition` on a resource decides whether CloudFormation creates it. Conditions are built with `Fn::Equals` for comparisons, combined with `Fn::And` or `Fn::Or`, and inverted with `Fn::Not`.
2. `Fn::If` picks between two values based on a condition, so a property can change without adding or removing the resource.
3. Parameter types include `String`, `Number`, `List<Number>`, and `CommaDelimitedList`. AWS-specific parameter types accept identifiers of resources that already exist.
4. `Mappings` hold literal values under two key levels. `Fn::FindInMap` takes the map name, the top-level key, and the second-level key, and can take a `DefaultValue` for a missing key.
5. `Fn::Split` cuts a string at a delimiter and returns a list.

### Exam cues

- If the question needs two separate conditions to hold before a resource exists, think a new condition that wraps both in `Fn::And`.
- If the question needs a property value that depends on a condition, think `Fn::If`.
- If the question asks for a parameter that takes several numbers or several strings, think `List<Number>` or `CommaDelimitedList`.
- If the question looks up a value by region or environment from fixed data, think `Mappings` with `Fn::FindInMap`.
- If the question receives one delimited string but a property needs a list, think `Fn::Split`.

### Remember

- Condition functions: `Fn::Equals`, `Fn::And`, `Fn::Or`, `Fn::Not`; value choice: `Fn::If`.
- `Fn::FindInMap` always walks two key levels.
- `Fn::Split` turns one delimited string into a list.

> **Trap:** A mapping only holds literal values. It cannot reference parameters or other resources.
