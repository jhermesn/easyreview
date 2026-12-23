---
title: Automation runbooks and approvals
level: associate
order: 40
facts:
  - id: automation-runbook
    text: Automation runbooks orchestrate maintenance and deployment actions, including calls to AWS
      APIs and actions on managed nodes.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/documents.html#what-are-document-types
  - id: automation-role
    text: AutomationAssumeRole supplies the IAM role used for runbook actions; without a role,
      AWS-ResizeInstance uses the initiating user permissions.
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-aws-resizeinstance.html#automation-aws-resizeinstance
  - id: automation-approve
    text: aws:approve pauses a runbook until designated principals approve or reject the step.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html#automation-action-approve
  - id: automation-timeout
    text: aws:approve defaults to a seven-day timeout.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html#automation-action-approve
  - id: automation-timeout-maximum
    text: aws:approve supports a maximum timeout of 30 days through timeoutSeconds.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html#automation-action-approve
  - id: automation-notification
    text: NotificationArn is optional for aws:approve.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html#automation-action-approve
  - id: automation-notification-prefix
    text: An SNS topic specified for aws:approve must have a name starting with Automation.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html#automation-action-approve
  - id: automation-minimum
    text: MinRequiredApprovals defaults to one.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html#automation-action-approve
  - id: automation-minimum-limit
    text: MinRequiredApprovals cannot exceed the number of designated approvers.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html#automation-action-approve
  - id: automation-approval-scope
    text: aws:approve does not support multi-account and Region automations.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-approve.html#automation-action-approve
  - id: automation-update-ami
    text: AWS-UpdateLinuxAmi updates a source AMI with Linux packages and Amazon software and creates a
      new AMI using a workspace instance.
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-aws-updatelinuxami.html#automation-aws-updatelinuxami
  - id: automation-golden
    text: The golden AMI tutorial patches an AMI and invokes a Lambda function at the end to update a
      Parameter Store value with the new AMI ID.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-tutorial-update-patch-golden-ami.html#automation-tutorial-update-patch-golden-ami
  - id: automation-resize
    text: AWS-ResizeInstance changes the instance type of an EC2 instance.
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-aws-resizeinstance.html#automation-aws-resizeinstance
  - id: automation-rescue
    text: AWSSupport-ExecuteEC2Rescue uses a temporary SSM-enabled helper to diagnose and attempt repair
      of an unreachable instance root volume.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-ec2rescue.html#automation-ec2rescue-how
  - id: automation-rescue-order
    text: EC2Rescue Automation stops and backs up the original instance, attaches its root volume to the
      helper, runs EC2Rescue, reattaches the volume and restarts the original instance.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-ec2rescue.html#automation-ec2rescue
  - id: automation-rescue-encryption
    text: AWSSupport-ExecuteEC2Rescue does not support instances with encrypted root volumes.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-ec2rescue.html#automation-ec2rescue
  - id: automation-windows-rescue
    text: EC2Rescue for Windows can diagnose boot issues and connectivity problems caused by firewall,
      RDP or network interface settings.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Windows-Server-EC2Rescue.html#Windows-Server-EC2Rescue
  - id: automation-signal
    text: SendAutomationSignal supports Approve and Reject signals for an Automation execution.
    source: https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_SendAutomationSignal.html#API_SendAutomationSignal
  - id: automation-image-filters
    text: AWS-UpdateLinuxAmi supports IncludePackages and ExcludePackages to control package updates.
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-aws-updatelinuxami.html#automation-aws-updatelinuxami
  - id: automation-image-scripts
    text: AWS-UpdateLinuxAmi supports PreUpdateScript and PostUpdateScript URLs for scripts before and
      after updates.
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-aws-updatelinuxami.html#automation-aws-updatelinuxami
  - id: term-ami
    text: "AMI: A template used to launch an EC2 instance with its operating system and software."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html#AMIs
  - id: term-root-volume
    text: "Root volume: The storage volume containing the operating system used to boot an instance."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/RootDeviceStorage.html#RootDeviceStorage
  - id: term-golden-ami
    text: An organization-maintained base machine image used for consistent instance launches.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-tutorial-update-patch-golden-ami.html#automation-tutorial-update-patch-golden-ami
  - id: run-command-step
    text: An Automation runbook can run commands on instances as ordered steps with aws:runCommand and stops when a step fails.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-runcommand.html
  - id: status-events
    text: Automation execution status changes are sent to EventBridge, so a rule on Failed or TimedOut can notify an SNS topic.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/monitoring-eventbridge-events.html
  - id: automation-reset-access
    text: "AWSSupport-ResetAccess stops an inaccessible EC2 instance and attaches its root volume to a temporary SSM-enabled helper to restore access; for Linux it injects a new SSH key and stores the private key encrypted in Parameter Store."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-ec2reset.html#automation-ec2reset-how
  - id: automation-troubleshoot-ssh
    text: "The AWSSupport-TroubleshootSSH runbook uses EC2Rescue for Linux to check or repair common SSH connectivity problems; offline repair requires explicit permission and can stop and start the instance."
    source: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-troubleshootssh.html
  - id: windows-run-command-password
    text: "On a Windows EC2 instance managed by Systems Manager, the EC2Rescue Run Command document's ResetAccess action resets the local Administrator password on that instance and saves the random new password in Parameter Store under /EC2Rescue/Password/<instance ID>."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2rw-ssm.html#ec2rw-ssm
  - id: remove-exposed-ssh-key
    text: "To revoke access through a Linux EC2 SSH key, delete its public-key entry from the instance authorized_keys file."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/replacing-key-pair.html
  - id: custom-schema
    text: Automation documents use schemaVersion 0.3, with parameters for inputs and mainSteps for actions.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/documents-schemas-features.html#automation-doc-syntax-examples
  - id: custom-format
    text: Custom Automation runbooks can be authored as JSON or YAML.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-documents.html
  - id: custom-outputs
    text: A runbook step can expose named outputs for later steps to consume as inputs.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-documents.html
  - id: custom-api-action
    text: aws:executeAwsApi invokes most AWS API operations, but excludes operations with streaming inputs or outputs.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-executeAwsApi.html
  - id: custom-script-action
    text: aws:executeScript can contain Python or PowerShell code inside a runbook.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-documents.html
  - id: custom-branch-action
    text: aws:branch selects the next runbook step by testing parameter values or earlier step outputs.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-action-branch.html
  - id: custom-console-start
    text: The Systems Manager Automation console starts a selected runbook with supplied input parameters.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/running-simple-automations.html#simple-console
  - id: custom-cli-start
    text: The CLI start-automation-execution command starts a runbook with its parameters.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/running-simple-automations.html#simple-cli
  - id: custom-sdk-start
    text: SDK callers start runbooks with the StartAutomationExecution API.
    source: https://docs.aws.amazon.com/systems-manager/latest/APIReference/API_StartAutomationExecution.html
  - id: custom-event-start
    text: EventBridge can start Automation by targeting a runbook, either when a rule matches an event or on a schedule.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/running-automations-event-bridge.html
  - id: custom-assume-role
    text: A custom runbook's assumeRole field selects its execution role and can reference an input parameter.
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/documents-schemas-features.html#automation-doc-syntax-examples
  - id: automation-shared-document
    text: "A Systems Manager document can be shared with other AWS accounts, within the Region where it lives."
    source: https://docs.aws.amazon.com/systems-manager/latest/userguide/documents-ssm-sharing.html
  - id: automation-quotas
    text: "Systems Manager Automation has quotas for concurrent executions and execution duration."
    source: https://docs.aws.amazon.com/general/latest/gr/ssm.html#automation
  - id: ec2rescue-log-collection
    text: "EC2Rescue for Windows Server can collect operating system logs for troubleshooting."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Windows-Server-EC2Rescue.html
