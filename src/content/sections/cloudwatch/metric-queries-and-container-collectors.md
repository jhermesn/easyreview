---
title: Metrics Insights and container metric collectors
level: professional
order: 88
facts:
  - id: metrics-insights
    text: CloudWatch Metrics Insights is a SQL query engine for metrics, with up to two weeks of history; an alarm can watch a query that returns a single time series and follows a changing fleet.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/query_with_cloudwatch-metrics-insights.html
  - id: metrics-insights-custom
    text: The FROM clause of a Metrics Insights query names a metric namespace, either an AWS one such as AWS/EC2 or a custom namespace.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-metrics-insights-querylanguage.html
  - id: gauge-maximum
    text: Over a period, the Sum statistic adds all data points and Maximum returns the highest one.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
  - id: dimension-variation
    text: Each new name/value pair in the dimensions of a CloudWatch metric creates a new variation of the metric.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html
  - id: pod-memory
    text: Container Insights on Amazon EKS publishes pod_memory_utilization, and the ClusterName, Namespace and Service dimensions narrow it to one workload.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Container-Insights-metrics-EKS.html
  - id: node-memory
    text: In Container Insights on Amazon EKS, node_memory_utilization is the percentage of memory in use on the node or nodes.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Container-Insights-metrics-EKS.html
  - id: prometheus-ecs
    text: The CloudWatch agent with Prometheus support collects Prometheus metrics from Amazon ECS clusters into the ECS/ContainerInsights/Prometheus namespace.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContainerInsights-Prometheus-metrics.html
  - id: prometheus-ecs-ports
    text: For Prometheus scraping on Amazon ECS, the security groups of the tasks need inbound rules that let the CloudWatch agent reach their Prometheus ports.
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/ContainerInsights-Prometheus-Setup-ECS.html
  - id: adot-fargate
    text: On EKS with Fargate, a pod cannot reach the kubelet of its node, so the setup that AWS describes runs the AWS Distro for OpenTelemetry (ADOT) Collector as a StatefulSet that reads the metrics through the Kubernetes API server.
    source: https://aws.amazon.com/blogs/containers/introducing-amazon-cloudwatch-container-insights-for-amazon-eks-fargate-using-aws-distro-for-opentelemetry/
  - id: adot-daemonset
    text: On EKS worker nodes, the ADOT Collector can collect Container Insights metrics when it runs as a DaemonSet.
    source: https://aws.amazon.com/blogs/containers/cost-savings-by-customizing-metrics-sent-by-container-insights-in-amazon-eks/
cards:
  - id: cloudwatch-269
    q: A team wants to rank CloudWatch metrics from a custom namespace with SQL. Must it export the metrics or add an Athena connector first?
    a: No. CloudWatch Metrics Insights queries metrics with SQL, including custom namespaces.
    facts: [metrics-insights, metrics-insights-custom]
  - id: cloudwatch-270
    q: A CloudWatch metric reports the depth of a queue several times a minute, and an alarm must fire on the peak. Why is the Sum statistic wrong?
    a: Sum adds repeated samples of the same waiting items. Use Maximum, the highest sample of the period.
    trap: true
    facts: [gauge-maximum]
  - id: cloudwatch-271
    q: Containers publish a CloudWatch metric with the task ID as a dimension, and the alarm loses its data at each deployment. What should change?
    a: "Publish under stable dimensions, such as cluster and service.\nEach task ID creates its own series, which gets no more data when the task stops."
    facts: [dimension-variation]
  - id: cloudwatch-272
    q: An alarm must follow the memory use of one service on a shared Amazon EKS cluster with Container Insights. Which metric fits, `node_memory_utilization` or `pod_memory_utilization`?
    a: "`pod_memory_utilization` with the ClusterName, Namespace and Service dimensions.\nThe node metric covers everything on the node."
    facts: [pod-memory, node-memory]
  - id: cloudwatch-273
    q: Amazon ECS tasks expose Prometheus endpoints, and the team wants the values as CloudWatch metrics. What should it deploy?
    a: The CloudWatch agent with Prometheus support, with the Prometheus ports of the tasks open to the agent.
    facts: [prometheus-ecs, prometheus-ecs-ports]
  - id: cloudwatch-274
    q: How does the ADOT Collector for Container Insights differ between EKS worker nodes and EKS pods on Fargate?
    a: "Worker nodes: a DaemonSet.\nFargate: a StatefulSet that reads kubelet metrics through the Kubernetes API server."
    facts: [adot-daemonset, adot-fargate]
---
Container workloads produce many short-lived series, so the design of a metric matters as much as its collection. Metrics Insights queries metrics with SQL, and the collector you deploy depends on where the containers run.

### How it works

1. Choose dimensions that outlive a container, such as cluster and service. A task ID as a dimension starts a new series for each task.
2. Choose the statistic for the kind of value. Sum fits counts of events. For a level that is sampled again and again, Maximum shows the peak.
3. Collect with what the platform allows: a DaemonSet on EKS worker nodes, a StatefulSet for EKS on Fargate, or the CloudWatch agent with Prometheus support for ECS tasks that expose Prometheus endpoints.
4. Read the metric at the level of the question: pod metrics with the Service dimension for one workload, node metrics for host capacity.
5. Query across many series with Metrics Insights, and alarm on the query when the fleet changes.

### Exam cues

- If the question says SQL over CloudWatch metrics, think Metrics Insights, because it needs no export. For logs, think Logs Insights.
- If the question says peak queue depth, think Maximum, because Sum counts the same items at every sample.
- If the question says Container Insights for EKS on Fargate with ADOT, think StatefulSet, because the collector reaches kubelets through the API server.
- If the question says memory of one Kubernetes service, think `pod_memory_utilization`, because node metrics mix all workloads.

### Remember

- Metrics Insights: up to two weeks of data.
- Prometheus metrics from ECS go to `ECS/ContainerInsights/Prometheus`.
> **Trap:** Sum looks right for a queue, but it counts every sample. A queue that holds 10 messages at five samples has a Sum of 50 and a Maximum of 10.
