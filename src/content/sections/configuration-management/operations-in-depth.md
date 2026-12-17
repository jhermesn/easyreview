---
title: Infrastructure operations and controls
level: professional
order: 40
facts:
  - id: stack
    text: CloudFormation provisions resources described in a template and manages them together as a stack.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html
  - id: state
    text: State Manager associations maintain desired configurations on targeted managed nodes.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/state-manager-about.html
  - id: construct
    text: A CDK construct is a reusable component that defines cloud infrastructure.
    source: https://docs.aws.amazon.com/cdk/v2/guide/home.html
  - id: modules
    text: CloudFormation modules package reusable resource configurations and support versioning.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/modules.html
  - id: catalog
    text: Service Catalog administrators organize products into portfolios and grant end users access to approved product versions.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/what-is_concepts.html
  - id: constraints
    text: Service Catalog constraints control product deployment choices and launch permissions.
    source: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/what-is_concepts.html
  - id: exports
    text: Export and Fn::ImportValue share stack outputs only within the same account and Region.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html
  - id: weak-output
    text: Fn::GetStackOutput supports cross-account and cross-Region output references resolved at create or update time without automatically updating consumers later.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-getstackoutput.html
  - id: hooks
    text: CloudFormation Hooks inspect configurations before provisioning and can fail the operation or warn and allow it.
    source: https://docs.aws.amazon.com/cloudformation-cli/latest/hooks-userguide/what-is-cloudformation-hooks.html
  - id: macro
    text: A CloudFormation macro transforms template content before resources are provisioned.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-macros.html
  - id: custom
    text: Custom resources run custom provisioning logic during stack create, applicable update, and delete operations.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html
cards:
  - id: configuration-management-004
    q: A team must provision EC2 infrastructure and keep its operating-system settings consistent afterward. Which AWS tools fit?
    a: CloudFormation for provisioning, followed by State Manager associations for desired configuration.
    facts:
      - stack
      - state
  - id: configuration-management-005
    q: Developers need reusable infrastructure components, while operators need approved self-service products. Which AWS tools fit?
    a: CDK constructs or CloudFormation modules for authoring reuse; Service Catalog products and portfolios for governed self-service.
    facts:
      - construct
      - modules
      - catalog
      - constraints
  - id: configuration-management-007
    q: A CloudFormation consumer needs an output from a stack in another Region. Can Fn::ImportValue supply it?
    a: No. Use Fn::GetStackOutput for cross-Region references, and explicitly update consumers when the producer changes.
    trap: true
    facts:
      - exports
      - weak-output
  - id: configuration-management-008
    q: A team wants CloudFormation to reject resource configurations before provisioning. Which extension fits?
    a: A CloudFormation Hook configured to fail the operation. A macro transforms templates, and a custom resource implements provisioning logic.
    facts:
      - hooks
      - macro
      - custom
---
CloudFormation manages resources defined in a template as a stack. For deeper operational needs, AWS provides separate tools for maintaining node configuration, reusing infrastructure definitions, governing self-service products, and controlling stack operations.

### How it works

1. Define resources in a CloudFormation template and manage them together as a stack.
2. Use Systems Manager State Manager associations to maintain desired configurations on targeted managed nodes.
3. Reuse infrastructure definitions with CDK constructs or CloudFormation modules. Service Catalog portfolios organize products and give end users access to approved product versions; constraints control deployment choices and launch permissions.
4. Share stack outputs with `Fn::ImportValue` only within the same account and Region. For cross-account or cross-Region references, use `Fn::GetStackOutput`, which resolves the reference during stack creation or update.
5. Apply the right CloudFormation extension: Hooks inspect configurations before provisioning, macros transform template content, and custom resources run provisioning logic during stack create, applicable update, and delete operations.

### Exam cues

- If the question asks to provision EC2 infrastructure and keep operating-system settings consistent, think CloudFormation followed by State Manager associations, because they handle stack provisioning and desired node configuration.
- If developers need reusable infrastructure while operators need approved self-service products, think CDK constructs or CloudFormation modules for reuse and Service Catalog products and portfolios for governance.
- If a consumer needs an output from a stack in another Region, think `Fn::GetStackOutput`, because `Fn::ImportValue` is limited to the same account and Region.
- If the requirement is to reject a configuration before provisioning, think of a CloudFormation Hook configured to fail. A macro transforms the template, while a custom resource runs provisioning logic.

### Remember

- `Fn::ImportValue` stays within one account and Region.
- `Fn::GetStackOutput` resolves at create or update time; consumers do not update automatically when the producer changes.
- A Hook inspects before provisioning, a macro transforms template content, and a custom resource runs provisioning logic during stack operations.

> **Trap:** `Fn::GetStackOutput` can reference an output across accounts or Regions, but it does not automatically update the consumer later. `Fn::ImportValue` cannot cross either boundary.