diagrams:
  - id: ssm-approval-flow
    title: An approval step gates later runbook actions
    width: 940
    height: 190
    nodes:
      - id: n0
        label: Automation
        sub: start runbook
        icon: res-systems-manager-automation
        tone: mgmt
        x: 25
        y: 45
        w: 270
        h: 86
      - id: n1
        label: Approvers
        sub: approve or reject
        icon: res-users
        tone: user
        x: 335
        y: 45
        w: 270
        h: 86
      - id: n2
        label: Automation
        sub: continue if approved
        icon: res-systems-manager-automation
        tone: mgmt
        x: 645
        y: 45
        w: 270
        h: 86
    edges:
      - from: n0
        to: n1
        step: 1
      - from: n1
        to: n2
        step: 2
    steps:
      - The runbook pauses at aws:approve for designated principals.
      - The runbook resumes after the required approval count is reached.
  - id: ssm-rescue-volume
    title: EC2Rescue repairs the root volume through a helper
    width: 940
    height: 190
    nodes:
      - id: n0
        label: Original instance
        sub: stop and back up
        icon: res-ec2-instance
        tone: compute
        x: 25
        y: 45
        w: 270
        h: 86
      - id: n1
        label: Helper instance
        sub: repair attached volume
        icon: res-ec2-instance
        tone: compute
        x: 335
        y: 45
        w: 270
        h: 86
      - id: n2
        label: Original instance
        sub: reattach and restart
        icon: res-ec2-instance
        tone: compute
        x: 645
        y: 45
        w: 270
        h: 86
    edges:
      - from: n0
        to: n1
        step: 1
      - from: n1
        to: n2
        step: 2
    steps:
      - Automation stops and backs up the original instance, then attaches its root volume to the
        managed helper.
      - After EC2Rescue attempts repair, Automation returns the root volume and restarts the
        original instance.
