---
title: JSONPath State Data Flow
level: associate
order: 60
facts:
  - id: resultpath-success
    text: "In a JSONPath workflow, ResultPath can insert a successful state result into the original input."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-resultpath.html
  - id: inputpath-filter
    text: "In a JSONPath workflow, InputPath selects part of the input before Parameters is applied."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-inputpath-params.html#input-output-inputpath
  - id: parameters-input
    text: "In a JSONPath workflow, Parameters constructs the input passed to the state."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-inputpath-params.html#input-output-parameters
  - id: outputpath-filter
    text: "In a JSONPath workflow, OutputPath filters the output after ResultPath combines the input and result."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/workflow-studio-process.html
  - id: itemspath-array
    text: "In a JSONPath Map state, ItemsPath selects the input array to iterate."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/input-output-itemspath.html
  - id: jsonata-transform
    text: "JSONata is a query and expression language that selects and transforms JSON data in a Step Functions workflow. JSONata states use Arguments and Output instead of the five JSONPath fields."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/transforming-data.html
  - id: task-work
    text: "A Task state represents one unit of work done by another service, such as a Lambda function or a supported AWS service."
    source: https://docs.aws.amazon.com/step-functions/latest/dg/state-task.html
cards:
  - id: step-functions-033
    q: "How can a Step Functions JSONPath state keep its input and add a successful result?"
    a: "Set ResultPath to a field in the input."
    facts: [resultpath-success]
  - id: step-functions-034
    q: "What do InputPath, Parameters and OutputPath do in a Step Functions JSONPath workflow?"
    a: "InputPath filters input, Parameters builds state input, and OutputPath filters output."
    facts: [inputpath-filter, parameters-input, outputpath-filter]
  - id: step-functions-035
    q: "Which Step Functions JSONPath Map field selects the array to process?"
    a: "ItemsPath selects the array."
    facts: [itemspath-array]
  - id: step-functions-105
    q: "A Step Functions workflow must decide whether a text message is a complaint. Can a JSONata expression do it?"
    a: "No. JSONata selects and transforms JSON data.\nJudging what a text means is work for a **Task** state that calls a model or a classifier."
    trap: true
    facts: [jsonata-transform, task-work]
---
In a Step Functions JSONPath workflow, path fields shape the data a state receives and returns. Think of them as filters around the state, with `Parameters` building its input and `ResultPath` combining its result with the original input.

### How it works

1. `InputPath` selects part of the input before `Parameters` is applied.
2. `Parameters` constructs the input passed to the state.
3. After a successful state result, `ResultPath` can insert it into the original input.
4. `OutputPath` filters the output after `ResultPath` combines the input and result.
5. In a JSONPath `Map` state, `ItemsPath` selects the input array to iterate.

### Exam cues

- If the question says select part of the input before building the state's input, think `InputPath`, because it runs before `Parameters`.
- If the question says construct the input passed to a state, think `Parameters`, because that is its role.
- If the question says keep the original input and add a successful result, think `ResultPath`, because it can insert that result into the input.
- If the question says filter output after combining the input and result, think `OutputPath`, because it acts after `ResultPath`.
- If the question says choose the array for a JSONPath `Map` state to iterate, think `ItemsPath`, because it selects the input array.

### Remember

- `InputPath` selects input before `Parameters`.
- `OutputPath` filters output after `ResultPath`.
- `ItemsPath` selects the array a JSONPath `Map` state iterates.
- JSONata states use `Arguments` and `Output` in place of the JSONPath fields.

> **Trap:** `InputPath` and `OutputPath` are not interchangeable. `InputPath` selects input before `Parameters`; `OutputPath` filters output after `ResultPath` combines input and result.
