---
title: "Elastic Beanstalk basics"
level: foundational
order: 5
facts:
  - id: paas
    text: "AWS Elastic Beanstalk deploys web applications: you upload the app and it provisions EC2 instances or EKS clusters, load balancing, health monitoring and scaling."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html#Welcome
  - id: application
    text: An application groups versions, environments, and environment configurations.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.html#concepts
  - id: environments
    text: An application can have independent environments running the same or different application versions.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.html#concepts
  - id: upload-code
    text: With Elastic Beanstalk you upload an application source bundle and it provisions and runs the AWS resources, such as EC2 instances, a load balancer and Auto Scaling, while you keep control of them.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html
  - id: no-charge
    text: Elastic Beanstalk has no additional charge; you pay only for the AWS resources your application uses.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html
  - id: basic-health
    text: Basic health reporting uses load balancer health checks (or EC2 status checks in a single-instance environment), checks that the Auto Scaling group has at least one instance, and publishes no metrics to CloudWatch.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.healthstatus.html
  - id: go-platform
    text: "Elastic Beanstalk supports a Go platform for deploying Go applications."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/go-environment.html
  - id: dotnet-windows
    text: "Elastic Beanstalk supports ASP.NET and .NET Core web applications on Windows."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/create_deploy_NET.html
  - id: runs-in-aws
    text: "Elastic Beanstalk runs applications on resources it provisions in your AWS account: EC2 instances in Standard mode or an EKS cluster in Cluster mode."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html
  - id: codedeploy-on-prem
    text: "The EC2/On-Premises compute platform of AWS CodeDeploy deploys applications to EC2 instances, on-premises servers, or both."
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html
cards:
  - id: elastic-beanstalk-063
    q: "Developers want to upload application code and have AWS create the servers, load balancer and scaling for them. Which service fits?"
    a: "AWS Elastic Beanstalk."
    facts: [paas]
  - id: elastic-beanstalk-034
    q: An Elastic Beanstalk team needs isolated test and production deployments of one application. How should it organize them?
    a: Create separate environments in the same application. They can run different application versions independently.
    facts:
      - application
      - environments
  - id: elastic-beanstalk-060
    q: A developer wants to upload a web application and have AWS provision the servers, load balancing and scaling, with no extra service fee. Which service fits?
    a: "AWS Elastic Beanstalk.\nIt has no additional charge; you pay for the EC2 instances and other resources it creates."
    facts: [upload-code, no-charge]
  - id: elastic-beanstalk-061
    q: Does AWS Elastic Beanstalk remove customer control over the AWS resources it creates?
    a: No. Elastic Beanstalk provisions and runs resources such as EC2 instances and load balancers, while you keep control of them.
    trap: true
    facts: [upload-code]
  - id: elastic-beanstalk-078
    q: "A team wants one AWS service to push releases to servers that already run in its own data center. Does Elastic Beanstalk or CodeDeploy fit?"
    a: "CodeDeploy. Its EC2/On-Premises platform deploys to on-premises servers.\nElastic Beanstalk creates its own EC2 instances or EKS cluster in your AWS account."
    trap: true
    facts: [runs-in-aws, codedeploy-on-prem]
revised:
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [elastic-beanstalk-061]
---
AWS Elastic Beanstalk takes your application and builds the environment that runs it.

### How it works

1. Upload the application.
2. Elastic Beanstalk provisions compute, load balancing and monitoring.
3. It scales the environment as load changes.

### Exam cues

- If the question says deploy an ASP.NET or .NET Core Windows web application, think Elastic Beanstalk, because it supports these applications on Windows.
- If the question says deploy a Go application with Elastic Beanstalk, think the Go platform, because Beanstalk supports Go applications on it.
- If the question says deploy an app without setting up the infrastructure yourself, think Elastic Beanstalk.
- If the question says deploy to existing on-premises servers, think CodeDeploy, because Elastic Beanstalk runs applications on resources it creates in your AWS account.

### Remember

- Handles provisioning, load balancing, health and scaling.
- Elastic Beanstalk compute: EC2 in Standard mode, EKS in Cluster mode.

> **Trap:** You still own and can see the resources Elastic Beanstalk creates; it is not serverless.