cards:
  - id: systems-manager-001
    q: What does the Systems Manager AWS-UpdateLinuxAmi Automation runbook do?
    a: It uses a source AMI and workspace instance to create a new AMI with Linux package and Amazon
      software updates.
    facts:
      - automation-update-ami
  - id: systems-manager-016
    q: A team needs Systems Manager to coordinate AWS resource changes and pause for a manager before
      continuing. Which document type fits?
    a: An Automation runbook with an aws:approve step. A runbook coordinates maintenance actions and
      pauses for designated approvers.
    facts:
      - automation-runbook
      - automation-approve
  - id: systems-manager-017
    q: How does a Systems Manager Automation runbook wait for human approval?
    a: Use aws:approve with designated approvers. The timeout defaults to seven days and can be up to 30
      days. An optional SNS notification topic must have a name starting with Automation.
    facts:
      - automation-approve
      - automation-timeout
      - automation-timeout-maximum
      - automation-notification
      - automation-notification-prefix
  - id: systems-manager-046
    q: A Systems Manager Automation runbook should perform EC2 instance-type changes under a service
      role. Which input and runbook fit?
    a: Set AutomationAssumeRole on AWS-ResizeInstance. The runbook uses that role for actions; without
      it, the runbook uses the initiating user permissions.
    facts:
      - automation-role
      - automation-resize
  - id: systems-manager-047
    q: A team uses Systems Manager Automation to patch its golden AMI and publish the resulting AMI ID
      for consumers. How can it do that?
    a: Build the patched AMI and invoke a Lambda function at the end to update a Parameter Store value
      with the new AMI ID, as in the AWS golden AMI tutorial.
    facts:
      - automation-golden
  - id: systems-manager-048
    q: An EC2 instance is unreachable after operating-system changes. Which Systems Manager Automation
      can attempt offline repair?
    a: AWSSupport-ExecuteEC2Rescue. It stops and backs up the instance, repairs its root volume through
      a temporary managed helper, then restores and restarts it. Encrypted root volumes are
      unsupported.
    facts:
      - automation-rescue
      - automation-rescue-order
      - automation-rescue-encryption
  - id: systems-manager-049
    q: Can a Systems Manager aws:approve step be placed directly in a multi-account and Region
      Automation?
    a: No. The aws:approve action does not support that execution mode.
    trap: true
    facts:
      - automation-approval-scope
  - id: systems-manager-087
    q: A Windows EC2 instance cannot boot or accept RDP after firewall or network changes. Which Systems
      Manager workflow can attempt offline recovery?
    a: Use AWSSupport-ExecuteEC2Rescue to run repair through a temporary managed helper. EC2Rescue for
      Windows can diagnose boot, firewall, RDP and network-interface issues; the Automation does not
      support encrypted root volumes.
    facts:
      - automation-rescue
      - automation-rescue-order
      - automation-windows-rescue
      - automation-rescue-encryption
  - id: systems-manager-109
    q: An operations team needs scripts on instances to run in a fixed order, stop on failure, and alert by email if a run fails, without custom code. What fits?
    a: A Systems Manager Automation runbook with aws:runCommand steps, plus an EventBridge rule on Failed executions that notifies SNS.
    facts: [run-command-step, status-events]
  - id: systems-manager-133
    q: "A Linux EC2 instance has an unusable SSH key and cannot receive commands through SSM Agent. Which AWS Systems Manager runbook can recover access?"
    a: "Use `AWSSupport-ResetAccess`. It stops the instance and repairs the root volume through a temporary managed helper, then stores the new Linux private key encrypted in Parameter Store."
    facts: [automation-reset-access]
  - id: systems-manager-134
    q: "A Linux Amazon EC2 instance has SSH connectivity problems. Which AWS Systems Manager runbook can check or repair them, and what must be considered before offline repair?"
    a: "Use `AWSSupport-TroubleshootSSH`. It runs EC2Rescue for Linux; offline repair must be explicitly allowed and can stop and start the instance."
    facts: [automation-troubleshoot-ssh]
  - id: systems-manager-137
    q: "A Windows EC2 instance is managed by Systems Manager and its local Administrator password is lost. How can an administrator reset it on the instance through Run Command, and where is the new password?"
    a: "Run the EC2Rescue Run Command document with the ResetAccess action. The new random password is stored in Parameter Store under /EC2Rescue/Password/<instance ID>."
    facts: [windows-run-command-password]
  - id: systems-manager-138
    q: "A Linux EC2 SSH key is exposed. After Systems Manager AWSSupport-ResetAccess generates a replacement key, what must responders do to revoke the old key?"
    a: "Delete the old public key from authorized_keys on the instance. Generating a replacement key does not by itself establish that the old key has been removed."
    facts: [automation-reset-access, remove-exposed-ssh-key]
  - id: systems-manager-139
    q: A custom Systems Manager Automation needs an AWS API call, embedded Python, and a conditional next step. Which actions fit?
    a: Use aws:executeAwsApi, aws:executeScript, and aws:branch, respectively. Pass named outputs between steps.
    facts: [custom-api-action, custom-script-action, custom-branch-action, custom-outputs]
  - id: systems-manager-140
    q: How should a custom Systems Manager Automation declare inputs, actions, and an AutomationAssumeRole parameter?
    a: Use schemaVersion 0.3, parameters, and mainSteps. Reference AutomationAssumeRole from the top-level assumeRole field.
    facts: [custom-schema, custom-assume-role]
  - id: systems-manager-141
    q: A Systems Manager Automation must run after an AWS event or from application code. How can each caller start it?
    a: Target the runbook with an EventBridge rule; application code calls StartAutomationExecution. Operators can also use the console or CLI.
    facts: [custom-event-start, custom-sdk-start, custom-console-start, custom-cli-start]
  - id: systems-manager-146
    q: "Can an AWS Systems Manager document be shared with another AWS account?"
    a: "Yes. Share it with accounts in the same Region, for example using AWS Resource Access Manager."
    facts: [automation-shared-document]
  - id: systems-manager-147
    q: "What should operators check when many AWS Systems Manager Automation executions run together or for a long time?"
    a: "Check the Automation concurrency and execution duration quotas."
    facts: [automation-quotas]
  - id: systems-manager-156
    q: "A Systems Manager Automation runbook must run every night to stop idle resources, with no server and no script to host. What can start it?"
    a: "An EventBridge schedule with the runbook as its target.\nEventBridge can also start a runbook when an AWS event occurs."
    facts: [custom-event-start]
