---
title: Blue/green environments
level: associate
order: 40
facts:
  - id: blue-green
    text: Blue/green deploys and tests a new version in a separate environment, then swaps the environments' CNAME records.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html#using-features.CNAMESwap
  - id: incompatible
    text: An incompatible platform version update requires blue/green.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html#using-features.CNAMESwap
  - id: dns-cache
    text: Keep the old environment until DNS changes propagate and cached records expire; resolvers may retain records beyond their TTL.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html#using-features.CNAMESwap
  - id: external-db
    text: Blue/green requires an environment independent of its production database; use an external database or retain and decouple a coupled database.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html#using-features.CNAMESwap
  - id: clone-branch
    text: Cloning can change platform versions only within the same platform branch.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.clone.html#using-features.managing.clone
  - id: new-branch
    text: A different platform branch requires manually creating a new environment and adapting application code and settings as needed.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.clone.html#using-features.managing.clone
  - id: termination-dependency
    text: References from another environment's security group to the retiring environment's group can prevent termination.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.terminating.html#using-features.terminating
  - id: env-cname
    text: "Each web environment gets a subdomain of elasticbeanstalk.com, and Elastic Beanstalk registers a CNAME record that points to the environment's load balancer."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/customdomains.html
  - id: custom-domain
    text: "A domain you own can resolve to an Elastic Beanstalk environment through Amazon Route 53."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/customdomains.html
  - id: rollback-swap
    text: "The rollback process for an Elastic Beanstalk blue/green deployment is another URL swap. An Immutable deployment rolls back by terminating the new instances, and Traffic splitting also reroutes the traffic."
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.deploy-existing-version.html
diagrams:
  - id: beanstalk-blue-green
    title: Environment URL swap with cached DNS
    width: 1060
    height: 360
    nodes:
      - id: client
        label: Client
        icon: res-client
        x: 20
        y: 120
        w: 180
        h: 72
        tone: user
      - id: dns
        label: DNS alias
        x: 350
        y: 120
        w: 180
        h: 86
        sub: environment URL
        tone: network
      - id: old
        label: Old environment
        icon: elastic-beanstalk
        x: 740
        y: 20
        w: 180
        h: 86
        sub: cached destination
        tone: compute
      - id: new
        label: New environment
        icon: elastic-beanstalk
        x: 740
        y: 240
        w: 180
        h: 86
        sub: tested release
        tone: compute
    edges:
      - from: client
        to: dns
        step: 1
      - from: dns
        to: new
        step: 2
        label: after swap
      - from: dns
        to: old
        step: 3
        label: cached record
        dashed: true
    steps:
      - Clients resolve the environment URL through DNS.
      - After testing the replacement, swap CNAMEs to direct the production name to it.
      - Keep the old environment available while cached records still direct clients there.
cards:
  - id: elastic-beanstalk-007
    q: How does Elastic Beanstalk blue/green deploy a version, and which lifecycle risks matter?
    a: Deploy and test in a separate environment, then swap environment URLs. Keep the database independent and retain the old environment until DNS caches expire.
    trap: true
    facts:
      - blue-green
      - external-db
      - dns-cache
  - id: elastic-beanstalk-017
    q: An Elastic Beanstalk team must move to an incompatible platform branch and test separately. What should it do?
    a: Create a new environment for the target branch, deploy and test, then swap environment URLs. Cloning only changes versions within the same branch.
    facts:
      - incompatible
      - blue-green
      - clone-branch
      - new-branch
  - id: elastic-beanstalk-018
    q: After an Elastic Beanstalk CNAME swap, some clients still reach the old environment. Why?
    a: DNS resolvers cache records and may retain them beyond their TTL. Keep the old environment until propagation and record expiration.
    trap: true
    facts:
      - dns-cache
  - id: elastic-beanstalk-079
    q: "A new version fails minutes after an Elastic Beanstalk environment URL swap, and the old environment still runs. What is the quickest rollback?"
    a: "Swap the environment URLs again. The old environment still runs the previous version, so nothing is redeployed.\nClients follow as cached DNS records expire."
    facts: [rollback-swap, blue-green, dns-cache]
  - id: elastic-beanstalk-080
    q: "How do users reach an Elastic Beanstalk web environment, and how can a company use its own domain?"
    a: "Through the environment's own subdomain of elasticbeanstalk.com, a CNAME that points to its load balancer.\nUse Route 53 to resolve a domain you own to the environment."
    facts: [env-cname, custom-domain]
---
Elastic Beanstalk blue/green deployment tests a release in a separate environment before switching its public name. A CNAME is a DNS alias: swapping environment URLs changes where the environment names direct requests.

### How it works

1. Keep the production database independent of the environment. Use an external database, or retain and decouple a Beanstalk-created database before the change.
2. Clone the current environment or create a new one. Cloning stays within the same platform branch, the family of related platform versions. For an incompatible branch, create the target environment manually and adapt the code and settings.
3. Deploy and test the new version there.
4. Choose **Swap environment URLs** to exchange the environments' CNAME records. Confirm the old production URL reaches the replacement.
5. Keep the old environment until DNS changes propagate and cached records expire. Before termination, remove dependencies that reference its security group.

### Exam cues

- If the question says an incompatible platform update needs separate testing, think a new environment and CNAME swap, because blue/green separates deployment from the traffic switch.
- If the question says clients still reach the old environment after swapping URLs, think cached DNS, because the swap does not invalidate resolver caches.
- If the question says the new version fails after a URL swap, think swap again while the old environment still runs, because no deployment is needed.

### Remember

- Clone within a platform branch; create an environment manually for a different branch.
- TTL means time to live, the intended cache lifetime; some DNS resolvers retain old records longer.
- Blue/green needs a production database that survives independently.
- Every web environment has its own CNAME under `elasticbeanstalk.com`. Route 53 can point your own domain to it.
- Rollback after a swap: swap the URLs again.

> **Trap:** A completed CNAME swap is not permission to immediately terminate the old environment. Cached DNS can still send users there.
