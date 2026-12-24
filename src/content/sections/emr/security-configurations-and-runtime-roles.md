---
title: Security configurations and roles
level: associate
order: 60
facts:
  - id: service-roles
    text: "EMR uses a service role to provision resources, an EC2 instance profile whose permissions application processes on the nodes use, and an Auto Scaling role for custom automatic scaling."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-iam-roles.html
  - id: runtime-role
    text: "A Spark or Hive step can use its own runtime role; such a step cannot use the cluster instance profile or EC2 Instance Metadata Service to reach AWS resources."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-steps-runtime-roles.html
  - id: runtime-setup
    text: "EMR runtime-role setup enables EnableApplicationScopedIAMRole in the security configuration and requires instance-profile permission to assume runtime roles plus their trust policies."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-steps-runtime-roles.html
  - id: security-template
    text: "An EMR security configuration is reusable across cluster creation and can configure encryption, Kerberos authentication and EMRFS S3 authorization."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-security-configurations.html
  - id: s3-encryption
    text: "At rest, S3 data can use SSE-S3, SSE-KMS or client-side encryption, set separately from disks: native EBS encryption covers root and attached volumes, while LUKS on EBS skips the root device."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-data-encryption-options.html
  - id: certificates
    text: "For in-transit encryption, EMR can manage certificates, read a certificate archive from S3, or use a custom Java provider; endpoint support varies by release and application."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-data-encryption-options.html
  - id: managed-groups
    text: "EMR uses distinct managed security groups for primary and core/task instances; private-subnet clusters also require a service-access security group."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-man-sec-groups.html
  - id: public-block
    text: "EMR block public access is enabled by default and blocks public-subnet cluster launches with unexcepted ports open to 0.0.0.0/0 or ::/0; port 22 is excepted by default."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-block-public-access.html
  - id: lake-formation
    text: "EMR's Lake Formation integration uses runtime roles and the Glue Data Catalog to apply fine-grained permissions, including column, row or cell access."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-lake-formation.html
  - id: kerberos
    text: "With Kerberos, EMR authenticates users and the installed applications to each other without sending passwords unencrypted, and can trust an external KDC or Active Directory realm."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html
  - id: secrets
    text: "EMR configurations can hold a Secrets Manager secret ARN instead of a sensitive value; EMR retrieves it, and the EMR service role needs permission to read the secret."
    source: https://docs.aws.amazon.com/emr/latest/ReleaseGuide/storing-sensitive-data.html
  - id: session-manager
    text: "Systems Manager Session Manager gives shell access to managed instances without open inbound ports, bastion hosts or SSH keys."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html
  - id: private-subnet
    text: "An EMR cluster can run in a private subnet; AWS recommends a VPC endpoint for S3 to avoid NAT gateway charges on S3 traffic, and services without a VPC endpoint still need a route such as a NAT instance or gateway."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-clusters-in-a-vpc.html
  - id: at-creation
    text: "You apply encryption settings by naming a security configuration when you create the EMR cluster."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-specify-security-configuration.html
  - id: key-pair
    text: "An EC2 key pair for SSH to all cluster nodes is chosen when the EMR cluster is created; a cluster can also be created without one, which is common for transient clusters."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-access-ssh.html
  - id: ranger
    text: "EMR integrated natively with Apache Ranger from release 5.32.0, but the integration is not supported from release 7.4."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-ranger.html
  - id: app-permissions
    text: "Application processes on EMR nodes assume the EC2 instance profile role to call other AWS services, so a Hive or Spark job that uses DynamoDB needs DynamoDB permissions in that role."
    source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-iam-role-for-ec2.html
