---
title: Task definitions, tasks, and services
level: associate
order: 10
facts:
  - id: docker-volume-capacity
    text: ECS Docker volumes support EC2 tasks and are not supported on Fargate.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html
  - id: alb-dynamic-ports
    text: An ECS service using an Application Load Balancer can use dynamic host ports to run multiple tasks on one EC2 container instance.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/alb.html
  - id: classic-static-ports
    text: A Classic Load Balancer cannot use dynamic port mapping for ECS tasks, limiting this setup to one service task per EC2 host.
    source: https://aws.amazon.com/blogs/compute/maintaining-transport-layer-security-all-the-way-to-your-container-using-the-network-load-balancer-with-amazon-ecs/
  - id: ecs-model-definition
    text: A task definition is a JSON description of the containers and settings used to run an
      application.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definitions.html
  - id: ecs-model-task-role-arn
    text: The taskRoleArn field in a task definition specifies the IAM role used by the task's containers to call AWS APIs.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#task_role_arn
  - id: ecs-model-task
    text: A task is an instance of a task definition inside a cluster; the same definition can launch multiple tasks using the same container images.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definitions.html
  - id: ecs-model-service
    text: A service maintains its desired task count and replaces failed or stopped tasks.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html
  - id: ecs-model-standalone
    text: Standalone tasks suit batch jobs and work that runs once rather than continuously.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/scheduling_tasks.html
  - id: ecs-model-events
    text: EventBridge rules can target ECS tasks, and EventBridge Scheduler can start tasks on a
      schedule.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/scheduling_tasks.html
  - id: ecs-model-stop
    text: StopTask stops the specified running task.
    source: https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_StopTask.html
  - id: ecs-model-replica
    text: REPLICA maintains a desired task count across a cluster.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html#service_scheduler_replica
  - id: ecs-model-daemon
    text: DAEMON places one task on every eligible active container instance and is unsupported on
      Fargate.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html#service_scheduler_daemon
  - id: ecs-model-dockerfile
    text: A Dockerfile describes an image build; docker build builds an image, docker run starts it, and
      docker tag names it for a registry.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/create-container-image.html
  - id: ecs-model-registry
    text: An image can be tested locally, tagged with an ECR repository URI, and pushed to ECR for a
      task definition to reference.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/create-container-image.html
  - id: ecs-model-layers
    text: Image layers are read-only; each container adds its own writable layer.
    source: https://docs.aws.amazon.com/pdfs/AmazonECS/latest/bestpracticesguide/bestpracticesguide.pdf
  - id: ecs-model-disposable
    text: Changes in a container writable layer do not survive container replacement; persistent data
      needs external storage.
    source: https://docs.aws.amazon.com/pdfs/AmazonECS/latest/bestpracticesguide/bestpracticesguide.pdf
  - id: ecs-model-efs
    text: EFS provides shared persistent file storage for Linux tasks on EC2 and Fargate.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html
  - id: ecs-model-efs-version
    text: Fargate Linux supports EFS starting with platform version 1.4.0.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/efs-volumes.html
  - id: ecs-model-s3-files
    text: An S3 Files volume mounts a file-system interface to S3 bucket data using
      s3filesVolumeConfiguration.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/s3files-volumes.html
  - id: ecs-model-s3-security
    text: S3 Files volumes require a task IAM role and enforce encryption in transit.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/s3files-volumes.html
  - id: ecs-model-ebs
    text: EBS task volumes support EC2 and Fargate; service-task volumes are ephemeral, while
      standalone-task volumes can persist.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html
  - id: ecs-model-bind
    text: Bind mounts can share files between containers in a task and are an ephemeral storage option.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html
  - id: ecs-model-load-balancers
    text: Fargate services support Application, Network, and Gateway Load Balancers.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-load-balancing.html
  - id: ecs-model-routing
    text: Application Load Balancers route HTTP/HTTPS; Network Load Balancers route TCP/UDP; Gateway
      Load Balancers serve virtual appliances.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-load-balancing.html
  - id: ecs-model-classic
    text: Classic Load Balancers are not supported for Fargate services.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-task-networking.html
  - id: ecs-model-awsvpc
    text: Fargate requires awsvpc networking; its tasks have an elastic network interface.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-task-networking.html
  - id: ecs-model-ip
    text: Fargate service load balancer target groups must use ip targets rather than instance targets.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html
  - id: ecs-model-container
    text: Containers package application code and dependencies together so the application can run consistently across supported environments.
    source: https://aws.amazon.com/what-is/containerization/
  - id: ecs-model-volume
    text: A task volume exposes a storage location to its containers.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html
  - id: ecs-model-s3-date
    text: Amazon S3 Files launched in April 2026.
    source: https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-s3-files/
  - id: image-digest
    text: A container definition can reference an image by digest (repository@sha256:...), so every task runs exactly that image.
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#container_definition_image
  - id: shared-kernel
    text: "Containers have their own file systems, processes, and networking capabilities while using the host kernel directly; each virtual machine runs its own guest operating system."
    source: https://aws.amazon.com/compare/the-difference-between-docker-vm/
  - id: cli-create-service
    text: "The ECS create-service command accepts a task definition and desired count and assumes the default cluster when no cluster is specified."
    source: https://docs.aws.amazon.com/cli/latest/reference/ecs/create-service.html
  - id: cli-run-task
    text: "The ECS run-task command starts a task from a task definition."
    source: https://docs.aws.amazon.com/cli/latest/reference/ecs/run-task.html
  - id: fargate-shared-resources
    text: "Containers in one ECS Fargate task share its compute resources and ephemeral storage."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-security-considerations.html
  - id: placement-order
    text: "For EC2 tasks ECS checks resource requirements and placement constraints before applying placement strategies."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement.html
  - id: placement-best-effort
    text: "ECS EC2 placement strategies are best effort; placement constraints are binding."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement.html
  - id: placement-distinct
    text: "The ECS distinctInstance placement constraint places tasks on different container instances."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html
  - id: placement-api
    text: "ECS placement strategies can be set when running a task or creating or updating a service."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/strategy-examples.html
  - id: ecs-service-linked-role
    text: "The ECS service-linked role lets Amazon ECS manage AWS resources on the customer's behalf."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html
  - id: image-port-publishing
    text: "In Docker, EXPOSE identifies a container port; the docker run -p option creates a host-to-container port mapping."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/create-container-image.html#create-container-image-create-image
  - id: capacity-selection
    text: "An ECS service uses either launchType or capacityProviderStrategy, not both; when neither is supplied, it uses the cluster default capacity provider strategy."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html#sd-capacityproviderstrategy
  - id: component-boundaries
    text: "Related application containers can share a task definition; components with different purposes can use separate task definitions."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#container_definition_environment
  - id: service-discovery
    text: "ECS service discovery uses AWS Cloud Map to let applications find service endpoints through DNS or Cloud Map API calls."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-discovery.html#service-discovery-concepts
  - id: ec2-host-control
    text: "Self-managed ECS EC2 capacity lets customers select and maintain instances and suits applications requiring custom AMIs or privileged capabilities."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-configuration.html#ecs-configuration-capacity
  - id: fargate-privileges
    text: "AWS Fargate does not support privileged containers or customer access to the underlying host."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-security-considerations.html
  - id: fargate-subnets
    text: "Choose subnets when running an ECS Fargate task or creating a Fargate service; the subnet selection determines the task network location."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-configuration.html#ecs-configuration-networking
  - id: registry-images
    text: "An ECS container definition can reference images in Amazon ECR, Docker Hub, or other public or private container registries."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#container_definition_image
  - id: essential-container
    text: "Every ECS task needs an essential container; when an essential container stops or fails, ECS stops the other containers in the task."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#container_definition_environment
  - id: service-health-checks
    text: "For ECS rolling deployments, configured essential-container health checks and load-balancer target health checks must pass before a task counts as healthy."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html#minimumHealthyPercent
  - id: replica-zone-spread
    text: "The ECS REPLICA service scheduler spreads tasks across Availability Zones by default."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service_definition_parameters.html#sd-schedulingstrategy
  - id: zone-rebalancing
    text: "With Availability Zone rebalancing, ECS starts tasks in underrepresented zones and waits for them to be healthy and running before stopping tasks in overrepresented zones."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-rebalancing.html
  - id: fargate-resource-billing
    text: "AWS Fargate charges for task resources without requiring customers to manage compute infrastructure."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-configuration.html#ecs-configuration-capacity
  - id: fargate-public-route
    text: "A Fargate task ENI has a private IP; in a public subnet the task can also get a public IP, and pulling an image needs a route to the internet."
    source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/fargate-task-networking.html
  - id: eks-portability
    text: "Standard open APIs, such as the Kubernetes API, can make it easier to move container workloads across providers."
    source: https://docs.aws.amazon.com/decision-guides/latest/containers-on-aws-how-to-choose/choosing-aws-container-service.html
