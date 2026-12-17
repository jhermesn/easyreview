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
---
Elastic Beanstalk supports environment manifests, deployment commands, multi-container Docker applications, and version lifecycle policies. A lifecycle policy removes eligible old versions only after a new version is created.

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

### Remember

- `env.yaml` defines selected environment creation options from the source bundle root.
- Use Docker Compose or the ECS-based Docker platform for multi-container applications.
- Version lifecycle policies remove eligible versions by age or count after a new version is created.

> **Trap:** A lifecycle policy does not free version quota before a new version is created. Delete a version manually first when the quota is full.
