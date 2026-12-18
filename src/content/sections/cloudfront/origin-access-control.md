---
title: Origin access control
level: associate
order: 30
facts:
  - id: oac-regions
    text: OAC supports S3 buckets in all AWS Regions.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#private-content-restricting-access-to-s3
  - id: oac-sse-kms
    text: OAC supports S3 objects encrypted with SSE-KMS.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#private-content-restricting-access-to-s3
  - id: oac-write
    text: OAC supports PUT and DELETE requests to S3.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#private-content-restricting-access-to-s3
  - id: oac-recommended
    text: AWS recommends OAC over legacy origin access identity (OAI) for S3 origins.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#private-content-restricting-access-to-s3
  - id: oac-website
    text: An S3 website endpoint is a custom origin and supports neither OAC nor OAI.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-prerequisites-s3
  - id: oac-owner
    text: For S3 with OAC, use Bucket owner enforced Object Ownership; if ACLs are required, use Bucket owner
      preferred.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#private-content-restricting-access-to-s3
  - id: oac-read
    text: OAC does not grant S3 permissions by itself; a read-only bucket policy must allow
      s3:GetObject for the CloudFront service principal, scoped to the distribution.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-permission-to-access-s3
  - id: oac-signature
    text: OAC signs origin requests using Signature Version 4 (sigv4).
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#create-oac-s3
  - id: oac-always
    text: The recommended Sign requests option, API value always, signs every origin request.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-prerequisites-s3
  - id: oac-https
    text: With OAC set to always sign, CloudFront always uses HTTPS to S3.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-prerequisites-s3
  - id: oac-never
    text: The Do not sign requests option, API value never, disables signing for origins sharing the OAC.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-advanced-settings-s3
  - id: oac-no-override
    text: Do not override authorization header, API value no-override, preserves viewer Authorization when
      supplied and otherwise signs the request.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-advanced-settings-s3
  - id: oac-auth-forward
    text: With no-override, add Authorization to the cache policy of relevant S3 behaviors to pass the viewer
      header through.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-advanced-settings-s3
  - id: oac-kms
    text: "For S3 objects encrypted with SSE-KMS, the KMS key policy grants the CloudFront service principal access for the distribution; scope AWS:SourceArn to the distribution ARN."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-permissions-sse-kms
  - id: oac-migrate-both
    text: Before migrating from OAI to OAC, update the bucket policy to allow both the OAI and the distribution
      using OAC.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#migrate-from-oai-to-oac
  - id: oac-migrate-remove
    text: After switching the distribution to OAC and waiting for full deployment, remove the old OAI bucket
      policy grant.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#migrate-from-oai-to-oac
  - id: oac-arn
    text: An Amazon Resource Name (ARN) uniquely identifies an AWS resource.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html#reference-arns
  - id: oac-ownership-definition
    text: S3 Object Ownership controls ownership of uploaded objects and enables or disables access control lists.
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html#about-object-ownership
  - id: managed-prefix-list
    text: "The CloudFront managed prefix list holds the IP ranges of CloudFront origin-facing servers; referencing it in a security group lets only CloudFront reach an origin such as an ALB or EC2 instance."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/LocationsOfEdgeServers.html#managed-prefix-list
  - id: oac-lambda-url
    text: "Origin access control can also restrict access to a Lambda function URL origin, so only CloudFront can invoke the URL."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-lambda.html
  - id: vpc-origins
    text: "CloudFront VPC origins reach supported Application Load Balancers, Network Load Balancers and EC2 instances in private subnets without giving those origins public access."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-vpc-origins.html#origin-resources
  - id: custom-origin-header
    text: An internet-facing ALB origin can check a custom CloudFront header and reject requests without the expected value.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/restrict-access-to-load-balancer.html
  - id: custom-header-disclosure
    text: A client that learns the custom header name and value can send them directly to an internet-facing ALB origin.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/restrict-access-to-load-balancer.html
  - id: viewer-signed-access
    text: CloudFront signed URLs and signed cookies control viewer access to private content.
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-choosing-signed-urls-cookies.html
  - id: oai-bucket-principal
    text: "An S3 bucket policy grants a legacy CloudFront OAI access by naming the OAI ARN, including its identity ID, as Principal."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#private-content-updating-s3-bucket-policies-principal
  - id: distribution-propagation
    text: "Attaching OAC deploys the distribution configuration to all CloudFront edge locations; each location signs origin requests after receiving the new configuration."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#create-oac-s3