diagrams:
  - id: ecs-service-replacement
    title: A service replaces a stopped task
    width: 800
    height: 220
    nodes:
      - id: service
        label: ECS service
        icon: elastic-container-service
        x: 30
        y: 65
        w: 180
        h: 86
        tone: compute
        sub: maintain desired count
      - id: stopped
        label: Stopped task
        icon: res-elastic-container-service-task
        x: 310
        y: 65
        w: 180
        h: 86
        tone: compute
        sub: StopTask or failure
      - id: replacement
        label: Replacement task
        icon: res-elastic-container-service-task
        x: 590
        y: 65
        w: 180
        h: 86
        tone: compute
        sub: restore desired count
    edges:
      - from: service
        to: stopped
        step: 1
      - from: stopped
        to: replacement
        step: 2
    steps:
      - A service task stops or fails.
      - The service scheduler launches a replacement to maintain its desired count.
  - id: ecs-zone-rebalancing
    title: Healthy replacements precede zone cleanup
    width: 800
    height: 220
    facts: [zone-rebalancing]
    nodes:
      - id: start
        label: Start tasks
        sub: underrepresented zones
        icon: res-elastic-container-service-task
        x: 30
        y: 65
        w: 180
        h: 86
        tone: compute
      - id: healthy
        label: Check readiness
        sub: healthy and running
        icon: elastic-container-service
        x: 310
        y: 65
        w: 180
        h: 86
        tone: compute
      - id: stop
        label: Stop excess tasks
        sub: overrepresented zones
        icon: res-elastic-container-service-task
        x: 590
        y: 65
        w: 180
        h: 86
        tone: compute
    edges:
      - { from: start, to: healthy, step: 1 }
      - { from: healthy, to: stop, step: 2 }
    steps:
      - ECS starts tasks in zones with fewer tasks and waits for them to be healthy and running.
      - ECS stops excess tasks in zones with more tasks.
