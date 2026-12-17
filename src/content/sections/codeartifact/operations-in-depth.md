---
title: "Token and upstream behavior"
level: professional
order: 70
facts:
  - id: sts-identity
    text: sts:GetServiceBearerToken must be allowed for the IAM caller; putting it in a domain resource
      policy has no effect.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/tokens-authentication.html#get-auth-token-permissions
  - id: publish-permissions
    text: Publishing needs codeartifact:PublishPackageVersion on the package; Maven also needs
      codeartifact:PutPackageMetadata, and NuGet also needs codeartifact:ReadFromRepository.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/packages-overview.html#package-publishing-permissions
  - id: downstream-retention
    text: A version fetched through upstreams is retained by reference in the requesting downstream
      repository.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repo-upstream-behavior.html#package-retention-upstream-repos
  - id: intermediate-retention
    text: A downstream request does not retain its fetched version in intermediate repositories in the
      upstream chain.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repo-upstream-behavior.html#package-retention-intermediate-repositories
  - id: external-retention
    text: A version imported from a public registry is also retained in the repository that owns the
      external connection.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repo-upstream-behavior.html#package-retention-intermediate-repositories
  - id: direct-upstream-limit
    text: A CodeArtifact repository can have at most 10 direct upstream repositories.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html#repos-upstream
  - id: search-limit
    text: CodeArtifact can search at most 25 repositories when resolving a package version through
      upstream relationships.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repo-upstream-behavior.html#repo-upstream-behavior
cards:
  - id: codeartifact-022
    q: A CodeArtifact domain policy allows sts:GetServiceBearerToken, but a build still cannot request
      its token. Where must that STS permission be granted?
    a: In the caller identity permissions. A domain resource policy cannot grant the STS action.
    trap: true
    facts:
      - sts-identity
  - id: codeartifact-024
    q: Does codeartifact:PublishPackageVersion alone cover every CodeArtifact package format?
    a: No. Maven also requires codeartifact:PutPackageMetadata; NuGet also requires
      codeartifact:ReadFromRepository.
    trap: true
    facts:
      - publish-permissions
  - id: codeartifact-005
    q: A CodeArtifact client requests a public package through downstream A, intermediate B, and C with
      the external connection. Which repositories retain the fetched version?
    a: A and C. The request retains a reference in the requesting downstream and the repository with the
      external connection, but does not populate intermediate B.
    facts:
      - downstream-retention
      - intermediate-retention
      - external-retention
  - id: codeartifact-018
    q: Does the 10-upstream limit mean CodeArtifact can search only 10 repositories for a package
      version?
    a: No. It permits 10 direct upstreams and searches at most 25 repositories through the upstream
      graph.
    trap: true
    facts:
      - direct-upstream-limit
      - search-limit
---
CodeArtifact token permissions govern caller access, package-format permissions govern publishing, and upstream limits govern dependency lookup. Keep these as separate checks when tracing a build.

### How it works

1. Allow `sts:GetServiceBearerToken` in the IAM caller's permissions. A domain resource policy cannot grant this action.
2. For publishing, allow `codeartifact:PublishPackageVersion` on the package. Maven also needs `codeartifact:PutPackageMetadata`, and NuGet also needs `codeartifact:ReadFromRepository`.
3. A repository can have up to 10 direct upstreams. When resolving a package version through upstream relationships, CodeArtifact searches at most 25 repositories.
4. A fetched version is retained by reference in the requesting downstream repository. It is not retained in intermediate repositories in the chain. A version imported from a public registry is also retained in the repository that owns the external connection.

### Exam cues

- If a domain policy allows `sts:GetServiceBearerToken` but a token request still fails, think caller identity permissions, because a domain policy cannot grant this STS action.
- If `codeartifact:PublishPackageVersion` alone does not let a package format publish, check its additional permission, because Maven needs `codeartifact:PutPackageMetadata` and NuGet needs `codeartifact:ReadFromRepository`.
- If a public package is fetched through downstream A, intermediate B, and external-connection repository C, think A and C retain it, because the request does not retain it in B.
- If 10 direct upstreams seem to cap the total search at 10 repositories, think 25, because the direct-upstream limit and resolution search limit are separate.

### Remember

- Direct upstreams: at most 10. Repositories searched through upstream relationships: at most 25.
- `codeartifact:PublishPackageVersion` is not the only publishing permission for Maven or NuGet.
- The requesting downstream retains a fetched version; the external-connection repository also retains a public import.

> **Trap:** Do not assume every repository in an upstream chain retains a fetched version. Intermediate repositories do not retain it just because the request passed through them.