diagrams:
  - id: cloudfront-oac-private-origin
    title: CloudFront signs requests to a private S3 origin
    width: 1020
    height: 200
    nodes:
      - id: viewer
        label: Viewer
        icon: res-client
        x: 30
        y: 70
        w: 140
        h: 72
        tone: user
        info: Requests content through CloudFront.
      - id: edge
        label: CloudFront
        icon: cloudfront
        x: 420
        y: 63
        w: 160
        h: 86
        tone: network
        sub: "OAC: always"
        info: Signs S3 requests with Signature Version 4 and uses HTTPS.
      - id: bucket
        label: Private S3
        icon: simple-storage-service
        x: 830
        y: 63
        w: 160
        h: 86
        tone: storage
        sub: bucket origin
        info: The bucket policy permits the CloudFront service principal for the distribution ARN.
    edges:
      - from: viewer
        to: edge
        step: 1
        label: request
      - from: edge
        to: bucket
        step: 2
        label: signed HTTPS
    steps:
      - The viewer requests content through the distribution.
      - When CloudFront requests the object from S3, OAC signs the request; the bucket policy grants the
        distribution access.
cards:
  - id: cloudfront-093
    q: Why is a custom CloudFront origin header alone insufficient if its name and value are disclosed?
    a: A client can send the same header directly to the internet-facing ALB. Restrict origin network access as well.
    facts: [custom-origin-header, custom-header-disclosure, managed-prefix-list]
  - id: cloudfront-094
    q: Which CloudFront features restrict viewer access to private content?
    a: Use signed URLs or signed cookies to control viewer access.
    facts: [viewer-signed-access]
  - id: cloudfront-054
    q: "An internal ALB in private subnets must serve users through CloudFront without any public endpoint of its own. What does CloudFront offer?"
    a: "A VPC origin. CloudFront reaches ALBs, NLBs and EC2 instances in private subnets over a private connection and becomes the only way in."
    facts: [vpc-origins]
  - id: cloudfront-010
    q: Why does AWS recommend CloudFront OAC over legacy OAI for S3 origins?
    a: OAC supports all S3 Regions, SSE-KMS objects, and PUT and DELETE requests. SSE-KMS also needs a KMS key
      policy allowing the distribution to use the key.
    trap: true
    facts:
      - oac-regions
      - oac-sse-kms
      - oac-write
      - oac-recommended
      - oac-kms
  - id: cloudfront-011
    q: Can CloudFront OAC protect an S3 static website endpoint?
    a: No. An S3 website endpoint is a custom origin and supports neither OAC nor OAI. Use a regular S3 bucket
      origin for OAC.
    trap: true
    facts:
      - oac-website
  - id: cloudfront-035
    q: CloudFront OAC has a read grant in the S3 bucket policy, but the objects use SSE-KMS. Which additional
      resource policy must the team configure?
    a: The KMS key policy. Grant the CloudFront service principal access and scope AWS:SourceArn to the
      distribution ARN. The S3 read grant alone does not grant key access.
    facts:
      - oac-read
      - oac-kms
  - id: cloudfront-036
    q: How should a team migrate a CloudFront S3 origin from OAI to OAC without losing origin access during
      deployment?
    a: Allow both identities in the bucket policy first. Switch the distribution to OAC, wait until it is fully
      deployed, then remove the old OAI policy grant.
    facts:
      - oac-migrate-both
      - oac-migrate-remove
  - id: cloudfront-037
    q: Which CloudFront OAC signing option guarantees HTTPS to its S3 bucket origin?
    a: Sign requests, API value always. It signs every origin request. The no-override option preserves viewer
      Authorization when present and needs Authorization in the relevant cache policy.
    facts:
      - oac-always
      - oac-https
      - oac-no-override
      - oac-auth-forward
  - id: cloudfront-056
    q: "An internet-facing ALB must accept traffic only from CloudFront. What restricts it at the network layer?"
    a: "An ALB security group inbound rule that allows only the CloudFront managed prefix list (a custom origin header checked by the ALB adds a second control)."
    facts: [managed-prefix-list]
  - id: cloudfront-110
    q: "Which principal belongs in an Amazon S3 bucket policy that grants a legacy Amazon CloudFront origin access identity permission to read objects?"
    a: "The OAI ARN containing its identity ID. The bucket policy grants that CloudFront origin identity access."
    facts: [oai-bucket-principal]
  - id: cloudfront-111
    q: "An application attaches Amazon CloudFront OAC to an S3 origin but has not granted origin read permission. Does the signing configuration authorize access on its own?"
    a: "No. Grant the CloudFront service principal s3:GetObject in the bucket policy and scope it to the distribution."
    facts: [oac-read]
  - id: cloudfront-113
    q: "During an Amazon CloudFront migration from OAI to OAC, should the application remove the OAI bucket-policy grant as soon as the update is submitted?"
    a: "No. Wait until the distribution is fully deployed, then remove the old OAI grant."
    facts: [distribution-propagation, oac-migrate-remove]