cards:
  - id: ecs-119
    q: Can an Amazon ECS task on Fargate use a Docker-managed volume?
    a: No. Docker volumes support tasks on EC2, not Fargate.
    facts: [docker-volume-capacity]
  - id: ecs-120
    q: How can an Amazon ECS service place multiple load-balanced task copies on one EC2 container instance?
    a: Use an Application Load Balancer with dynamic host port mapping. A Classic Load Balancer cannot use that mapping.
    facts: [alb-dynamic-ports, classic-static-ports]
  - id: ecs-002
    q: How do an ECS task definition, task, and service differ?
    a: "Definition: container configuration. Task: an instance of it. Service: maintains the desired
      task count. Fargate supports REPLICA, not DAEMON."
    facts:
      - ecs-model-definition
      - ecs-model-task
      - ecs-model-service
      - ecs-model-replica
      - ecs-model-daemon
  - id: ecs-024
    q: An ECS service task is stopped with StopTask, but another task appears. Why?
    a: The service replaces stopped tasks to maintain its desired count. StopTask stops a task; it does
      not reduce the service desired count.
    trap: true
    facts:
      - ecs-model-stop
      - ecs-model-service
  - id: ecs-025
    q: A nightly container job on ECS must finish and exit. How should it run?
    a: Use an EventBridge Scheduler schedule to launch a standalone task. A continuously maintained
      service is suited to long-running work.
    facts:
      - ecs-model-events
      - ecs-model-standalone
  - id: ecs-026
    q: How do you prepare a container image for an ECS task definition?
    a: Write a Dockerfile, build and run the image locally, tag it with the ECR repository URI, and push
      it. Reference the image in the task definition.
    facts:
      - ecs-model-dockerfile
      - ecs-model-registry
  - id: ecs-027
    q: Two Linux ECS tasks on Fargate must share files after either task is replaced. Which storage
      fits?
    a: Use an EFS volume. It provides shared persistent storage; the container writable layer is
      disposable. Fargate Linux requires platform version 1.4.0 or later.
    facts:
      - ecs-model-efs
      - ecs-model-efs-version
      - ecs-model-disposable
  - id: ecs-028
    q: An ECS application needs file operations on data held in an S3 bucket. Which volume option fits?
    a: Use S3 Files with s3filesVolumeConfiguration. Configure a task IAM role; encryption in transit is
      mandatory.
    facts:
      - ecs-model-s3-files
      - ecs-model-s3-security
  - id: ecs-029
    q: Will an EBS volume attached to an ECS service task automatically preserve application data after
      that task ends?
    a: No. EBS volumes attached to service tasks are ephemeral. Standalone-task volumes can persist; EFS
      is shared persistent file storage.
    trap: true
    facts:
      - ecs-model-ebs
      - ecs-model-efs
  - id: ecs-030
    q: Which load balancer should an ECS Fargate HTTP service use for application routing?
    a: Use an Application Load Balancer. Fargate also supports Network Load Balancers for TCP/UDP and
      Gateway Load Balancers for virtual appliances.
    facts:
      - ecs-model-load-balancers
      - ecs-model-routing
  - id: ecs-054
    q: An ECS Fargate service is configured with an instance-type load balancer target group. What
      should change?
    a: Use ip targets. Fargate tasks require awsvpc networking and have their own network interfaces.
      Classic Load Balancers are unsupported.
    trap: true
    facts:
      - ecs-model-ip
      - ecs-model-awsvpc
      - ecs-model-classic
  - id: ecs-055
    q: Does replacing an ECS container preserve changes made to the image layers or its writable layer?
    a: Image layers are read-only. The container writes into its own disposable layer; those changes do
      not survive replacement. Store persistent data in an appropriate external volume.
    facts:
      - ecs-model-layers
      - ecs-model-disposable
  - id: ecs-070
    q: How can an ECS task definition guarantee that every task runs the exact same image, even if a tag is moved?
    a: Reference the image by digest (repository@sha256:...) instead of by tag.
    facts: [image-digest]
  - id: ecs-077
    q: "Why do containers start faster and use fewer resources than virtual machines?"
    a: "Containers share the host operating system kernel; a virtual machine runs a full guest operating system."
    facts: [shared-kernel]
  - id: ecs-078
    q: Which Amazon ECS task definition field assigns an IAM role to application containers?
    a: Set taskRoleArn to the task IAM role.
    facts: [ecs-model-task-role-arn]
  - id: ecs-086
    q: "How do ECS create-service and run-task differ for maintaining tasks?"
    a: "Create-service creates a service that maintains its desired count. Run-task starts standalone tasks."
    facts: [cli-create-service, cli-run-task, ecs-model-service]
  - id: ecs-088
    q: "What resources do containers in the same ECS Fargate task share?"
    a: "They share task compute resources and ephemeral storage."
    facts: [fargate-shared-resources]
  - id: ecs-090
    q: "How do ECS EC2 placement constraints differ from placement strategies?"
    a: "Constraints are binding and filter instances before best-effort strategies. distinctInstance is a constraint."
    facts: [placement-order, placement-best-effort, placement-distinct]
  - id: ecs-096
    q: "Which ECS role lets the service manage AWS resources on a customer's behalf?"
    a: "The ECS service-linked role."
    facts: [ecs-service-linked-role]
  - id: ecs-101
    q: "An Amazon ECS service deployment specifies both launchType and capacityProviderStrategy. What must change?"
    a: "Specify only one. A launch type selects compute directly; a capacity provider strategy selects the providers used by the service."
    facts: [capacity-selection]
  - id: ecs-104
    q: "An Amazon ECS application needs several identical running copies. Must each copy have a different task definition?"
    a: "No. Launch multiple tasks from the same definition; each task instantiates the referenced container configuration and images."
    facts: [ecs-model-task]
  - id: ecs-105
    q: "An Amazon ECS application has a worker component whose task count must change separately from the web component. How should the containers be grouped?"
    a: "Use separate task definitions and services for the independent components. Group containers serving a common purpose together."
    facts: [component-boundaries, ecs-model-service]
  - id: ecs-106
    q: "Why package an application and its dependencies in a container image before deploying it with Amazon ECS?"
    a: "To run the application consistently across supported environments using the packaged code and dependencies."
    facts: [ecs-model-container]
  - id: ecs-107
    q: "Amazon ECS application code must locate another ECS service by DNS name as task endpoints change. Which integration fits?"
    a: "ECS service discovery with AWS Cloud Map. Applications discover service endpoints through DNS or Cloud Map APIs."
    facts: [service-discovery]
  - id: ecs-109
    q: "Can an Amazon ECS application use privileged containers on AWS Fargate?"
    a: "No. Fargate does not support privileged containers or access to the underlying host. Choose compatible compute such as self-managed EC2 for privileged requirements."
    facts: [fargate-privileges, ec2-host-control]
  - id: ecs-110
    q: "What determines the network locations available to an Amazon ECS Fargate task or service?"
    a: "The selected VPC subnets. Choose them when running the task or creating the service."
    facts: [fargate-subnets]
  - id: ecs-111
    q: "Must an Amazon ECS task pull its image from Amazon ECR?"
    a: "No. Container definitions can reference ECR, Docker Hub, or another public or private registry."
    facts: [registry-images]
  - id: ecs-112
    q: "An essential application container stops inside an Amazon ECS task that also has a helper container. What happens to the helper?"
    a: "ECS stops it along with the other containers in that task. Every task needs at least one essential container."
    facts: [essential-container]
  - id: ecs-113
    q: "An Amazon ECS rolling deployment task passes its container health check but fails its configured load-balancer target health check. Does it count as healthy?"
    a: "No. Both configured essential-container checks and load-balancer target checks must pass."
    facts: [service-health-checks]
  - id: ecs-114
    q: "How does an Amazon ECS REPLICA service distribute tasks across Availability Zones by default?"
    a: "It spreads tasks across Availability Zones. An integrated load balancer can route requests to the service tasks."
    facts: [replica-zone-spread, ecs-model-load-balancers]
  - id: ecs-117
    q: "An Amazon ECS container job should run periodically, finish, and avoid customer-managed EC2 hosts. Which configuration fits?"
    a: "Use EventBridge Scheduler to start standalone tasks on AWS Fargate. Standalone tasks can finish and exit; Fargate charges for task resources without host management."
    facts: [ecs-model-events, ecs-model-standalone, fargate-resource-billing]
  - id: ecs-118
    q: "Do containers deployed with Amazon ECS each need a separate guest operating system like a virtual machine?"
    a: "No. Containers have their own file systems, processes, and networking capabilities while using the host kernel directly."
    facts: [shared-kernel]
  - id: ecs-167
    q: "When is Amazon EKS a better choice than Amazon ECS?"
    a: "When a team needs the Kubernetes API, for example to make its workloads easier to move across providers."
    facts: [eks-portability]
