---
title: Exposed keys and account compromise
level: associate
order: 20
facts:
  - id: deactivate-first
    text: Any call with a deactivated IAM access key fails, so deactivate an exposed key first; you can activate it again if an application breaks.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html
  - id: replace-key
    text: To replace an access key, create a second key, update the applications that use the old one, deactivate the old key, confirm that nothing needs it and then delete it.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html
  - id: trace-key
    text: CloudTrail event history can be filtered by AWS access key, which shows the management events signed with that key.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html
  - id: trace-by-region
    text: One CloudTrail event history search covers a single account and a single Region for the past 90 days, so repeat it in every Region.
    source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html
  - id: check-bill
    text: After a suspected compromise, review the bill, Cost Explorer or a cost and usage report for unexpected services and charges.
    source: https://aws.amazon.com/premiumsupport/knowledge-center/potential-account-compromise/
  - id: check-all-regions
    text: Look for resources that you do not recognize in all AWS Regions, including Regions you never used, and delete them; back up what the investigation needs first.
    source: https://aws.amazon.com/premiumsupport/knowledge-center/potential-account-compromise/
  - id: git-secrets
    text: The open source tool git-secrets scans commits and commit messages and rejects a commit that matches a prohibited pattern, such as an access key.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/scan-git-repositories-for-sensitive-information-and-security-issues-by-using-git-secrets.html
cards:
  - id: incident-response-015
    q: An IAM access key was published by mistake. Why deactivate it before you delete it?
    a: "Deactivation stops all calls with the key at once and can be undone if an application still needs it."
    facts: [deactivate-first, replace-key]
  - id: incident-response-016
    q: In which order do you replace an exposed IAM access key that applications still use?
    a: "Stop the exposed key, create a new one, update the applications, then delete the old key.\nFor a planned change with no exposure, the new key comes first."
    facts: [deactivate-first, replace-key]
  - id: incident-response-017
    q: How can responders list what an exposed IAM access key did in an AWS account?
    a: "Filter AWS CloudTrail event history by the access key ID, in every Region.\nOne search covers one Region."
    facts: [trace-key, trace-by-region]
  - id: incident-response-018
    q: An account that works only in one Region had a key exposed, and the CloudTrail event history of that Region looks normal. Is the investigation complete?
    a: "No. Check the other Regions too.\nResources can be created in a Region that the account never used."
    trap: true
    facts: [trace-by-region, check-all-regions]
  - id: incident-response-019
    q: Which account data can point to unauthorized resources before you know which service was abused?
    a: "The billing data.\nUnexpected services and charges in Cost Explorer or the bill show where to look."
    facts: [check-bill]
  - id: incident-response-020
    q: Does scanning a Git repository for secrets find out whether a leaked AWS key was used?
    a: "No. A scanner such as git-secrets blocks secrets from entering the repository.\nCloudTrail and the bill show what a leaked key did."
    trap: true
    facts: [git-secrets, trace-key, check-bill]
  - id: incident-response-021
    q: Responders find unknown EC2 instances after an account compromise. Should they delete them at once?
    a: Back up what the investigation needs first, then delete them.
    facts: [check-all-regions]
---
An exposed IAM access key lets anyone act as its user from anywhere. The response has two parts: stop the key, then find out what was done with it. Attackers often work in Regions that the account does not normally use, so the search has to cover all of them.

### How it works

1. Deactivate the exposed key. Every call that uses it now fails.
2. Create a replacement and update the applications that depended on the old key. Delete the old key when nothing needs it.
3. Filter CloudTrail event history by the access key ID to see what it did. Repeat the search in each Region.
4. Check the bill and Cost Explorer for services that you do not use, and look for unknown resources in all Regions.
5. Back up evidence, then delete the unauthorized resources.
6. Prevent the next leak: scan commits with a tool such as git-secrets before they reach a shared repository.

### Exam cues

- If the question says an access key is public, think deactivate the key first, because it stops the abuse and can be undone.
- If the question says what did the key do, think CloudTrail filtered by access key in every Region, because each search covers one Region.
- If the question says find abuse in services that nobody uses, think billing data, because unauthorized resources cause charges.
- If the question says stop secrets before code is shared, think git-secrets, because it rejects the commit.

### Remember

- CloudTrail event history: 90 days, one account and one Region per search.
- A deactivated key can be activated again.

> **Trap:** Deactivating the key does not remove what an attacker created with it. Search for unknown users, keys and resources.