revised:
  - date: 2026-12-18
    note: "Clarified the OAI bucket-policy principal, OAC permissions, and configuration propagation during deployment."
    cards: []
  - date: 2026-12-10
    note: "Added private VPC origins and clarified that the SSE-KMS permission is scoped to the distribution."
    cards: [cloudfront-035]
---
Origin access control (OAC) lets CloudFront authenticate to an S3 bucket so the bucket can serve content through a distribution without public read access. It protects the origin connection. Remove direct read permissions as well, so viewers cannot bypass CloudFront with S3 URLs.

### How it works

1. Use the regular S3 bucket origin. A static website endpoint is a custom origin, an HTTP server endpoint, and cannot use OAC or the legacy origin access identity (OAI).
2. Set S3 Object Ownership, the setting for who controls uploaded objects, to `Bucket owner enforced`. If access control lists (ACLs), permission lists for buckets or objects, are required, AWS specifies `Bucket owner preferred`.
3. Grant the CloudFront service principal, the AWS service identity `cloudfront.amazonaws.com`, permission in the bucket policy. For reads, grant `s3:GetObject` on objects and use `AWS:SourceArn` to limit the grant to the distribution's Amazon Resource Name (ARN), its AWS resource identifier.
4. Attach OAC and select `Sign requests`. OAC configures request signing; the bucket policy supplies permission to read objects. CloudFront signs origin requests with Signature Version 4 (SigV4), AWS's request authentication format, and uses HTTPS to S3.
5. For server-side encryption with AWS KMS (SSE-KMS), encryption of stored objects using a KMS key, also grant the CloudFront service principal key access in the KMS key policy, with `AWS:SourceArn` set to the distribution ARN.

| Signing behavior | API value | Effect |
|---|---|---|
| Sign requests | `always` | Sign every request and use HTTPS to S3 |
| Do not sign requests | `never` | Disable signing for origins using this OAC |
| Do not override authorization header | `no-override` | Preserve viewer Authorization when supplied; otherwise sign |

For `no-override`, add `Authorization` to the cache policy on relevant S3 behaviors so CloudFront forwards the viewer's header.

For legacy OAI access, put the OAI ARN containing its identity ID in the S3 bucket policy's `Principal`. This identifies the CloudFront origin identity receiving the grant.

When OAC is attached, CloudFront propagates the distribution configuration to all edge locations. Each location starts signing requests when it receives that configuration. Wait for full deployment before removing an OAI grant during migration.

### Exam cues

- If the question says an ALB origin must reject requests missing a CloudFront header, think a listener rule checking the header, because CloudFront adds it to origin requests.
- If the question says a custom origin header is disclosed, think direct requests can reuse it, because the header alone does not prove a request came from CloudFront.
- If the question says restrict viewers of private CloudFront content, think signed URLs or signed cookies, because they control viewer access.


- If the question says keep S3 private while serving through CloudFront, think OAC plus a distribution-scoped bucket policy, because S3 must authorize CloudFront's signed requests.
- If the question says OAC can read ordinary objects but needs access to SSE-KMS objects, think KMS key policy, because the distribution also needs permission to use the key.
- If the question says migrate from OAI without interrupting access, think allow both identities, switch to OAC, wait for full deployment, then remove OAI, because policy access must cover the transition.

### Remember

- OAC supports all S3 Regions, SSE-KMS, `PUT` and `DELETE`.
- `always` is the recommended signing option.
- The S3 website endpoint supports neither OAC nor OAI.

> **Trap:** A bucket policy grant does not grant permission to a KMS key. SSE-KMS needs the key policy too.