revised:
  - date: 2026-12-17
    note: "Expanded task configuration, compute selection, image packaging, networking, and service health and Availability Zone behavior."
    cards: []
---

An ECS task definition describes how to run an application in containers, which package code and its dependencies. A task is a running copy; a service keeps the requested number of copies available.

### How it works

1. Write a Dockerfile, the instructions for building an image. Use `docker build`, test it with `docker run`, then use `docker tag` and push the image to an ECR repository, a store for container images.
2. Reference that image in a JSON task definition. Group containers that run together and set their CPU, memory, networking, logging, roles, and volumes. A volume exposes storage as a directory in a container.
3. Run a standalone task for finite work, or create a service for continuous work. EventBridge rules can launch tasks for events; EventBridge Scheduler launches them on a schedule.
4. Choose `REPLICA` to maintain a desired count. On eligible container instances, `DAEMON` places one task per instance. Fargate does not support `DAEMON`.
5. For a service, ECS replaces stopped tasks. `StopTask` stops the selected task without reducing the service's desired count.

The same task definition can launch multiple tasks from its referenced images. Packaging code and dependencies together supports consistent execution across compatible environments. Containers have their own file systems, processes, and networking capabilities while using the host kernel.

Use separate task definitions and services for components that need independent task counts. Keep containers that serve a common purpose together. Register a new revision when task configuration changes, then point the service at that revision.

