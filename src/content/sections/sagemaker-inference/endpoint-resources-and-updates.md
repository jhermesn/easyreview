---
title: Model, configuration and endpoint
level: associate
order: 10
facts:
  - id: three-steps
    text: Model-based hosting with Boto3 calls create_model, create_endpoint_config and create_endpoint in turn; the model holds the container image, artifacts and IAM role, and the production variant names the model, instance type and initial count.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html
  - id: sdk-deploy
    text: With the SageMaker Python SDK v3 you create a ModelBuilder and call deploy(), which puts the model on an endpoint.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-deploy-models.html
  - id: update
    text: To change an endpoint you create a new endpoint configuration and call UpdateEndpoint; SageMaker AI starts new instances, shifts traffic to them and then deletes the old ones, with no loss of availability.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpoint.html
  - id: weights
    text: UpdateEndpointWeightsAndCapacities changes variant weights, or the capacity of a variant, on an existing endpoint without a new endpoint configuration.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_UpdateEndpointWeightsAndCapacities.html
  - id: runtime
    text: Applications call an endpoint with the sagemaker-runtime client, using invoke_endpoint for a whole response or invoke_endpoint_with_response_stream to receive it in parts.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-test-endpoints.html
  - id: content-type
    text: The ContentType request header states the MIME type of the input body and Accept states the MIME type wanted from the model container.
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html
  - id: cfn
    text: In CloudFormation the AWS::SageMaker::Endpoint resource refers to an AWS::SageMaker::EndpointConfig by name; changing that name updates the endpoint without interruption.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-sagemaker-endpoint.html
  - id: cfn-replace
    text: Changing the production variants of an AWS::SageMaker::EndpointConfig replaces the resource.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-sagemaker-endpointconfig.html
  - id: cfn-name
    text: CloudFormation cannot perform an update that replaces a resource that has a custom name unless you give it a new name.
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html
  - id: delete
    text: Deleting an endpoint stops its charges and frees its resources, but keeps the endpoint configuration and the SageMaker AI model.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints-delete-resources.html
  - id: cfn-model
    text: "AWS::SageMaker::Model defines the model to host, with its container image, artifacts and execution role; changing any of these replaces the resource."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-sagemaker-model.html
  - id: cfn-config-model
    text: "The production variants of an AWS::SageMaker::EndpointConfig name the model that each one hosts."
    source: https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-sagemaker-endpointconfig.html
  - id: quota
    text: "CreateEndpoint returns ResourceLimitExceeded when the request goes over a SageMaker AI resource limit."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpoint.html
  - id: quota-endpoint
    text: "SageMaker AI quotas are set for each instance type and use, so endpoint usage and training job usage of the same type have separate quotas."
    source: https://docs.aws.amazon.com/general/latest/gr/sagemaker.html
cards:
  - id: sagemaker-inference-001
    q: In which order does a script create a model-based SageMaker AI endpoint with Boto3?
    a: "`create_model`, `create_endpoint_config`, `create_endpoint`.\nThe configuration names the model, and the endpoint names the configuration."
    facts: [three-steps]
  - id: sagemaker-inference-002
    q: A live SageMaker AI endpoint must move to a larger instance type without going offline. What do you do?
    a: "**Create a new endpoint configuration and call `UpdateEndpoint`.**\nNew instances start, traffic moves, then the old ones are deleted."
    facts: [update, three-steps]
  - id: sagemaker-inference-003
    q: Only the traffic split between two variants of a SageMaker AI endpoint must change. Do you need a new endpoint configuration?
    a: "**No.** Call `UpdateEndpointWeightsAndCapacities`, which changes weights on the existing endpoint."
    trap: true
    facts: [weights]
  - id: sagemaker-inference-004
    q: A team deletes a SageMaker AI endpoint to stop costs. What remains in the account?
    a: "The **endpoint configuration and the model**. Delete them separately if they are no longer needed."
    facts: [delete]
  - id: sagemaker-inference-006
    q: A CloudFormation template gives a SageMaker AI endpoint configuration a fixed name. An update that changes its instance type fails. Why?
    a: "The change **replaces** the configuration, and a custom-named resource cannot be replaced.\nRemove the name or set a new one."
    facts: [cfn-replace, cfn-name, cfn]
  - id: sagemaker-inference-007
    q: An application sends CSV to a SageMaker AI endpoint and wants JSON back. Which request headers state this?
    a: "`ContentType` for the CSV input and `Accept` for the JSON response.\nThe model container must support both."
    facts: [content-type]
  - id: sagemaker-inference-008
    q: A chat interface must show a SageMaker AI model's answer while it is still being generated. Which runtime call fits?
    a: "`invoke_endpoint_with_response_stream`, which returns the response in parts.\nThe model container must support streaming."
    facts: [runtime]
  - id: sagemaker-inference-065
    q: "Which three AWS CloudFormation resources deploy a trained model to a SageMaker AI endpoint?"
    a: "`AWS::SageMaker::Model`, `AWS::SageMaker::EndpointConfig` and `AWS::SageMaker::Endpoint`.\nThe configuration names the model, and the endpoint names the configuration."
    facts: [cfn-model, cfn-config-model, cfn]
  - id: sagemaker-inference-066
    q: "The first deployment of a large model to a SageMaker AI endpoint fails with ResourceLimitExceeded, although a training job used the same instance type. What should be done?"
    a: "Request an increase of the **endpoint usage quota** for that instance type in Service Quotas.\nThe quota for endpoint usage is its own; the one for training does not count."
    trap: true
    facts: [quota, quota-endpoint]
---
A SageMaker AI endpoint is built from three objects. The **model** says what to run, the **endpoint configuration** says on what to run it, and the **endpoint** is the running HTTPS service.

### How it works

1. Create a model: container image, model artifacts and IAM role.
2. Create an endpoint configuration: one or more production variants with model, instance type and count.
3. Create the endpoint from that configuration.
4. Call it through the `sagemaker-runtime` client.
5. To change it, create a new configuration and update the endpoint.

| Need | Action |
|---|---|
| New model version or instance type | New configuration, then `UpdateEndpoint` |
| New variant weights or instance count | `UpdateEndpointWeightsAndCapacities` |
| Stop paying | Delete the endpoint |

### Exam cues

- If the question says change a model with no downtime, think `UpdateEndpoint` with a new configuration, because old instances are removed only after traffic moves.
- If the question says shift traffic between variants, think `UpdateEndpointWeightsAndCapacities`, because no new configuration is needed.
- If the question says show text as it is generated, think response streaming.
- If the question says ResourceLimitExceeded on a new endpoint, think the endpoint usage quota of the instance type, because the request goes over a limit and the model is not at fault.

### Remember

- Order: model, endpoint configuration, endpoint.
- Deleting the endpoint keeps the configuration and the model.
- CloudFormation: Model, EndpointConfig, Endpoint.

> **Trap:** A custom name on a CloudFormation endpoint configuration blocks updates that must replace it.
