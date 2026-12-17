---
title: "PLACEHOLDER iam/design-details-3"
level: associate
order: 190
facts:
  - id: principal-org-id
    text: A role trust policy can use the aws:PrincipalOrgID condition key to restrict assumption to principals from a specified AWS Organization.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html#condition-keys-principalorgid
  - id: profile-creation
    text: The console creates an instance profile with the same name for an EC2 role; CLI and API users create the
      profile separately.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html#id_roles_use_switch-role-ec2_instance-profiles
  - id: profile-remove-delay
    text: Removing a role from an instance profile can take up to an hour to apply, so AWS recommends replacing the instance's profile to change its permissions.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2_instance-profiles.html#instance-profiles-manage-console
  - id: sid-identifier
    text: "In an IAM policy, Sid is an optional identifier for a statement."
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html
  - id: launch-ami
    text: ec2:RunInstances supports resource permissions on image ARNs and conditions such as ec2:Owner to
      restrict AMI selection.
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-policies-ec2-console.html#ex-launch-wizard
cards:
  - id: iam-156
    q: How can an IAM role trust policy allow assumption by any account in a specific AWS Organization without listing every account ID?
    a: Require the `aws:PrincipalOrgID` condition key matching the organization ID in the role trust policy.
    facts: [principal-org-id]
  - id: iam-125
    q: "How is an IAM instance profile created when an EC2 role is configured in the console versus the CLI or API?"
    a: "The console creates a profile with the same name; CLI and API users create it separately."
    facts: [profile-creation]
  - id: iam-147
    q: An administrator removed a role from an EC2 instance profile, but the instance still retains the old permissions. Why, and what does AWS recommend instead?
    a: Removing a role from an instance profile can take up to an hour to apply. To change an instance's permissions, replace its instance profile.
    trap: true
    facts: [profile-remove-delay]

  - id: iam-136
    q: "What does Sid identify in an IAM policy statement?"
    a: "It is an optional identifier for the statement."
    facts: [sid-identifier]
  - id: iam-036
    q: A team permits EC2 launches but wants to restrict the machine images developers use. What IAM mechanism
      applies?
    a: Scope ec2:RunInstances permissions to approved image ARNs, or use supported conditions such as ec2:Owner.
      An AMI is the image used to launch an instance.
    facts:
      - launch-ami
revised:
  - date: 2026-11-23
    note: The role chaining card now tests instance profile creation.
    cards: [iam-125]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
