---
title: Groups, launch templates, and AZ balance
level: associate
order: 10
facts:
  - id: terminate-dry-run
    text: EC2 TerminateInstances DryRun checks authorization without terminating instances and returns DryRunOperation when authorized or UnauthorizedOperation otherwise.
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html#API_TerminateInstances_RequestParameters
  - id: target-deregistration
    text: EC2 Auto Scaling deregisters a terminating group instance from an attached load balancer.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-load-balancer.html
  - id: supported-balancers
    text: An Auto Scaling group registers its instances in target groups of Application, Network and Gateway Load Balancers, or directly with a Classic Load Balancer.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/autoscaling-load-balancer.html
  - id: existing-instance-ami
    text: Creating a group from an existing instance can copy its AMI ID into the launch configuration.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-from-instance.html
  - id: group-vpc-subnets
    text: "Auto Scaling instances launch into the subnets the Auto Scaling group specifies; subnets in the launch template are ignored."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-in-vpc.html#as-vpc-network-interfaces
  - id: template
    text: A launch template is a versioned set of instance launch settings, including the machine image, instance type and security groups.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-templates.html#launch-templates
  - id: az-subnet
    text: An Availability Zone is an isolated location in a Region; each subnet belongs to one Availability Zone.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html#arch-AutoScalingMultiAZ
  - id: distribution
    text: Balanced best effort and balanced only aim for an even instance distribution across enabled Availability Zones.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-availability-zone-balanced.html
  - id: rebalancing-headroom
    text: By default, Availability Zone rebalancing can temporarily exceed maximum capacity by 10 percent or one instance, whichever is greater; an instance maintenance policy can control replacement thresholds.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html#AutoScalingBehavior.InstanceUsage
  - id: load-balancer
    text: A load balancer distributes application traffic among instances in an Auto Scaling group.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html#auto-scaling-benefits
  - id: termination-unhealthy
    text: Instances marked unhealthy bypass termination policy evaluation.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-termination-policies.html#ec2-auto-scaling-termination-policies
  - id: machine-image
    text: An Amazon Machine Image provides the software needed to set up and boot an EC2 instance.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html#AMIs
  - id: security-group
    text: A security group controls incoming and outgoing network traffic for associated EC2 instances.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-security-groups.html#ec2-security-groups
  - id: template-update
    text: A new launch template applies to new instances; existing instances keep their original configuration
      until replaced, for example by instance refresh.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/update-auto-scaling-group.html#update-auto-scaling-instances
  - id: no-fee
    text: EC2 Auto Scaling has no additional fee beyond the EC2 instances, CloudWatch and other resources it uses.
    source: https://aws.amazon.com/ec2/autoscaling/pricing/
  - id: template-version
    text: "An Auto Scaling group can launch from the default, the latest or a specific version of its launch template when it scales out."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-launch-template.html
  - id: memory-agent
    text: "EC2 does not publish memory metrics; the CloudWatch agent collects memory metrics such as mem_used_percent from inside the instance."
    source: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html
  - id: template-immutable
    text: "A launch template version can't be modified; changes create a new version, and a version can set the AMI, instance type, subnet, key pair and security groups for instances launched directly or by Auto Scaling."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-launch-template-versions.html
  - id: target-registration
    text: "When an Auto Scaling group has an attached load balancer, its instances are registered with the load balancer automatically."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/attach-load-balancer-asg.html
  - id: parameter-ami
    text: "An Auto Scaling launch template can reference a Systems Manager parameter containing an AMI ID, so updating the parameter can change the AMI without a new template version."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/using-systems-manager-parameters.html#using-systems-manager-parameters
  - id: instance-source
    text: "An existing EC2 instance can provide settings for a launch template used to create an Auto Scaling group."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-asg-from-instance.html
  - id: capacity
    text: An Auto Scaling group attempts to maintain desired capacity even without scaling policies; manual changes and scaling policies must respect its capacity limits. Scale-in cannot reduce desired capacity below the group minimum, so removing every instance requires a minimum of zero.
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-capacity-limits.html#asg-capacity-limits
  - id: group-of-one
    text: "An Auto Scaling group replaces an instance that fails, to keep its desired capacity. A group with a size of one therefore recovers its only instance."
    source: https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-capacity-limits.html
