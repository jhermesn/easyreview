---
title: Groups, launch templates, and AZ balance
level: associate
order: 10
facts:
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
---
An Auto Scaling group maintains a chosen amount of EC2 capacity and replaces instances that terminate unexpectedly. A launch template is its versioned recipe for new instances, including the machine image, instance type and security groups. A machine image supplies the software to boot the instance; security groups are network traffic rules for its connections.

### How it works

1. Set minimum, desired and maximum capacity. The group attempts to maintain desired capacity within those limits.
2. Select subnets in the Availability Zones to use. An Availability Zone is an isolated location within a Region; a subnet belongs to one zone.
3. Choose an Availability Zone distribution strategy. Balanced best effort is the default and can launch in another healthy zone after a failure. Balanced only keeps retrying the affected zone.
4. With balanced best effort, if a zone becomes unavailable, the group can launch in other enabled zones. When it rebalances, it launches replacements before terminating existing instances. Capacity shortages can still prevent launches; additional instance types or zones provide more places to find capacity. A load balancer distributes application requests among the instances.
5. During scale-in, which means removing capacity, zone balance normally takes priority. Within the eligible zone, the default termination policy removes outdated configurations first, then considers the next billing hour and breaks remaining ties randomly. Unhealthy instances bypass this policy.
6. Put the AMI in the launch template; instance types can be supplied when the group is created.
7. Updating the launch template affects new instances, not existing ones. Use instance refresh to replace the fleet.

| Termination choice | Selection rule |
|---|---|
| Default | Launch configurations, other templates, then oldest current-template version |
| OldestInstance | Oldest instance |
| NewestInstance | Newest instance |
| AllocationStrategy | Keep capacity aligned with the configured allocation strategy |
| Custom Lambda | Return instance IDs ready to terminate based on application state |

### Exam cues

- If the question says update an Auto Scaling group AMI without changing its launch template, think a Systems Manager parameter, because the template can resolve the current parameter value.
- If the question says a zone fails under balanced best effort, think replacement capacity in other enabled zones, because the group attempts to maintain desired capacity.
- If preserving zone balance matters more than launching elsewhere, choose balanced only.
- If the question says a newer instance was removed under OldestInstance, think zone balance, because it takes priority over age.
- If the question says only idle workers should be selected for scale-in, think a Lambda custom termination policy, because it can use application state to return candidates.
- If the question says phase out instances from an earlier configuration during scale-in, think OldestLaunchTemplate or OldestLaunchConfiguration, because they terminate noncurrent configurations first.

### Remember

- Minimum <= desired <= maximum capacity.
- Rebalancing launches before terminating.
- Default rebalancing headroom is 10% of maximum capacity or one instance, whichever is greater. An instance maintenance policy can set replacement thresholds.
- Launch template versions are immutable; changes make a new version.
- Auto Scaling registers instances with its attached load balancer.

> **Trap:** A termination policy does not override zone balance or protect an unhealthy instance from replacement.
