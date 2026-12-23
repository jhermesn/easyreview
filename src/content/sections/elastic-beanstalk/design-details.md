---
title: Version and deployment details
level: associate
order: 120
facts:
  - id: lifecycle-quota
    text: When the application version quota is already full, delete versions manually before creating another because lifecycle cleanup follows successful creation.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-lifecycle.html
  - id: ecs-docker
    text: "The ECS-based Docker platform uses Dockerrun.aws.json v2 to define multiple containers on each instance."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/create_deploy_docker_ecs.html#create_deploy_docker_ecs_platform
  - id: compose-docker
    text: The Docker platform can run a multi-container application defined with Docker Compose.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/docker-compose-quickstart.html
  - id: environment-manifest
    text: An env.yaml manifest at the source bundle root can specify the environment name, solution stack and environment links for creation.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-cfg-manifest.html
  - id: eb-deploy
    text: The EB CLI eb deploy command deploys application code to an environment.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/eb3-deploy.html#eb3-deploydescription
  - id: update-application
    text: The AWS CLI update-application command changes an application's description.
    source: https://docs.aws.amazon.com/cli/latest/reference/elasticbeanstalk/update-application.html
  - id: lifecycle-policy
    text: An application version lifecycle policy can delete eligible versions by age or count after a new version is created.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/applications-lifecycle.html
  - id: platform-list
    text: "Elastic Beanstalk platforms are Docker, Go, Java SE, Tomcat, .NET (Core on Linux, or on Windows Server), Node.js, PHP, Python and Ruby."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.platforms.html
  - id: java-platforms
    text: "The Tomcat platform runs Java servlets and JavaServer Pages (JSPs); the Java SE platform is for applications without a web container or with one other than Tomcat."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/create_deploy_Java.html
  - id: ecs-prebuilt
    text: "The ECS managed Docker platform needs images that are already built and stored in an online repository; it does not build from a Dockerfile during deployment."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/create_deploy_docker_ecs.html
  - id: environment-properties
    text: "Environment properties, also called environment variables, pass endpoints, debug settings and other values to the application, so one version can run in development, test and production."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environments-cfg-softwaresettings.html
  - id: listener-security
    text: "When you add a listener to an Application Load Balancer, its security groups must allow the listener port inbound and the traffic to the targets outbound."
    source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-update-security-groups.html
cards:
  - id: elastic-beanstalk-070
    q: An Elastic Beanstalk application cannot create a version because the version quota is full. What should the team do?
    a: Delete unused versions manually. Lifecycle cleanup runs only after a version is created successfully.
    facts: [lifecycle-quota]
  - id: elastic-beanstalk-071
    q: Which files define multi-container applications on Elastic Beanstalk Docker platforms?
    a: Use Docker Compose on the Docker platform or Dockerrun.aws.json v2 on the ECS-based Docker platform.
    facts: [ecs-docker, compose-docker]
  - id: elastic-beanstalk-072
    q: Which Elastic Beanstalk file can set the environment name and links when creating an environment?
    a: Put env.yaml at the source bundle root.
    facts: [environment-manifest]
  - id: elastic-beanstalk-073
    q: Which command deploys application code to an Elastic Beanstalk environment?
    a: Use eb deploy. The AWS CLI update-application command changes application properties.
    facts: [eb-deploy, update-application]
  - id: elastic-beanstalk-077
    q: How can an Elastic Beanstalk application remove old versions automatically?
    a: Configure a lifecycle policy based on age or count. Eligible versions are removed after a successful version creation.
    facts: [lifecycle-policy]
  - id: elastic-beanstalk-083
    q: "A company moves a Java web application that uses servlets and JSPs to Elastic Beanstalk with little change. Which platform fits?"
    a: "The Tomcat platform, which runs servlets and JSPs.\nJava SE is for applications that need no web container, or use one other than Tomcat."
    facts: [java-platforms]
  - id: elastic-beanstalk-084
    q: "An Elastic Beanstalk environment on the ECS managed Docker platform must run an image that exists only as a Dockerfile. What has to happen first?"
    a: "Build the image and push it to a repository such as Amazon ECR, then name it in Dockerrun.aws.json v2.\nThis platform does not build from a Dockerfile during deployment."
    trap: true
    facts: [ecs-prebuilt, ecs-docker]
  - id: elastic-beanstalk-085
    q: "How should one Elastic Beanstalk application version get a different API endpoint in test and in production?"
    a: "Set an environment property in each environment and read it in the code as an environment variable. The application version stays the same."
    facts: [environment-properties]
  - id: elastic-beanstalk-086
    q: "An Elastic Beanstalk load balancer got an HTTPS listener on port 443, but clients time out. Which security group rule should be checked first?"
    a: "The load balancer security group must allow inbound 443, the listener port.\nIt must also be able to reach the instances on the instance port."
    facts: [listener-security]
---
Elastic Beanstalk offers a fixed set of platforms, plus environment properties, environment manifests, deployment commands, multi-container Docker applications, and version lifecycle policies. A lifecycle policy removes eligible old versions only after a new version is created.

### How it works

1. Put `env.yaml` at the source bundle root to specify the environment name, solution stack, and environment links for creation.
2. For a multi-container application, use Docker Compose on the Docker platform or the ECS-based Docker platform with `Dockerrun.aws.json v2`.
3. Use the EB CLI `eb deploy` command to deploy application code. The AWS CLI `update-application` command changes an application's description.
4. Configure a version lifecycle policy to remove eligible versions by age or count after a new version is created. If the version quota is already full, delete a version manually before creating another.

### Exam cues

- If the question says set the environment name and links in the source bundle, think `env.yaml` at the bundle root, because it defines those creation options.
- If the question says run multiple containers, think Docker Compose or the ECS-based Docker platform with `Dockerrun.aws.json v2`, because both support multi-container applications.
- If the question says deploy application code, think `eb deploy`, because `update-application` changes the application's description.
- If the version quota is full before creation, think manual deletion, because lifecycle cleanup follows successful version creation.
- If the question says servlets or JSPs with little change, think the Tomcat platform, because Java SE has no Tomcat web container.
- If the question says the ECS managed Docker platform and custom images, think push them to a repository first, because this platform does not build a Dockerfile.
- If the question says different settings per environment for the same version, think environment properties, because the application reads them as environment variables.
- If the question says a new HTTPS listener times out, think the load balancer security group, because it must allow the listener port.

### Remember

- `env.yaml` defines selected environment creation options from the source bundle root.
- Use Docker Compose or the ECS-based Docker platform for multi-container applications.
- Version lifecycle policies remove eligible versions by age or count after a new version is created.
- Platforms: Docker, Go, Java SE, Tomcat, .NET (Core on Linux, or on Windows Server), Node.js, PHP, Python and Ruby.

> **Trap:** A lifecycle policy does not free version quota before a new version is created. Delete a version manually first when the quota is full.