diagrams:
  - id: asg-alb-zones
    title: Load balancing across an Auto Scaling group
    width: 1120
    height: 504
    groups:
      - label: Auto Scaling group
        icon: group-auto-scaling-group
        x: 588
        y: 28
        w: 490
        h: 448
        tone: compute
    nodes:
      - id: client
        label: Clients
        icon: res-users
        h: 72
        x: 28
        y: 206
        w: 120
        tone: user
      - id: alb
        label: Load balancer
        icon: res-elastic-load-balancing-application-load-balancer
        h: 72
        x: 308
        y: 206
        w: 180
        tone: network
        info: Distributes application requests among group instances.
      - id: az1
        label: AZ 1 instances
        icon: res-ec2-instances
        h: 72
        x: 700
        y: 87
        w: 180
        tone: compute
      - id: az2
        label: AZ 2 instances
        icon: res-ec2-instances
        h: 72
        x: 700
        y: 339
        w: 180
        tone: compute
    edges:
      - from: client
        to: alb
        step: 1
      - from: alb
        to: az1
        step: 2
      - from: alb
        to: az2
        step: 3
    steps:
      - Clients send requests to the load balancer.
      - The load balancer distributes requests to instances in one zone.
      - Instances in another zone also serve requests.
cards:
  - id: ec2-auto-scaling-110
    q: Which load balancer types can use target groups attached to an EC2 Auto Scaling group?
    a: "Application, Network and Gateway Load Balancers.\nA Classic Load Balancer has no target group; instances register with it directly."
    facts: [supported-balancers]
  - id: ec2-auto-scaling-107
    q: What happens to a terminating EC2 Auto Scaling instance registered with an attached load balancer?
    a: Auto Scaling deregisters it from the load balancer.
    facts: [target-deregistration]
  - id: ec2-auto-scaling-108
    q: How can an EC2 Auto Scaling group reuse the AMI of an existing instance?
    a: Create the group from the instance and reuse its AMI ID in the generated launch configuration.
    facts: [existing-instance-ami]
  - id: ec2-auto-scaling-076
    q: An EC2 Auto Scaling group switches to a new launch template, but existing instances still use the old AMI.
      How can the fleet be updated?
    a: Start an instance refresh. The updated template applies to new instances, not existing ones.
    facts:
      - template-update
  - id: ec2-auto-scaling-086
    q: "A team wants new instances in an Auto Scaling group to use each new launch template version automatically. Which version setting fits?"
    a: "**Latest**. The group can use the default, the latest or a specific version; a pinned or default version does not follow new versions."
    facts: [template-version]
  - id: ec2-auto-scaling-087
    q: "An Auto Scaling group must scale on memory utilization, but no memory metric appears in CloudWatch. What is missing?"
    a: "The **CloudWatch agent** on the instances. EC2 does not publish memory metrics; the agent sends them as custom metrics a scaling policy can use."
    facts: [memory-agent]
  - id: ec2-auto-scaling-089
    q: "A team must change the AMI in an EC2 launch template used by an Auto Scaling group. Can it edit the existing version?"
    a: "No. Launch template versions are immutable; create a new version and point the group at it."
    trap: true
    facts: [template-immutable]
  - id: ec2-auto-scaling-090
    q: "An Auto Scaling group with an attached Application Load Balancer launches new instances. Must an operator register them with the target group?"
    a: "No. Auto Scaling registers its instances with the attached load balancer automatically."
    facts: [target-registration]
  - id: ec2-auto-scaling-094
    q: "How can an EC2 Auto Scaling launch template use a new AMI without creating a new template version?"
    a: "Reference a Systems Manager parameter for the AMI ID and update the parameter."
    facts: [parameter-ami]
  - id: ec2-auto-scaling-111
    q: "How can an application team change EC2 Auto Scaling fleet capacity without configuring a scaling policy?"
    a: "Change desired capacity manually within the group minimum and maximum limits. The group attempts to maintain that desired capacity."
    facts: [capacity]
  - id: ec2-auto-scaling-137
    q: "Can an Auto Scaling group help an application that runs on a single EC2 instance?"
    a: "Yes. With a desired capacity of 1, the group replaces the instance when it fails."
    facts: [group-of-one]
