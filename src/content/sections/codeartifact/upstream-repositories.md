---
title: Upstream repositories
level: associate
order: 20
facts:
  - id: single-endpoint
    text: Upstream relationships let a client access packages in multiple CodeArtifact repositories
      through one repository endpoint.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html#repos-upstream
  - id: direct-upstream-limit
    text: A CodeArtifact repository can have at most 10 direct upstream repositories.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html#repos-upstream
  - id: external-limit
    text: A CodeArtifact repository can have one external connection to a public repository.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html#repos-upstream
  - id: local-first
    text: A requested version already in the repository is returned locally; otherwise CodeArtifact
      searches its upstream repositories.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repo-upstream-behavior.html#repo-upstream-behavior
  - id: priority-stop
    text: Upstream priority follows the configured order, and searching stops when the requested version
      is found.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repo-upstream-search-order.html#repo-upstream-search-order
  - id: not-found
    text: If the requested version is absent from the repository and its upstreams, the client receives
      HTTP 404 Not Found.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repo-upstream-behavior.html#repo-upstream-behavior
  - id: retention-isolation
    text: Deleting, disconnecting, or modifying the upstream version or repository does not alter the
      retained downstream version.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repo-upstream-behavior.html#package-retention-upstream-repos
  - id: upstream-permission
    text: Associating an upstream repository requires codeartifact:AssociateWithDownstreamRepository
      permission on that upstream.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/repos-upstream.html#repos-upstream
  - id: console-stores
    text: The console uses an appropriate -store repository with an external connection and adds that
      store as an upstream of the selected repository.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/external-connection.html#external-connection
  - id: ingestion-origin-control
    text: The Upstream origin control can block retention from internal upstreams and ingestion from
      public sources.
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/package-origin-controls.html#package-origin-control-settings
  - id: external-or-upstream
    text: "An external connection and upstream repositories exclude each other: one CodeArtifact repository can have only one of the two kinds."
    source: https://docs.aws.amazon.com/codeartifact/latest/ug/config-repos.html
diagrams:
  - id: codeartifact-upstream
    title: Resolve a dependency through upstream repositories
    width: 1000
    height: 300
    nodes:
      - id: client
        label: Build client
        icon: res-client
        x: 25
        y: 105
        w: 140
        h: 72
        tone: user
        info: A package manager requests a version from one CodeArtifact repository endpoint.
      - id: repo
        label: Team repository
        icon: codeartifact
        x: 275
        y: 105
        w: 160
        h: 72
        tone: devtools
        info: A missing version is searched for in upstream priority order. The requested downstream
          repository retains a reference to the returned version.
      - id: upstream
        label: Upstream repo
        sub: external connection
        icon: codeartifact
        x: 563
        y: 105
        w: 150
        h: 86
        tone: devtools
        info: The repository with the external connection retains imported public versions. A request
          through a longer chain does not retain the version in intermediate repositories.
      - id: public
        label: Public registry
        x: 825
        y: 105
        w: 130
        tone: integration
        info: The external connection imports packages from a public registry. A repository can have one
          external connection.
    edges:
      - from: client
        to: repo
        step: 1
        label: request
      - from: repo
        to: upstream
        step: 2
        label: search
      - from: upstream
        to: public
        step: 3
        label: fetch
    steps:
      - The package manager requests a version from its configured CodeArtifact repository.
      - If it is absent locally, CodeArtifact searches upstreams in configured priority order.
      - A repository with an external connection can import a missing public version if origin
        controls allow it; that repository and the requesting downstream retain it.
cards:
  - id: codeartifact-004
    q: How do CodeArtifact upstream repositories differ from external connections?
    a: Upstreams are CodeArtifact repositories exposed through one downstream endpoint. An external
      connection imports from a public registry. A repository supports up to 10 direct upstreams and
      one external connection.
    facts:
      - single-endpoint
      - direct-upstream-limit
      - external-limit
  - id: codeartifact-016
    q: A CodeArtifact upstream package is deleted after a team repository has already fetched it. Can
      the team repository still serve its retained version?
    a: Yes. Upstream deletion does not remove the retained downstream version.
    facts:
      - retention-isolation
  - id: codeartifact-017
    q: Two CodeArtifact upstreams contain the same requested package version. Which upstream supplies
      it?
    a: The first match in configured upstream priority order. Searching stops when the version is found.
    facts:
      - priority-stop
  - id: codeartifact-033
    q: An AWS CodeArtifact repository has upstream repositories and must also get packages from a public repository. Where does the external connection go?
    a: "On a separate repository, which you add as an upstream.\nOne repository cannot have both an external connection and upstreams."
    trap: true
    facts: [external-or-upstream, console-stores]
---

Upstream repositories let a package manager fetch dependencies from several CodeArtifact repositories through one endpoint. An external connection adds a public package registry to that lookup path.

### How it works

1. Point the package manager, a tool that installs software packages and their dependencies, at the downstream repository endpoint.
2. CodeArtifact returns a version held locally. For a missing version, it searches upstream repositories in configured priority order and stops at the first match.
3. If an upstream owns an external connection, it can import a missing version from the public registry when origin controls permit it.
4. The retained downstream version is not altered if the upstream version or repository is deleted, disconnected, or modified. If no version is found, the request returns HTTP 404, meaning not found.

| Relationship | Source | Per-repository limit |
|---|---|---|
| Direct upstream | CodeArtifact repository | 10 |
| External connection | Public registry | 1 |

### Exam cues

- If the question says expose several dependency sources through one URL, think upstream repositories, because the client uses one downstream endpoint.
- If the question says deleting an upstream broke a retained version, think independent downstream retention, because the retained reference survives that deletion.
- If the question says connect several public registries, think separate store repositories used as upstreams, because each repository has only one external connection.

### Remember

- Upstream association needs `codeartifact:AssociateWithDownstreamRepository` on the upstream.
- The console adds the relevant `-store` repository as an upstream for public connections.
- Origin controls can block public ingestion or internal upstream retention.
- One repository has an external connection or upstreams, never both.

> **Trap:** An upstream search stops at the first repository that has the version, so priority order decides which copy the client gets.