---
Systems Manager Automation runs a runbook, an ordered set of maintenance or deployment actions. It can coordinate AWS resource operations and pause for a person to approve a step.

### How it works

1. Choose the runbook and its inputs. `AutomationAssumeRole` is the IAM role whose permissions the runbook uses; `AWS-ResizeInstance` uses the initiating user permissions if that role is omitted.
2. Add `aws:approve` before the action that needs approval. Specify approvers and the required approval count. If sending SNS notifications, use a topic whose name starts with `Automation`. Approve or reject in the console or with `SendAutomationSignal`.
3. Use a runbook suited to the task. `AWS-UpdateLinuxAmi` produces a patched Amazon Machine Image (AMI), the template used to launch an instance. `IncludePackages` and `ExcludePackages` control package selection; `PreUpdateScript` and `PostUpdateScript` add scripts around the update. A golden AMI is the organization's maintained base image. The AWS tutorial invokes Lambda afterward to publish the new image ID in Parameter Store.
4. For an unreachable instance, `AWSSupport-ExecuteEC2Rescue` stops and backs it up, attaches its root volume, the disk used to boot the operating system, to a temporary managed helper, attempts repairs, then restores the volume and restarts the original instance.
5. For Linux SSH connectivity problems, `AWSSupport-TroubleshootSSH` uses EC2Rescue to check or repair common causes. Allow offline remediation explicitly when needed; it can stop and start the instance.