Image layers are read-only. The container adds a disposable writable layer, so changes there disappear when the container is replaced. Choose storage deliberately:

| Storage | Use |
| --- | --- |
| EFS | Shared persistent files for Linux tasks on EC2 or Fargate |
| EBS | Block storage; service-task volumes are ephemeral, standalone-task volumes can persist |
| S3 Files | File-system access to S3 data; requires a task role and encryption in transit |
| Bind mount | Temporary files shared by containers in the same task |

S3 Files launched in April 2026.

A Fargate service can use an Application Load Balancer for HTTP/HTTPS, a Network Load Balancer for TCP/UDP, or a Gateway Load Balancer for virtual appliances such as firewalls. Classic Load Balancers are unsupported. Fargate requires `awsvpc` networking, which gives each task a network interface, its connection to the network. Use `ip` targets for load balancer target groups.

Choose compute and networking separately from the application configuration:

| Setting | Purpose |
| --- | --- |
| `requiresCompatibilities` | Validate task definition requirements against the requested capacity |
| Service `launchType` | Select compute directly |
| Service `capacityProviderStrategy` | Select providers; cannot be combined with `launchType` |
| Container `portMappings` | Expose application ports through task networking |
| Fargate subnets | Select the network locations for tasks |

When neither compute selection is supplied, the service uses the cluster default capacity provider strategy. Self-managed EC2 supports custom host AMIs and privileged requirements. Fargate does not provide privileged containers or host access; its charges cover task resources without customer-managed infrastructure.

