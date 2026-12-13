---
title: VM Import/Export for hybrid image pipelines
level: professional
order: 140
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
cards:
  - id: ec2-169
    q: A company builds server images on premises with VMware and wants to test them against the same Amazon Linux 2 build that will run on Amazon EC2. What gives the on-premises pipeline a matching VMware image?
    a: "Launch an EC2 instance from the Amazon Linux 2 AMI and use **VM Import/Export** to export it (or the AMI) as a VMware VMDK to Amazon S3, then import that file into the on-premises environment."
    facts: [vmie-purpose, export-instance, export-ami, export-formats]
  - id: ec2-170
    q: Which image formats can VM Import/Export write when it exports an Amazon EC2 instance or AMI?
    a: "VHD (Citrix Xen and Hyper-V), stream-optimized VMDK (VMware ESX and vSphere) and raw."
    facts: [export-formats]
  - id: ec2-171
    q: A team tries to export an EC2 image built from an AWS Marketplace AMI, and another team tries to export a Windows Server instance. Will VM Import/Export export either one?
    a: "No. Images with AWS-provided third-party software, such as Windows, SQL Server or AWS Marketplace images, cannot be exported."
    trap: true
    facts: [export-blocked]
  - id: ec2-172
    q: A DevOps team wants its existing on-premises VMware VM images to become AMIs in Amazon EC2. How are they brought in?
    a: "Upload the OVA or VMDK files to Amazon S3 and run **VM Import/Export** `import-image`, which produces an AMI."
    facts: [import-flow, import-formats]
  - id: ec2-173
    q: A VM Import/Export import task fails right away with a permissions error, although the S3 bucket holds the image. What must exist first?
    a: "The **vmimport** service role, trusted by VM Import/Export, with its policy attached, and `iam:PassRole` on that role for the caller."
    facts: [service-role]
---
Hybrid image pipelines move machine images in both directions. VM Import/Export turns on-premises VM files into AMIs and exports EC2 instances or AMIs as VM files, so the same build can run in a data center and on Amazon EC2.

### How it works

1. To import, upload the VM file to Amazon S3 in a supported format: OVA (several disks), stream-optimized VMDK, VHD or VHDX, or raw. Then run `import-image` to get an AMI.
2. Imports and exports run through the `vmimport` service role, which VM Import/Export must be trusted to assume. The caller needs `iam:PassRole` for it.
3. To export, start an export task from an instance or an AMI. The VM file lands in an S3 bucket in VHD, stream-optimized VMDK or raw format.
4. Exports are billed at S3 storage rates, plus a possible small charge for a temporary EBS snapshot.
5. Images with AWS-provided third-party software (Windows, SQL Server, AWS Marketplace images) cannot be exported.

| Need | Choice |
|---|---|
| Use existing on-premises VM images as AMIs | VM Import/Export `import-image` from S3 |
| Test on premises with the same image EC2 runs | Export the EC2 instance or AMI as a VM file |
| VMware target | Stream-optimized VMDK |
| Hyper-V or Citrix Xen target | VHD |

### Exam cues

- If the question says an on-premises pipeline must test images that match the EC2 operating system build, think VM Import/Export export of an EC2 instance or AMI, because it writes a VM file the local hypervisor can run.
- If the question says existing VMware images must become AMIs, think VM Import/Export `import-image` from S3, because it produces an AMI from the uploaded file.
- If the question says export a Windows or Marketplace-based image, think not possible, because images with AWS-provided third-party software cannot be exported.
- If an import fails on permissions, think the `vmimport` service role and `iam:PassRole`, because the service acts through that role.

### Remember

- Export formats: VHD, stream-optimized VMDK, raw. Import also accepts OVA and VHDX.
- Exports land in S3 and are billed at S3 rates.

> **Trap:** VM Import/Export does not export images that carry AWS-provided third-party software, such as Windows, SQL Server or AWS Marketplace images.