cards:
  - id: emr-052
    q: "An Amazon EMR service can create instances, but application processes lack S3 access. Which role normally supplies those application permissions?"
    a: "The EC2 instance-profile role. The EMR service role handles provisioning and service actions."
    facts: [service-roles]
  - id: emr-053
    q: "Two Spark steps on one Amazon EMR cluster need different allowed S3 paths. Which feature separates their resource permissions?"
    a: "Runtime roles per step. Each step uses the permissions of its specified role."
    facts: [runtime-role]
  - id: emr-054
    q: "An Amazon EMR cluster must support per-step runtime roles. Which authorization setting and IAM relationship are required?"
    a: "EnableApplicationScopedIAMRole, instance-profile permission to assume the runtime roles, and runtime-role trust for that profile role."
    facts: [runtime-setup]
  - id: emr-055
    q: "An Amazon EMR step's runtime role lacks S3 permission. Can the step fall back to the broader EC2 instance-profile role?"
    a: "No. A step using a runtime role cannot use the cluster instance profile or Instance Metadata Service for resource access."
    trap: true
    facts: [runtime-role]
  - id: emr-056
    q: "An Amazon EMR cluster encrypts EMRFS objects with SSE-KMS. Does this also encrypt every local disk?"
    a: "No. S3 object encryption and local-disk encryption are separate settings."
    trap: true
    facts: [s3-encryption]
  - id: emr-057
    q: "An Amazon EMR cluster needs security-configuration encryption for its EBS root device as well as attached volumes. Which option fits?"
    a: "Native EBS encryption with KMS. The LUKS option for EBS does not cover the root device."
    facts: [s3-encryption]
  - id: emr-058
    q: "Amazon EMR block public access is enabled. Does that alone guarantee public SSH is blocked?"
    a: "No. Port 22 is a default exception. Inspect and restrict the security-group rules."
    trap: true
    facts: [public-block]
  - id: emr-059
    q: "Amazon EMR Spark queries need Lake Formation row and column permissions. Which cluster integration prerequisites matter?"
    a: "Runtime-role authorization and the Glue Data Catalog, with permissions managed in Lake Formation."
    facts: [lake-formation]
  - id: emr-076
    q: "An Amazon EMR application configuration needs a database password that must not appear in the cluster's configuration output. What should the configuration contain?"
    a: "A Secrets Manager secret ARN. EMR retrieves the value, using permission on the EMR service role."
    facts: [secrets]
  - id: emr-077
    q: "Administrators need a shell on Amazon EMR nodes in private subnets without opening port 22 or keeping SSH keys. Which AWS feature fits?"
    a: "Systems Manager Session Manager, with the nodes set up as managed instances. It needs no inbound ports."
    facts: [session-manager]
  - id: emr-089
    q: "An Amazon EMR cluster runs in a private subnet and moves large amounts of data to and from Amazon S3. Which network choice avoids NAT gateway charges for that traffic?"
    a: "A VPC endpoint for S3. Keep a NAT path only for services that have no VPC endpoint."
    facts: [private-subnet]
  - id: emr-090
    q: "An Amazon EMR cluster was launched without encryption settings. How do you get a cluster that uses them?"
    a: "Create a security configuration and name it in the request for a new cluster. Plan encryption before launch."
    facts: [at-creation]
  - id: emr-091
    q: "A new Amazon EMR 7.4 cluster needs table and column permissions, and the old design used Apache Ranger. What replaces it?"
    a: "AWS Lake Formation with runtime roles. EMR does not support the Ranger integration from release 7.4."
    facts: [ranger, lake-formation]
  - id: emr-092
    q: "Hive on Amazon EMR reads Amazon S3 but gets access denied on an Amazon DynamoDB table. What should change?"
    a: "Add the DynamoDB permissions to the EC2 instance profile role of the cluster. The applications on the nodes use that role."
    facts: [app-permissions]
---
Amazon EMR security combines IAM resource permissions, network controls and encryption. Use a reusable security configuration at cluster creation, then scope each job's resource access with runtime roles where supported.

### How it works

1. Assign the service role for provisioning and the EC2 instance profile for node application access. Custom automatic scaling also uses an Auto Scaling role.
2. Create a security configuration for encryption and authentication. Kerberos can authenticate users and the cluster applications.
3. Enable runtime-role authorization when steps need separate permissions. Configure role assumption and trust, then specify the role for each step.
4. Set S3 and local-disk encryption separately. Select a certificate source for supported in-transit endpoints.
5. Prefer Session Manager to open SSH, and keep passwords in Secrets Manager referenced by ARN in the configuration.
6. Configure managed security groups. Add the service-access group for private subnets and inspect public-port exceptions.
7. For fine-grained data-lake access, integrate runtime roles with Lake Formation and the Glue Data Catalog.

| Control | Purpose |
| --- | --- |
| Service role | Provision resources and perform service actions |
| EC2 instance profile | Give node application processes AWS permissions |
| Runtime role | Scope a specific job or query's access |
| Security group | Control network traffic |
| Kerberos | Authenticate users to cluster applications |
| Session Manager | Shell access without inbound ports |

### Exam cues

- If the question says separate team permissions on a shared cluster, think runtime roles, because each step can have its own allowed resources.
- If the question says encrypt the root device and attached EBS volumes, think native EBS encryption with KMS, because EBS LUKS coverage excludes the root device.
- If the question says row or column access to cataloged lake data, think Lake Formation integration, because runtime roles carry the job's resource identity.
- If the question says an EMR cluster in a private subnet pays high NAT charges, think an S3 VPC endpoint, because S3 traffic then stays off the NAT gateway.
- If the question says Apache Ranger on a current EMR release, think Lake Formation instead, because the Ranger integration ended with release 7.4.

### Remember

- Block public access is enabled by default, with port 22 excepted.
- Private-subnet clusters require a service-access security group.
- In-transit endpoint coverage depends on the release and application. Certificate sources include EMR management, S3 and a custom provider.
- Security configuration and SSH key pair are chosen when the cluster is created.

> **Trap:** A step using a runtime role gets its resource permissions from that role. A broader instance profile does not supply missing permissions to that step.
