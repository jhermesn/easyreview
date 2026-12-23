---
title: Gating on asynchronous scans and exporting findings
level: professional
order: 80
facts:
  - id: gate-completion-event
    text: With enhanced scanning, Amazon Inspector sends an EventBridge event when the initial scan of an image completes, with its finding severity counts.
    source: https://docs.aws.amazon.com/inspector/latest/user/eventbridge-integration.html
  - id: gate-scan-status
    text: An ECR image scan status can be IN_PROGRESS or PENDING as well as COMPLETE, ACTIVE, FAILED or an unsupported or limit state.
    source: https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_ImageScanStatus.html
  - id: gate-pipeline-action
    text: The CodePipeline InspectorScan action can fail the pipeline when findings pass Critical, High, Medium or Low vulnerability thresholds.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-InspectorScan.html
  - id: gate-finding-fields
    text: Inspector findings show severity and whether a known exploit and a fixed package version are available.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-understanding-details.html
  - id: gate-suppression
    text: Inspector suppression rules only hide matching findings; they do not close or remediate them.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-supression-rules.html
  - id: gate-finding-events
    text: Inspector publishes new findings and finding state changes to the default EventBridge event bus on a best-effort basis.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-automating-responses.html
  - id: gate-firehose-target
    text: A Firehose delivery stream is a supported EventBridge rule target.
    source: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-targets.html
  - id: gate-athena
    text: Amazon Athena analyzes data directly in Amazon S3 with standard SQL.
    source: https://docs.aws.amazon.com/athena/latest/ug/what-is.html
  - id: gate-report
    text: Inspector exports CSV or JSON findings reports to Amazon S3, encrypted with a KMS key in the same Region as the bucket.
    source: https://docs.aws.amazon.com/inspector/latest/user/findings-managing-exporting-reports.html
  - id: gate-rescan-window
    text: "Continuous scanning monitors images that were pushed or last in use within the configured durations, or scanned within the re-scan duration, and stops once an image meets none of these."
    source: https://docs.aws.amazon.com/inspector/latest/user/scanning-ecr.html#ecr-scan-behavior
  - id: gate-admission
    text: An EKS admission controller can verify attested CVE scan reports and reject deployments of images that do not meet the policy.
    source: https://docs.aws.amazon.com/eks/latest/best-practices/image-security.html
cards:
  - id: ecr-044
    q: A pipeline pushes an image to an Amazon ECR repository with enhanced scanning and immediately reads finding counts, which show nothing. Why is passing the gate here wrong?
    a: |-
      The scan is asynchronous and may not have finished.
      Wait for the Inspector scan-complete event, or poll the scan status before reading counts.
    trap: true
    facts: [gate-completion-event, gate-scan-status]
  - id: ecr-045
    q: A CodePipeline release must stop before deployment when an image has too many severe vulnerabilities. Which built-in action fits?
    a: |-
      The InspectorScan action with severity thresholds.
      The action fails the pipeline when a threshold is passed.
    facts: [gate-pipeline-action]
  - id: ecr-046
    q: Blocking on every Amazon Inspector High finding stalls releases on problems with no fix. What should the gate policy also weigh?
    a: |-
      Whether a fixed version and a known exploit are available.
      Inspector reports both beside severity.
    facts: [gate-finding-fields]
  - id: ecr-047
    q: A team adds an Amazon Inspector suppression rule for an accepted risk. Is the vulnerability now resolved?
    a: No. A suppression rule only hides the finding; it does not remediate or close it.
    trap: true
    facts: [gate-suppression]
  - id: ecr-048
    q: A new CVE is found in an image that is already running. Can the earlier pipeline gate deal with it?
    a: |-
      No. React to the Inspector finding event with EventBridge: open work, rebuild or roll back.
      A finding does not stop the running container by itself.
    facts: [gate-finding-events]
  - id: ecr-049
    q: A history of Amazon Inspector finding changes must be queryable with SQL over months. What pipeline fits?
    a: |-
      EventBridge rule to Firehose to Amazon S3, queried with Athena.
      A findings report is a one-time export; events record changes as they happen.
    facts: [gate-finding-events, gate-firehose-target, gate-athena]
  - id: ecr-050
    q: An old image in Amazon ECR that nothing runs stopped receiving new Amazon Inspector findings. Is that expected?
    a: |-
      Yes, when it is outside the configured re-scan durations.
      Continuous scanning follows images pushed, used or scanned within those durations.
    facts: [gate-rescan-window]
---
An enhanced scan finishes after the push returns. A release gate therefore waits for a result, and a second control watches the images that are already deployed.

### How it works

1. The pipeline pushes the image, then waits for the Inspector scan-complete event or polls until the scan status is no longer pending.
2. The gate compares findings with thresholds. The InspectorScan action does this inside CodePipeline.
3. The policy weighs severity, exploit availability and fix availability. Suppression rules hide accepted risks and do not fix them.
4. Continuous scanning keeps checking recent and running images. EventBridge rules turn new findings into tickets, rebuilds or rollbacks.
5. For history, send finding events to Firehose and S3, or export a report to S3, and query with Athena.

| Control | When it acts | What it cannot do |
|---|---|---|
| Pipeline gate | Before deployment | See CVEs published later |
| Continuous scanning | After push, for recent images | Stop a running container by itself |
| EKS admission policy | At deployment | Act on pods already admitted |

### Exam cues

- If the question says the gate passes before results exist, think scan-complete event or status polling, because scanning is asynchronous.
- If the question says long-term trend of findings, think EventBridge, Firehose, S3 and Athena, because events keep each change.
- If the question says only approved images may start on the cluster, think admission controller, because it rejects at deployment.

### Remember

- A missing result is not a clean result.
- Suppression hides, it does not remediate.
- Report exports need a KMS key in the bucket Region.

> **Trap:** A passed build gate says nothing about CVEs published next week. Keep continuous scanning on and decide who acts on its findings.
