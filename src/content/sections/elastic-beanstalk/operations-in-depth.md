---
title: Deployment Edge Cases
level: professional
order: 100
facts:
  - id: clone-data
    text: Cloning does not copy RDS database contents.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.clone.html#using-features.managing.clone
  - id: clone-unmanaged
    text: Cloning does not reproduce unmanaged resource changes.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.clone.html#using-features.managing.clone
  - id: clone-managed
    text: Cloning reproduces Beanstalk-managed environment settings and resources.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.clone.html#using-features.managing.clone
  - id: clone-ingress
    text: Cloned environments do not carry over ingress security groups; reestablish the intended ingress rules.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.clone.html#using-features.managing.clone
  - id: dangling-dns
    text: Delete custom DNS records pointing to a terminated environment because its released CNAME can be reused.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.terminating.html#using-features.terminating
  - id: threshold
    text: HealthCheckSuccessThreshold allows a lower accepted health status such as Warning.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html#environments-cfg-rollingdeployments-namespace
  - id: command-timeout
    text: Command timeout in aws:elasticbeanstalk:command defaults to 10 minutes and controls the time allowed for instance deployment health.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html#health-enhanced-factors-timeout
  - id: ignore-health
    text: Ignore health check prevents rollback when a batch does not become healthy within Command timeout; it does not repair the application.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html#environments-cfg-rollingdeployments-console
  - id: health-url
    text: An application health check URL must return HTTP 200 to an HTTP GET before the load balancer sends traffic; without a URL, accepting a TCP connection can satisfy the check before application readiness.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html#environments-cfg-rollingdeployments-method
  - id: web-checks
    text: With enhanced health during rolling deployments, web instances need 12 consecutive OK checks within two minutes.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html#environments-cfg-rollingdeployments-method
  - id: worker-checks
    text: With enhanced health during rolling deployments, worker instances need 18 consecutive OK checks within three minutes.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html#environments-cfg-rollingdeployments-method
  - id: separate-update-policy
    text: Instance-replacing configuration updates use aws:autoscaling:updatepolicy:rollingupdate separately from application deployment settings.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rollingupdates.html#rollingupdate-namespace
  - id: config-batch-options
    text: Configuration updates use MaxBatchSize and MinInstancesInService to control replacement capacity.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rollingupdates.html#rollingupdate-namespace
  - id: config-update-type
    text: RollingUpdateType selects Health, Time, or Immutable configuration updates.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rollingupdates.html#rollingupdate-namespace
  - id: config-rollback
    text: A failed rolling configuration update starts another rolling update to restore the prior configuration; a failed rollback can leave mixed configurations.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rollingupdates.html#using-features.rollingupdates
  - id: mixed-deployment
    text: A failed rolling application deployment can leave completed batches on the new version and pending batches on the old one.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html#environments-cfg-rollingdeployments-method
  - id: deployment-recovery
    text: Recover from a failed rolling application deployment by deploying a fixed or known-good version.
    source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html#environments-cfg-rollingdeployments-method
