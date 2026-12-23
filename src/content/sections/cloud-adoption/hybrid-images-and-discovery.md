---
title: Hybrid server images and discovery
level: professional
order: 70
facts:
  - id: vmie-purpose
    text: VM Import/Export brings virtual machine images from an existing virtualization environment into Amazon EC2 and can export them back out.
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/what-is-vmimport.html
  - id: export-instance
    text: Most EC2 instances can be exported as a VM for Citrix Xen, Microsoft Hyper-V or VMware vSphere, which helps deploy a copy of the instance on premises.
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html
  - id: export-ami
    text: Most AMIs can also be exported as a VM file, which helps deploy a new standardized instance in a local virtualization environment.
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport_image.html
  - id: export-cost
    text: An export stores the VM in an Amazon S3 bucket, billed at standard S3 rates, plus a possible small charge for a temporary EBS snapshot.
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport_image.html
  - id: export-formats
    text: Image export writes VHD for Citrix Xen and Microsoft Hyper-V, stream-optimized VMDK for VMware ESX and vSphere, or raw format.
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/limits-image-export.html
  - id: ads
    text: AWS Application Discovery Service plans migrations by collecting usage and configuration data about on-premises servers and databases, including network connections between servers.
    source: https://docs.aws.amazon.com/application-discovery/latest/userguide/what-is-appdiscovery.html#what-is-appdiscovery
  - id: ads-collectors
    text: "Application Discovery Service Agentless Collector is an OVA appliance deployed in VMware vCenter that reports VM performance and utilization without per-VM agents, but cannot see processes or network connections; the Discovery Agent, installed on each server, collects those too."
    source: https://docs.aws.amazon.com/application-discovery/latest/userguide/what-is-appdiscovery.html#what-is-appdiscovery
  - id: discovery-agent-ec2
    text: The Application Discovery Agent can run on Amazon EC2 instances and supported on-premises servers.
    source: https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-agent.html
  - id: ads-closed
    text: AWS Application Discovery Service closed to new customers on November 7, 2025; AWS Transform provides similar capabilities.
    source: https://docs.aws.amazon.com/application-discovery/latest/userguide/application-discovery-service-availability-change.html#application-discovery-service-availability-change
  - id: migration-retire
    text: "AWS Migration Hub and AWS Application Discovery Service retire on March 31, 2027; AWS says to move to AWS Transform."
    source: https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html#whatishub
cards:
  - id: cloud-adoption-043
    q: A company builds server images on premises with VMware and wants to test them against the same Amazon Linux 2 build that will run on Amazon EC2. What gives the on-premises pipeline a matching VMware image?
    a: "Launch an EC2 instance from the Amazon Linux 2 AMI and use **VM Import/Export** to export it (or the AMI) as a VMware VMDK to Amazon S3, then import that file into the on-premises environment."
    facts: [vmie-purpose, export-instance, export-ami, export-formats]
  - id: cloud-adoption-044
    q: Which image formats can VM Import/Export write when it exports an Amazon EC2 instance or AMI?
    a: "VHD (Citrix Xen and Hyper-V), stream-optimized VMDK (VMware ESX and vSphere) and raw."
    facts: [export-formats]
  - id: cloud-adoption-045
    q: A company runs over a thousand VMware VMs managed by vCenter plus some Amazon EC2 instances, and must collect server configuration and usage data for migration planning. Which collection setup fits?
    a: "**AWS Application Discovery Service**: the Agentless Collector OVA in vCenter for the VMs, and the Discovery Agent on the EC2 instances (and on servers that need process and network data). It closed to new customers in November 2025 and retires March 31, 2027; AWS Transform offers similar capabilities."
    facts: [ads, ads-collectors, discovery-agent-ec2, ads-closed, migration-retire]
revised:
  - date: 2026-12-22
    note: "AWS Application Discovery Service retires on March 31, 2027."
    cards: [cloud-adoption-045]
---
Hybrid fleets need two things before and during a move: an inventory of the servers, and machine images that work on both sides. Application Discovery Service collects the inventory; VM Import/Export exports EC2 instances or AMIs as VM files, so an on-premises pipeline can test the same build that runs on Amazon EC2.

### How it works

1. To export, start an export task from an instance or an AMI. The VM file lands in an S3 bucket in VHD, stream-optimized VMDK or raw format.
2. Exports are billed at S3 storage rates, plus a possible small charge for a temporary EBS snapshot.
3. To inventory a VMware estate, deploy the Application Discovery Service Agentless Collector OVA in vCenter. Install the Discovery Agent on EC2 instances and on servers whose processes and network connections are needed. The service closed to new customers in November 2025; AWS Transform offers similar capabilities.

| Need | Choice |
|---|---|
| Test on premises with the same image EC2 runs | Export the EC2 instance or AMI as a VM file |
| VMware target | Stream-optimized VMDK |
| Hyper-V or Citrix Xen target | VHD |
| Inventory VMware VMs without per-VM agents | Application Discovery Service Agentless Collector in vCenter |
| Inventory processes and connections, or EC2 instances | Application Discovery Service Discovery Agent |

### Exam cues

- If the question says an on-premises pipeline must test images that match the EC2 operating system build, think VM Import/Export export of an EC2 instance or AMI, because it writes a VM file the local hypervisor can run.
- If the question says collect configuration and usage data from many vCenter VMs and some EC2 instances, think Application Discovery Service with the Agentless Collector plus the Discovery Agent, because the collector covers vCenter VMs and the agent runs on EC2.

### Remember

- Export formats: VHD, stream-optimized VMDK, raw.
- Exports land in S3 and are billed at S3 rates.

> **Trap:** The Agentless Collector sees VM performance and utilization in vCenter but not processes or network connections between servers. Those need the Discovery Agent on each server.
