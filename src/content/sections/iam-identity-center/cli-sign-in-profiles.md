---
title: CLI sign-in with sso-session profiles
level: associate
order: 15
facts:
  - id: session-section
    text: An sso-session section in the AWS config file holds the start URL and Region of IAM Identity Center, and a profile refers to it with sso_session plus an account ID and a role name.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html
  - id: shared-session
    text: Several AWS CLI profiles can refer to the same sso-session, so one sign-in serves several accounts and roles.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html
  - id: token-refresh
    text: The sso-session configuration supports automated token refresh.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html
  - id: legacy-profile
    text: The legacy configuration puts sso_start_url and sso_region directly in the profile and does not support automated token refresh; AWS recommends the sso-session form.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html
  - id: configure-wizard
    text: The command aws configure sso creates the sso-session section and the profile.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html
  - id: token-cache
    text: The AWS CLI keeps the IAM Identity Center sign-in token in a cache file under the sso/cache folder, named after the session.
    source: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html
cards:
  - id: iam-identity-center-051
    q: A developer works in five AWS accounts and signs in through IAM Identity Center for each AWS CLI profile. How can one sign-in serve all five?
    a: "Let every profile refer to the same `sso-session` section.\nEach profile keeps its own account ID and role name."
    facts: [session-section, shared-session]
  - id: iam-identity-center-052
    q: AWS CLI sessions through IAM Identity Center end without a refresh. The profile contains `sso_start_url` directly. What should change?
    a: "Move to an `sso-session` section.\nThe legacy form does not support automated token refresh."
    trap: true
    facts: [legacy-profile, token-refresh]
  - id: iam-identity-center-053
    q: Which AWS CLI command creates an IAM Identity Center profile with a session section step by step?
    a: "`aws configure sso`."
    facts: [configure-wizard]
  - id: iam-identity-center-054
    q: In an AWS CLI config file with IAM Identity Center, which values belong to the profile and which to the `sso-session`?
    a: "Profile: account ID, role name and default Region.\n`sso-session`: start URL and IAM Identity Center Region."
    facts: [session-section]
  - id: iam-identity-center-056
    q: Where does the AWS CLI keep the token after an IAM Identity Center sign-in with an `sso-session`?
    a: "In a cache file named after the session, in the `sso/cache` folder."
    facts: [token-cache]
---
The AWS CLI can sign in through IAM Identity Center and get temporary credentials for a role, so developers need no long-term access keys. One sign-in session in the config file can serve many profiles.

### How it works

1. Run `aws configure sso` and give the session a name. The command writes the `sso-session` section and the first profile.
2. Add more profiles that name the same session, each with its own account ID and role name.
3. Sign in once. The CLI caches the token, refreshes it and gets temporary credentials for the role of the chosen profile.

### Exam cues

- If the question says one sign-in for many CLI profiles, think a shared `sso-session`, because profiles refer to it by name.
- If the question says tokens are not refreshed, think the legacy profile form, because only the session form supports it.

### Remember

- Profile: account and role. Session: start URL and Region.
- `aws configure sso` writes both parts.

> **Trap:** A profile with `sso_start_url` works, so it looks current. It is the legacy form and has no automated token refresh.