revised:
  - date: 2026-12-23
    note: An Auto Scaling group also works with Gateway Load Balancers through target groups, and with Classic Load Balancers directly.
    cards: [ec2-auto-scaling-110]
  - date: 2026-12-18
    note: "Clarified that scaling policies respect minimum capacity, including the minimum required for an empty worker fleet."
    cards: []
---
An Auto Scaling group uses a launch template as its versioned recipe for new EC2 instances, including the machine image, instance type, and security groups. A machine image supplies the software to boot the instance, while security groups control incoming and outgoing network traffic.

### How it works

1. Create a launch template with the AMI, instance type, subnet, key pair, and security groups. Launch template versions are immutable, so any change creates a new version.
2. Point the Auto Scaling group at the default, the latest, or a specific version of its launch template for scale-out.
3. Reference a Systems Manager parameter for the AMI ID in the launch template when you want to update the AMI without creating a new template version.
4. Select subnets in the Availability Zones to use. An Availability Zone is an isolated location within a Region, and each subnet belongs to one zone. Balanced best effort and balanced only aim for an even instance distribution across enabled Availability Zones.
5. Attach a load balancer to distribute application traffic among group instances. Application, Network and Gateway Load Balancers use target groups; a Classic Load Balancer takes the instances directly. Auto Scaling registers newly launched instances with the attached load balancer automatically.
6. Updating a launch template applies only to new instances. Existing instances keep their original configuration until replaced, such as by an instance refresh. Instances marked unhealthy bypass termination policy evaluation.

The group maintains desired capacity within its configured limits. Scale-in cannot go below the minimum: a worker fleet that should become empty needs a minimum of zero and a policy that reduces desired capacity when work drains.

### Exam cues

- If the question says check EC2 termination permission without stopping an instance, think TerminateInstances DryRun, because it checks authorization without carrying out termination.
- If the question says an instance leaves an attached load balancer during termination, think automatic deregistration, because EC2 Auto Scaling removes the target.
- If the question says reuse an existing instance image for an Auto Scaling group, think its existing AMI ID, because the launch configuration can copy it.
- If the question says select network placement for Auto Scaling instances, think the subnets on the group, because the group uses those subnets for launches.
- If the question says create a group from an existing EC2 configuration, think a launch template based on the instance, because it supplies launch settings.
- If the question says update an Auto Scaling group AMI without changing its launch template, think a Systems Manager parameter, because the template can resolve the current parameter value.
- If the question says existing instances still run an old AMI after switching launch templates, think instance refresh, because template updates apply only to new instances.
- If the question says new instances should automatically pick up every new launch template version, think the Latest version setting, because default or pinned versions do not follow new versions.
- If the question says an Auto Scaling group must scale on memory utilization, think the CloudWatch agent, because EC2 does not publish memory metrics on its own.
- If the question says an Auto Scaling group has an attached Application Load Balancer, think automatic target registration, because Auto Scaling registers its instances automatically.

### Remember

- Launch template versions are immutable; changes create a new version.
- Default rebalancing headroom is 10% of maximum capacity or one instance, whichever is greater. An instance maintenance policy can control replacement thresholds.
- Auto Scaling registers instances with its attached load balancer automatically.
- EC2 Auto Scaling has no additional fee beyond the EC2 instances, CloudWatch, and other resources it uses.

> **Trap:** Updating a launch template does not modify existing versions or replace running instances, and unhealthy instances bypass termination policy evaluation.
