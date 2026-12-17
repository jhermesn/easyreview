---
title: IAM trust, profiles, and policy details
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
IAM policies and EC2 roles have details that affect who can assume a role, how its permissions reach an instance, and which AMIs an account can launch.

### How it works

1. Add the `aws:PrincipalOrgID` condition key to a role trust policy to restrict assumption to principals from a specified AWS Organization.
2. Connect an EC2 role through an instance profile. The console creates a profile with the same name as the role; CLI and API users create the profile separately.
3. Removing a role from an instance profile can take up to an hour to apply. AWS recommends replacing the instance's profile to change its permissions.
4. Use `Sid` as an optional identifier for a policy statement.
5. Scope `ec2:RunInstances` permissions to image ARNs or use conditions such as `ec2:Owner` to restrict AMI selection.

### Exam cues

- If the question says a role should trust principals across one AWS Organization without listing account IDs, think `aws:PrincipalOrgID` in the trust policy, because it restricts assumption to principals from that organization.
- If the question says an EC2 role is configured in the console versus through the CLI or API, think automatic profile creation only in the console, because CLI and API users create the profile separately.
- If the question says an EC2 instance still has old permissions after a role was removed from its profile, think up to an hour for the change to apply, because AWS recommends replacing the profile to change permissions.
- If the question asks what `Sid` does in a policy, think optional statement identifier.
- If the question says EC2 launches must use approved machine images, think `ec2:RunInstances` resource permissions on image ARNs or conditions such as `ec2:Owner`, because they restrict AMI selection.

### Remember

- The console creates an instance profile with the same name as an EC2 role; CLI and API users create it separately.
- Removing a role from an instance profile can take up to an hour to apply.
- `Sid` is optional.

> **Trap:** Removing a role from an instance profile is not an immediate way to change instance permissions. The change can take up to an hour, so AWS recommends replacing the profile.