For lost Windows administrator access or Linux SSH keys, `AWSSupport-ResetAccess` also works through a temporary managed helper and stops the original instance. Linux recovery injects a new SSH key and stores its private key encrypted in Parameter Store; the repair command runs on the helper.

### Exam cues

- If the question says reuse a Systems Manager document across accounts, think document sharing, because accounts in the same Region can receive it.
- If the question says diagnose a Windows EC2 instance using collected logs, think EC2Rescue for Windows Server, because it collects logs for troubleshooting.
- If the question says many or long-running Automation executions, think service quotas, because both concurrency and duration are limited.
- If the question says author a custom Systems Manager workflow, think JSON or YAML with schema `0.3`, `parameters`, and `mainSteps`, because Automation has its own document schema. Bind `AutomationAssumeRole` through `assumeRole` for role-based execution.
- If the question says combine API calls, embedded code, node commands, and conditions, think `aws:executeAwsApi`, `aws:executeScript`, `aws:runCommand`, and `aws:branch`, because each action handles a different step. Named outputs carry results forward.
- If the question says start a runbook after an event, think an EventBridge target, because a matching rule or a schedule can initiate Automation. Manual callers use the console or CLI; SDK callers use `StartAutomationExecution`.
- If the question says diagnose or repair Linux SSH access through a runbook, think `AWSSupport-TroubleshootSSH`, because it runs EC2Rescue for Linux.
- If the question says change an EC2 instance type with a reusable workflow, think `AWS-ResizeInstance`, because the runbook performs that change.
- If the question says publish the new golden AMI ID, think Automation followed by a Parameter Store update, because the AWS tutorial connects those steps with Lambda.
- If the question says Windows boot or firewall settings prevent access, think EC2Rescue, because it can inspect boot and connectivity issues through a helper.

### Remember

- Approval timeout: seven days by default, up to 30 days with `timeoutSeconds`.
- `MinRequiredApprovals` defaults to one.
- `NotificationArn` is optional; a supplied SNS topic name must start with `Automation`.
- `aws:approve` does not support multi-account and Region automations.
- `AWSSupport-ExecuteEC2Rescue` does not support encrypted root volumes.

> **Trap:** A seven-day approval timeout is the default, not an unchangeable maximum.

> **Trap:** An unreachable target can be repaired through a separate managed helper; the rescue runbook does not depend on running the repair command inside the unreachable operating system.
