---
title: EMR Serverless and EMR on EKS
level: associate
order: 30
facts:
  - id: application
    text: "An EMR Serverless application runs a chosen engine (Spark or Hive) and release without you configuring clusters; each job run names its own runtime role, and workers are added or removed to match each job stage."
    source: https://docs.aws.amazon.com/emr/latest/EMR-Serverless-UserGuide/emr-serverless.html
  - id: maximum
    text: "An EMR Serverless application can acquire workers beyond its initial capacity, up to the application's configured resource maximum."
    source: https://docs.aws.amazon.com/emr/latest/EMR-Serverless-UserGuide/pre-init-capacity.html
  - id: warm-workers
    text: "Pre-initialized capacity keeps workers ready for fast startup and is billed even while idle; automatic stop releases it after an idle interval (15 minutes by default), and a new job can restart the application."
    source: https://docs.aws.amazon.com/emr/latest/EMR-Serverless-UserGuide/pre-init-capacity.html
  - id: virtual-cluster
    text: "An EMR on EKS virtual cluster registers one Kubernetes namespace on an EKS cluster; several virtual clusters can share that physical cluster."
    source: https://docs.aws.amazon.com/emr/latest/EMR-on-EKS-DevelopmentGuide/emr-eks-concepts.html
  - id: eks-role
    text: "The job execution role's trust policy lets only EMR-managed Kubernetes service accounts in the job's namespace assume it, so jobs in other namespaces cannot use it."
    source: https://docs.aws.amazon.com/emr/latest/EMR-on-EKS-DevelopmentGuide/iam-execution-role.html
  - id: templates
    text: "EMR on EKS pod templates configure driver and executor pods (not submitter pods), including volumes, sidecars and node selectors, so the driver can run on On-Demand nodes and executors on Spot."
    source: https://docs.aws.amazon.com/emr/latest/EMR-on-EKS-DevelopmentGuide/pod-templates.html
  - id: template-access
    text: "EMR on EKS loads pod templates from S3 using the job execution role, which needs permission to read those objects."
    source: https://docs.aws.amazon.com/emr/latest/EMR-on-EKS-DevelopmentGuide/pod-templates.html
  - id: worker-fit
    text: "EMR Serverless recommends matching job container sizes to pre-initialized worker sizes; Spark worker memory must accommodate the job's memory plus overhead."
    source: https://docs.aws.amazon.com/emr/latest/EMR-Serverless-UserGuide/pre-init-capacity.html
  - id: serverless-price
    text: "EMR Serverless charges for the vCPU, memory and storage its workers use, per second with a one-minute minimum."
    source: https://aws.amazon.com/emr/pricing/
  - id: private-data
    text: "An EMR Serverless application needs VPC access configured (subnets and security groups) to reach data stores such as RDS or Redshift inside a VPC."
    source: https://docs.aws.amazon.com/emr/latest/EMR-Serverless-UserGuide/vpc-access.html
  - id: ec2-control
    text: "EMR on EC2 gives full control over cluster configuration and installed software."
    source: https://docs.aws.amazon.com/athena/latest/ug/when-should-i-use-ate.html
cards:
  - id: emr-028
    q: "Two Amazon EMR Serverless jobs in the same application need different S3 access. How should permissions be assigned?"
    a: "Specify a different runtime role for each job run. Resource access follows that job's role."
    facts: [application]
  - id: emr-029
    q: "An Amazon EMR Serverless application needs consistently short startup latency. What capacity setting helps, and what cost remains while idle?"
    a: "Pre-initialized capacity. Its ready workers remain billable while idle, so keep automatic stopping enabled when appropriate."
    facts: [warm-workers]
  - id: emr-030
    q: "An Amazon EMR Serverless job needs more workers than its warm pool contains. Is that pool a hard ceiling?"
    a: "No. The application can acquire additional workers up to its configured resource maximum."
    trap: true
    facts: [maximum]
  - id: emr-031
    q: "An Amazon EMR Serverless Spark job cannot fit its memory request into a pre-initialized worker. What must the worker sizing include?"
    a: "Job memory plus Spark memory overhead. Match the container and worker sizes so the warm capacity can serve the job."
    facts: [worker-fit]
  - id: emr-032
    q: "Two teams share one Amazon EKS cluster but register separate namespaces with Amazon EMR. How many EMR virtual clusters does that require?"
    a: "Two. Each EMR virtual cluster maps to one Kubernetes namespace."
    facts: [virtual-cluster]
  - id: emr-033
    q: "An Amazon EMR on EKS Spark job needs a stable driver and interruptible executors. Which customization controls that placement?"
    a: "Driver and executor pod templates. They can place the driver on On-Demand nodes and executors on Spot nodes."
    facts: [templates]
  - id: emr-034
    q: "An Amazon EMR on EKS job cannot read its pod template from S3. Which identity needs object access?"
    a: "The job execution role. Spark uses it to load the template."
    facts: [template-access]
  - id: emr-035
    q: "Can an Amazon EMR on EKS driver pod template also customize the job submitter pod?"
    a: "No. Pod templates apply to driver and executor pods, not job submitter pods."
    trap: true
    facts: [templates]
  - id: emr-080
    q: "An Amazon EMR Serverless Spark job must read from a private Amazon RDS database. What must be configured on the application?"
    a: "VPC access, with subnets and security groups that can reach the database."
    facts: [private-data]
  - id: emr-081
    q: "Several teams share one EKS platform and each team's Amazon EMR jobs must use only its own AWS permissions. How is this arranged with EMR on EKS?"
    a: "A virtual cluster per team namespace and a job execution role per team, trusted only by that namespace's EMR service accounts."
    facts: [virtual-cluster, eks-role]
---
EMR Serverless manages workers for an analytics application. EMR on EKS places analytics jobs in a Kubernetes namespace on an existing EKS platform. A worker runs job tasks; a pod is the Kubernetes container execution unit.

### How it works

1. For Serverless, create an application with the required engine and release. Submit each job with its runtime role.
2. Configure VPC access when jobs must reach data stores in a VPC. Set a resource maximum and decide whether startup latency warrants pre-initialized workers. Automatic stopping releases idle warm capacity.
3. Size warm workers for job containers, including Spark memory overhead.
4. For EMR on EKS, register a namespace as a virtual cluster and submit jobs with execution roles trusted by that namespace's service accounts.
5. Use separate driver and executor templates for placement, storage mounts and sidecars, additional containers that run alongside the main container. Grant the execution role access to the template files in S3.

| Requirement | Setting |
| --- | --- |
| Serverless access to VPC data stores | VPC access on the application |
| Serverless resource boundary | Application maximum capacity |
| Serverless short startup | Pre-initialized capacity |
| EKS workload placement | Driver and executor pod templates |

### Exam cues

- If the question says two Serverless jobs need different data permissions, think per-job runtime roles, because the application does not force a shared role.
- If the question says warm workers are exhausted, think application maximum capacity, because initial capacity is not the ceiling.
- If the question says stable Spark driver with Spot executors on EKS, think separate pod templates, because placement can differ between the pods.

### Remember

- A virtual cluster maps to one namespace; several can share one EKS cluster.
- Serverless bills vCPU, memory and storage used by workers.
- Choose Serverless to avoid managing clusters, EMR on EKS to share a Kubernetes platform, and EMR on EC2 for full control of cluster configuration.
- Serverless idle stopping defaults to 15 minutes.
- Ready workers cost money even when idle.

> **Trap:** A warm worker with exactly the executor heap size can still be too small. Spark memory overhead also needs room.
