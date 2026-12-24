---
title: Studio, domains and notebook instances
level: associate
order: 115
facts:
  - id: studio
    text: "Amazon SageMaker Studio is the web-based experience for ML workflows. It offers IDEs such as JupyterLab and Code Editor, and gives access to jobs and endpoints in one interface."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/studio-updated.html
  - id: domain
    text: "A SageMaker AI domain consists of an associated Amazon EFS volume, a list of authorized users, and security, application, policy and VPC configurations. An account can have several domains."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sm-domain.html
  - id: profile
    text: "A user profile represents a single user within a SageMaker AI domain. It is created when that user onboards to the domain."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/sm-domain.html
  - id: private-space
    text: "A private space in SageMaker Studio belongs to one user of the domain and cannot be shared with other users."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/studio-updated-spaces.html
  - id: shared-space
    text: "A shared space has a shared JupyterLab application and a shared directory. Every user profile in the domain can access it, and several users can edit the same notebook in real time."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/domain-space.html
  - id: shared-settings
    text: "A shared space uses the VPC settings of its domain, and the resources created in it are tagged automatically with the domain and the space, which helps to track costs."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/domain-space.html
  - id: space-storage
    text: "Each JupyterLab or Code Editor space has its own Amazon EBS volume, while Studio Classic uses the shared Amazon EFS volume of the domain."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/studio-updated-spaces.html
  - id: notebook
    text: "A SageMaker notebook instance is an ML compute instance that runs Jupyter Notebook, with the SageMaker Python SDK, Boto3 and deep learning libraries preinstalled. Its notebooks can prepare data, train models and deploy them to SageMaker hosting."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/nbi.html
  - id: stop
    text: "Stopping a notebook instance ends the charge for its ML compute instance and preserves its ML storage volume, which is attached again when the notebook instance starts."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_StopNotebookInstance.html
  - id: persist
    text: "Libraries and system settings saved outside /home/ec2-user/SageMaker are lost when a notebook instance stops. AWS suggests a lifecycle configuration to automate such customizations."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/encryption-at-rest-nbi.html
  - id: single-user
    text: "A notebook instance suits one individual user best, and that user has root access to install packages."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/appendix-notebook-and-internet-access.html#appendix-notebook-and-single-user
cards:
  - id: sagemaker-ai-119
    q: "Several people must edit the same notebook at the same time in Amazon SageMaker Studio. What do they use?"
    a: "A **shared space** in their domain.\nIt gives all user profiles one application and one directory. A private space belongs to one user."
    facts: [shared-space, private-space]
  - id: sagemaker-ai-120
    q: "What is the difference between a SageMaker AI domain and a user profile?"
    a: "The **domain** is the environment: users, an EFS volume, and security and VPC settings.\nA **user profile** is one person inside it."
    facts: [domain, profile]
  - id: sagemaker-ai-121
    q: "A SageMaker notebook instance is needed only during working hours. How do you stop paying for its compute without losing the notebooks?"
    a: "**Stop** the instance.\nThe compute charge ends and the ML storage volume is kept for the next start."
    facts: [stop]
  - id: sagemaker-ai-122
    q: "Packages installed on a SageMaker notebook instance disappear after each stop and start. What fixes this?"
    a: "A **lifecycle configuration** that installs them automatically.\nOnly content in `/home/ec2-user/SageMaker` survives a stop."
    trap: true
    facts: [persist, stop]
  - id: sagemaker-ai-123
    q: "One team member needs a managed Jupyter machine, and another team needs shared notebooks and one view of jobs and endpoints. Which SageMaker AI options fit?"
    a: "A **notebook instance** for the individual, and **Studio** in a domain with a shared space for the team."
    facts: [notebook, single-user, studio, shared-space]
  - id: sagemaker-ai-124
    q: "Costs of joint work in a SageMaker AI shared space must be tracked without asking users to tag resources. Is that possible?"
    a: "Yes. Resources created in a shared space get **domain and space tags automatically**."
    facts: [shared-settings]
---
SageMaker AI gives data scientists two places to write code: Studio, which belongs to a domain with many users, and the notebook instance, a single managed Jupyter machine.

### How it works

1. An administrator creates a domain with its storage, permissions and network settings.
2. Each person gets a user profile and works in private spaces.
3. A shared space gives the whole domain a common application and directory.
4. From the notebook, code prepares data, trains models and deploys them.

| | Studio in a domain | Notebook instance |
|---|---|---|
| Made for | Teams with user profiles | An individual user |
| Tools | JupyterLab, Code Editor, view of jobs and endpoints | Jupyter |
| Joint editing | Shared space | Not designed for it |
| Storage | EBS volume per space, EFS volume for the domain | ML storage volume |

### Exam cues

- If the question says edit notebooks together, think a shared space, because every user profile in the domain can open it.
- If the question says one web interface for notebooks, jobs and endpoints, think Studio.
- If the question says an idle notebook instance costs money, think stop it, because the storage volume is preserved.
- If the question says install the same packages at every start, think a lifecycle configuration.

### Remember

- Domain: EFS volume, users, security and VPC settings.
- User profile: one person. Private space: one user. Shared space: the whole domain.
- What a notebook instance keeps after a stop: `/home/ec2-user/SageMaker`.

> **Trap:** A shared space is open to every user profile in its domain. It is not a way to separate two teams.
