---
title: "Registry login and replication basics"
level: associate
order: 45
facts:
  - id: login-user
    text: "Docker signs in to a private Amazon ECR registry with the user name AWS and an authorization token as the password, not with an access key and secret key."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry_auth.html
  - id: token-decode
    text: "ECR GetAuthorizationToken returns a base64-encoded string that is valid for 12 hours and must be decoded before docker login can use it."
    source: https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_GetAuthorizationToken.html
  - id: batch-get-image
    text: "ECR BatchGetImage returns image details with the image manifest, not a Docker archive with the image layers."
    source: https://docs.aws.amazon.com/AmazonECR/latest/APIReference/API_BatchGetImage.html
  - id: replicate-new-only
    text: "ECR replication rules copy content that is pushed or restored after the rule exists to the chosen Regions and accounts; images already in the repository are not copied."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication.html
  - id: replicate-backfill
    text: "ECR replication backfill copies preexisting images to a destination that the current replication rules cover."
    source: https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication-backfill.html
cards:
  - id: ecr-051
    q: "A build script must sign in to a private Amazon ECR registry with Docker. What are the user name and password?"
    a: "The user name is `AWS`. The password is the authorization token, for example from `aws ecr get-login-password`.\nIAM access keys are not Docker credentials."
    facts: [login-user, token-decode]
  - id: ecr-052
    q: "A script passes the raw result of Amazon ECR `GetAuthorizationToken` to `docker login`, and it fails. What is missing?"
    a: "Decoding. The token is a base64-encoded string."
    trap: true
    facts: [token-decode]
  - id: ecr-053
    q: "Does Amazon ECR `BatchGetImage` download an image that Docker can load from a file?"
    a: "No. It returns the image manifest and details.\nUse `docker pull` after signing in to get the image with its layers."
    trap: true
    facts: [batch-get-image]
  - id: ecr-054
    q: "An Amazon ECR replication rule to a second Region was added today, and last month's images are not there. Why, and what copies them?"
    a: "Rules apply to images pushed or restored after they exist.\nRun a replication backfill for the images that were already in the registry."
    trap: true
    facts: [replicate-new-only, replicate-backfill]
---
Two questions about Amazon ECR come up often: how Docker signs in to a private registry, and why an image is missing in another Region. Both have short answers with one trap each.

### How it works

1. Get an authorization token with IAM credentials that allow `ecr:GetAuthorizationToken`.
2. Sign in to the registry with the user name `AWS` and the decoded token.
3. To copy images to other Regions, add a replication rule to the registry. New pushes follow it.
4. Run a backfill once for the images that existed before the rule.

### Exam cues

- If the question says `docker login` to ECR fails with access keys, think an authorization token, because ECR expects the user name `AWS` and a token.
- If the question says older images are missing in the replica Region, think backfill, because the rule covers later pushes.

### Remember

- Token: 12 hours, base64-encoded in the API response.
- Replication rule: images pushed or restored later. Backfill: images from before.

> **Trap:** Turning on replication does not copy the images that are already in the repository.
