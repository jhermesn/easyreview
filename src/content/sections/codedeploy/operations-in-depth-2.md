---
title: Rollback and hook failure handling
level: professional
order: 130
facts:
  - id: rollback-content
    text: A rollback uses the last successful deployment content-handling option, but cannot retain
      files already removed by the failed deployment.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html#deployments-rollback-and-redeploy-content-options
  - id: overwrite
    text: OVERWRITE replaces a conflicting file on the instance with the revision copy.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-files.html#reference-appspec-file-structure-files
  - id: precedence
    text: AppSpec file_exists_behavior applies to all files and takes precedence over the CLI or API
      file-exists setting.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-files.html#reference-appspec-file-structure-files
  - id: timeout
    text: A hook script timeout defaults to 3600 seconds; all script timeout values within one lifecycle
      event must total no more than 3600 seconds.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html#reference-appspec-file-structure-hooks-section-structure
  - id: old-stop
    text: ApplicationStop uses AppSpec and scripts from the previous successful deployment and does not
      run on the first deployment.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html#reference-appspec-file-structure-hooks-list
  - id: skip-broken-stop
    text: The ignore-application-stop-failures option lets deployment continue despite failures in
      ApplicationStop, BeforeBlockTraffic, or AfterBlockTraffic.
    source: https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html#troubleshooting-deployments-lifecycle-event-failures
cards:
  - id: codedeploy-023
    q: A CodeDeploy rollback uses RETAIN but a local file removed by the failed release is still
      missing. Why?
    a: RETAIN can only keep a file that still exists. A failed deployment using OVERWRITE may already
      have removed it.
    trap: true
    facts:
      - rollback-content
  - id: codedeploy-028
    q: A CodeDeploy EC2 release overwrites a manually installed configuration file and then fails. Can
      rollback recover that original local file?
    a: Do not expect it to. CodeDeploy can redeploy revision files, but the overwritten local content is
      no longer available for RETAIN.
    trap: true
    facts:
      - overwrite
      - rollback-content
  - id: codedeploy-040
    q: A CodeDeploy EC2 deployment uses RETAIN in AppSpec but OVERWRITE in its CLI request. Which
      setting wins?
    a: AppSpec `file_exists_behavior` wins and applies to all files listed in `files`.
    trap: true
    facts:
      - precedence
  - id: codedeploy-008
    q: What are the timeout default and event limit for EC2/On-Premises CodeDeploy hook scripts?
    a: A script timeout defaults to 3600 seconds. The total of all script timeout values for one
      lifecycle event must not exceed 3600 seconds.
    facts:
      - timeout
  - id: codedeploy-044
    q: A CodeDeploy EC2 deployment keeps failing in ApplicationStop even though the new revision fixes
      the script. How can the fixed revision be installed?
    a: Use the ignore-application-stop-failures deployment option. The failing stop hook comes from the
      previous successful revision, so the new script is not used yet.
    trap: true
    facts:
      - old-stop
      - skip-broken-stop
---
CodeDeploy file conflict rules, rollback content handling, and lifecycle hook failures can affect whether a release recovers cleanly. The key distinction is what content is still available and which deployment revision supplies a hook.

### How it works

1. For files in an EC2/On-Premises AppSpec, `file_exists_behavior` applies to all listed files and takes precedence over a CLI or API file-exists setting. `OVERWRITE` replaces a conflicting instance file with the revision copy.
2. A rollback uses the last successful deployment's content-handling option. It cannot retain a file that the failed deployment already removed.
3. An EC2/On-Premises hook script timeout defaults to 3600 seconds. The timeout values for all scripts in one lifecycle event must total no more than 3600 seconds.
4. `ApplicationStop` uses the AppSpec and scripts from the previous successful deployment, so it does not run on the first deployment. The `ignore-application-stop-failures` option lets deployment continue despite failures in `ApplicationStop`, `BeforeBlockTraffic`, or `AfterBlockTraffic`.

### Exam cues

- If the question says AppSpec and the CLI or API specify different file conflict behavior, think `file_exists_behavior`, because the AppSpec setting applies to all files and takes precedence.
- If the question says rollback cannot recover a removed local file, think what the failed deployment removed, because rollback cannot retain content that no longer exists.
- If the question says a hook script times out or several scripts share an event, think the 3600-second default and event total, because every script timeout in that event counts toward the limit.
- If the question says a fixed revision still fails in `ApplicationStop`, think previous successful deployment, because that is where the stop hook comes from; use the ignore-failures option to continue past the specified stop or traffic-blocking hook failures.

### Remember

- Hook script timeout default and per-event total limit: 3600 seconds.
- `ApplicationStop` uses the previous successful deployment and is skipped on the first deployment.
- The ignore-failures option covers `ApplicationStop`, `BeforeBlockTraffic`, and `AfterBlockTraffic`.

> **Trap:** A rollback cannot restore a file that the failed deployment removed. Also, a new revision does not supply `ApplicationStop` until it becomes the previous successful deployment.