Container definitions can reference ECR, Docker Hub, or other public or private registries. For local testing, `EXPOSE` identifies a container port; `docker run -p` creates the host-to-container mapping.

Every task needs an essential container. If an essential container stops, ECS stops the other containers in the task. During rolling deployments, configured essential-container and load-balancer health checks must pass before a task counts as healthy.

REPLICA services spread tasks across Availability Zones by default. Availability Zone rebalancing starts tasks in underrepresented zones, waits for healthy running replacements, then stops excess tasks elsewhere. It requires no placement strategy or Availability Zone spread first, and does not support `maximumPercent` of 100. Service discovery uses AWS Cloud Map so application code can find service endpoints by DNS or API calls.

### Exam cues

- If the question says use a Docker-managed volume on ECS, think EC2 capacity, because Fargate does not support Docker volumes.
- If the question says place several load-balanced copies of an ECS service task on one EC2 instance, think an Application Load Balancer with dynamic host ports, because a Classic Load Balancer cannot use dynamic port mapping.
- If the question says choose a task definition and desired count with the ECS CLI, think create-service, because it creates a service and uses the default cluster when no cluster is specified.
- If the question says containers in one Fargate task need temporary shared resources, think task compute and ephemeral storage, because those resources are shared within the task.
- If the question says configure ECS EC2 placement, think run-task or create-service and update-service, because these operations accept placement strategies.
- If the question says ECS must manage AWS resources for a service, think the service-linked role, because ECS uses it for service operations.
- If the question says start finite ECS work without maintaining a count, think run-task, because an ECS service maintains the desired count.
- If the question says ECS placement must obey an instance rule, think a constraint, because strategies are best effort after constraints are checked.
- If the question says a nightly ECS job must exit when done, think scheduled standalone task, because a service maintains continuous task availability.
- If the question says stopping an ECS service task creates another, think desired count, because the service replaces stopped tasks.
- If the question says replacement Linux tasks need the same shared files, think EFS, because container writable layers do not persist.
- If the question says give ECS application containers AWS API permissions, think taskRoleArn, because it assigns the task IAM role.

### Remember

- A task definition groups containers and their runtime settings; multiple tasks can reuse it.
- A service can select a specific task definition revision.
- Every task needs an essential container.
- Service launch type and capacity provider strategy are mutually exclusive.
- Availability Zone rebalancing starts healthy replacements before removing excess tasks.
- `DAEMON` means one task per eligible instance; Fargate requires `REPLICA` for services.
- EFS on Fargate Linux requires platform version 1.4.0 or later.
- Containers share the host kernel; VMs each run a guest operating system.

> **Trap:** Stopping a service task does not stop the service from maintaining its desired count.
