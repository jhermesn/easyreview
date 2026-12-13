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
  - id: export-blocked
    text: Images that contain third-party software provided by AWS cannot be exported, so Windows and SQL Server images and images created from AWS Marketplace images are excluded.
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/limits-image-export.html
  - id: import-formats
    text: Import accepts OVA (which can hold several disks), stream-optimized VMDK, fixed or dynamic VHD and VHDX, and raw images.
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/prerequisites.html#vmimport-image-formats
  - id: import-flow
    text: To import a VM as an image, upload the exported VM file to Amazon S3 and run the import-image command, which produces an AMI.
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/import-vm-image.html
  - id: service-role
    text: VM Import/Export needs a service role, named vmimport by default, whose trust policy lets the service assume it, and the caller needs iam:PassRole for that role.
    source: https://docs.aws.amazon.com/vm-import/latest/userguide/required-permissions.html#vmimport-role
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
    q: A team tries to export an EC2 image built from an AWS Marketplace AMI, and another team tries to export a Windows Server instance. Will VM Import/Export export either one?
    a: "No. Images with AWS-provided third-party software, such as Windows, SQL Server or AWS Marketplace images, cannot be exported."
    trap: true
    facts: [export-blocked]
  - id: cloud-adoption-046
    q: A DevOps team wants its existing on-premises VMware VM images to become AMIs in Amazon EC2. How are they brought in?
    a: "Upload the OVA or VMDK files to Amazon S3 and run **VM Import/Export** `import-image`, which produces an AMI."
    facts: [import-flow, import-formats]
  - id: cloud-adoption-047
    q: A VM Import/Export import task fails right away with a permissions error, although the S3 bucket holds the image. What must exist first?
    a: "The **vmimport** service role, trusted by VM Import/Export, with its policy attached, and `iam:PassRole` on that role for the caller."
    facts: [service-role]
  - id: cloud-adoption-048
    q: A company runs over a thousand VMware VMs managed by vCenter plus some Amazon EC2 instances, and must collect server configuration and usage data for migration planning. Which collection setup fits?
    a: "**AWS Application Discovery Service**: the Agentless Collector OVA in vCenter for the VMs, and the Discovery Agent on the EC2 instances (and on servers that need process and network data). It closed to new customers in November 2025; AWS Transform offers similar capabilities."
    facts: [ads, ads-collectors, discovery-agent-ec2, ads-closed]
---
Hybrid fleets need two things before and during a move: an inventory of the servers, and machine images that work on both sides. Application Discovery Service collects the inventory; VM Import/Export turns on-premises VM files into AMIs and exports EC2 instances or AMIs as VM files, so the same build can run in a data center and on Amazon EC2.

### How it works

1. To import, upload the VM file to Amazon S3 in a supported format: OVA (several disks), stream-optimized VMDK, VHD or VHDX, or raw. Then run `import-image` to get an AMI.
2. Imports and exports run through the `vmimport` service role, which VM Import/Export must be trusted to assume. The caller needs `iam:PassRole` for it.
3. To export, start an export task from an instance or an AMI. The VM file lands in an S3 bucket in VHD, stream-optimized VMDK or raw format.
4. Exports are billed at S3 storage rates, plus a possible small charge for a temporary EBS snapshot.
5. Images with AWS-provided third-party software (Windows, SQL Server, AWS Marketplace images) cannot be exported.
6. To inventory a VMware estate, deploy the Application Discovery Service Agentless Collector OVA in vCenter. Install the Discovery Agent on EC2 instances and on servers whose processes and network connections are needed. The service closed to new customers in November 2025; AWS Transform offers similar capabilities.

| Need | Choice |
|---|---|
| Use existing on-premises VM images as AMIs | VM Import/Export `import-image` from S3 |
| Test on premises with the same image EC2 runs | Export the EC2 instance or AMI as a VM file |
| VMware target | Stream-optimized VMDK |
| Hyper-V or Citrix Xen target | VHD |
| Inventory VMware VMs without per-VM agents | Application Discovery Service Agentless Collector in vCenter |
| Inventory processes and connections, or EC2 instances | Application Discovery Service Discovery Agent |

### Exam cues

- If the question says an on-premises pipeline must test images that match the EC2 operating system build, think VM Import/Export export of an EC2 instance or AMI, because it writes a VM file the local hypervisor can run.
- If the question says existing VMware images must become AMIs, think VM Import/Export `import-image` from S3, because it produces an AMI from the uploaded file.
- If the question says export a Windows or Marketplace-based image, think not possible, because images with AWS-provided third-party software cannot be exported.
- If the question says collect configuration and usage data from many vCenter VMs and some EC2 instances, think Application Discovery Service with the Agentless Collector plus the Discovery Agent, because the collector covers vCenter VMs and the agent runs on EC2.
- If an import fails on permissions, think the `vmimport` service role and `iam:PassRole`, because the service acts through that role.

### Remember

- Export formats: VHD, stream-optimized VMDK, raw. Import also accepts OVA and VHDX.
- Exports land in S3 and are billed at S3 rates.

> **Trap:** VM Import/Export does not export images that carry AWS-provided third-party software, such as Windows, SQL Server or AWS Marketplace images.