cards:
  - id: elastic-beanstalk-046
    q: An Elastic Beanstalk clone lacks database data and manual resource changes. Is this unexpected?
    a: No. Cloning omits RDS contents and unmanaged changes. Reestablish the intended ingress security groups too.
    trap: true
    facts:
      - clone-data
      - clone-unmanaged
      - clone-managed
      - clone-ingress
  - id: elastic-beanstalk-047
    q: A retired Elastic Beanstalk environment still has a custom DNS alias. What must the team remove?
    a: Remove DNS records pointing to the terminated environment. Its released CNAME can be reused by another customer.
    facts:
      - dangling-dns
  - id: elastic-beanstalk-006
    q: An Elastic Beanstalk deployment stays at Warning even though the team has confirmed it operates correctly. Which health settings can change acceptance?
    a: Lower Healthy threshold with HealthCheckSuccessThreshold, or increase Command timeout if startup needs more time. Ignore health check forces continuation when a batch cannot become healthy; it does not fix the cause.
    facts:
      - threshold
      - command-timeout
      - ignore-health
  - id: elastic-beanstalk-030
    q: An Elastic Beanstalk batch fails before a slow application becomes ready. Which checks and setting should be reviewed?
    a: Review the application health check URL and Command timeout. The URL must return 200 when ready; allow sufficient startup time before changing health acceptance.
    facts:
      - health-url
      - command-timeout
  - id: elastic-beanstalk-058
    q: How many consecutive enhanced health checks must an Elastic Beanstalk rolling deployment batch pass?
    a: Web instances need 12 OK checks within two minutes; worker instances need 18 within three minutes.
    facts:
      - web-checks
      - worker-checks
  - id: elastic-beanstalk-041
    q: An Elastic Beanstalk team configured application BatchSize but must control replacement during an instance type change. Which options apply?
    a: MaxBatchSize and MinInstancesInService in aws:autoscaling:updatepolicy:rollingupdate. Instance replacement has a separate policy from application deployment.
    trap: true
    facts:
      - separate-update-policy
      - config-batch-options
      - config-update-type
  - id: elastic-beanstalk-043
    q: An Elastic Beanstalk rolling configuration update fails its health checks. Does it use the application deployment recovery procedure?
    a: It starts another rolling configuration update to restore the previous configuration. A failed application deployment requires a fixed or known-good application deployment.
    trap: true
    facts:
      - config-rollback
      - mixed-deployment
      - deployment-recovery
---
Elastic Beanstalk deployments use different controls for application releases, instance replacement, and health acceptance. Keep each mechanism's settings and recovery behavior distinct.

### How it works

1. A clone reproduces Beanstalk-managed settings and resources, but not RDS data or unmanaged resource changes. Reestablish the intended ingress security groups.
2. `HealthCheckSuccessThreshold` can accept a lower health status such as Warning. Command timeout controls the time allowed for instance deployment health and defaults to 10 minutes. Ignore health check prevents rollback when a batch misses that timeout, but does not repair the application.
3. An application health check URL must return HTTP 200 to an HTTP GET before the load balancer sends traffic. Without a URL, a TCP connection can satisfy the check before the application is ready. With enhanced health during rolling deployments, web instances need 12 consecutive OK checks within two minutes; worker instances need 18 within three minutes.
4. A failed rolling application deployment can leave completed batches on the new version and pending batches on the old one. Recover by deploying a fixed or known-good version. Instance-replacing configuration updates use a separate policy: `MaxBatchSize` and `MinInstancesInService` control replacement capacity, and `RollingUpdateType` selects Health, Time, or Immutable. A failed rolling configuration update starts another rolling update to restore the previous configuration; a failed rollback can leave mixed configurations.
5. Delete custom DNS records that point to a terminated environment because its released CNAME can be reused.

### Exam cues

- If a clone lacks database contents or manual resource changes, think expected clone limits, because only Beanstalk-managed settings and resources are reproduced.
- If a retired environment still has a custom DNS alias, think remove the record, because its released CNAME can be reused.
- If a deployment remains at Warning, think `HealthCheckSuccessThreshold`, because it can accept a lower health status. If the batch needs more time, review Command timeout; ignoring health checks does not fix the cause.
- If an application is not ready when a batch fails, think the health check URL and Command timeout, because the URL must return HTTP 200 and the timeout controls the time allowed for deployment health.
- If a rolling deployment asks for enhanced health checks, think 12 checks within two minutes for web instances and 18 within three minutes for worker instances.
- If an instance type change needs controlled replacement capacity, think `MaxBatchSize` and `MinInstancesInService`, because configuration updates have a separate policy.
- If a rolling configuration update fails, think another rolling update to restore the prior configuration; a failed application deployment instead needs a fixed or known-good version.

### Remember

- Command timeout defaults to 10 minutes.
- Enhanced health checks: web, 12 consecutive OK checks within two minutes; worker, 18 within three minutes.
- Application deployment recovery and configuration-update recovery are separate mechanisms.

> **Trap:** Ignore health check can prevent rollback after a health timeout, but it does not make an unhealthy application healthy.
