---
title: Test, cutover and post-launch actions
level: professional
order: 20
facts:
  - id: lifecycle
    text: A source server moves through the lifecycle states Not ready, Ready for testing, Test in progress, Ready for cutover, Cutover in progress and Cutover complete; it stays Not ready until the initial sync completes.
    source: https://docs.aws.amazon.com/mgn/latest/ug/quick-start-guide-gs.html
  - id: test
    text: AWS recommends testing at least two weeks before the planned migration; you can test repeatedly, each test replaces the previous test instance, and replication continues.
    source: https://docs.aws.amazon.com/mgn/latest/ug/launching-test-servers.html
  - id: isolate
    text: The test VPC should be isolated from production, so that a launched domain controller cannot be picked up by production clients; a cutover instance is expected to connect to the existing environment.
    source: https://docs.aws.amazon.com/mgn/latest/ug/preparing-environments.html#ad-network-preparation
  - id: cutover
    text: For cutover, confirm healthy replication with no lag, stop operational services on the source (shutting it down is recommended), launch the cutover instance and validate the application.
    source: https://docs.aws.amazon.com/mgn/latest/ug/quick-start-guide-gs.html
  - id: finalize
    text: Finalizing the cutover stops replication, discards the replicated data, terminates the replication resources and tells the agent to uninstall; restarting replication for a disconnected server needs the agent reinstalled.
    source: https://docs.aws.amazon.com/mgn/latest/ug/server-post-migration.html
  - id: fallback
    text: Before finalizing, a cutover with problems can be reverted to Ready for cutover, with the option to delete the cutover instances, and new ones launched.
    source: https://docs.aws.amazon.com/mgn/latest/ug/revert-finalize-cutover.html
  - id: rightsize
    text: Instance type right-sizing picks a test or cutover instance type that matches the source OS, CPU and RAM and overrides the type in the EC2 launch template.
    source: https://docs.aws.amazon.com/mgn/latest/ug/right-sizing.html
  - id: privateip
    text: Copy private IP gives the launched instance the source private IP; the default is No, the subnet range must include the address, and it should not be used when source and instance share a subnet through a VPN.
    source: https://docs.aws.amazon.com/mgn/latest/ug/copy-private.html
  - id: attributes
    text: Launch settings for a server include the instance profile and the tenancy (default, dedicated or host), which the inventory import file can set.
    source: https://docs.aws.amazon.com/mgn/latest/ug/import-parameters.html
  - id: byol
    text: Choosing BYOL for Windows licenses requires Host tenancy in the EC2 launch template, or the instance launch fails.
    source: https://docs.aws.amazon.com/mgn/latest/ug/os-licensing.html
  - id: actions
    text: Post-launch actions run through the SSM Agent and can set up AWS Elastic Disaster Recovery, upgrade Windows, convert CentOS or SQL Server licensing, join a directory domain, install the CloudWatch agent and run validation checks.
    source: https://docs.aws.amazon.com/mgn/latest/ug/predefined-post-launch-actions.html
  - id: drs
    text: MGN and AWS Elastic Disaster Recovery share block-level replication technology, but only Elastic Disaster Recovery can fail back to the source environment.
    source: https://docs.aws.amazon.com/mgn/latest/ug/General-Questions-FAQ.html#using-drs
cards:
  - id: transform-mgn-011
    q: A source server in AWS Transform MGN shows the lifecycle state Not ready. Can a test instance be launched from it yet?
    a: "No. It is still in **initial sync**.\nIt moves to Ready for testing when the initial sync completes."
    facts: [lifecycle]
  - id: transform-mgn-012
    q: A team using AWS Transform MGN wants to rehearse a migration without interrupting replication of the source server. What does it do, and how early?
    a: "**Launch a test instance**, at least two weeks before the planned migration.\nReplication continues, and a new test replaces the old test instance."
    facts: [test]
  - id: transform-mgn-013
    q: A company launches an AWS Transform MGN test instance of a domain controller into a VPC that is routed to production. What is the risk?
    a: "Production clients might **bind to the test domain controller**.\nIsolate the test VPC from the production network."
    trap: true
    facts: [isolate]
  - id: transform-mgn-014
    q: What should be done on the source server just before launching an AWS Transform MGN cutover instance?
    a: "Confirm **no replication lag**, then stop its operational services.\nShutting it down is recommended, so it does not drift from the cutover instance."
    facts: [cutover]
  - id: transform-mgn-015
    q: A cutover instance launched by AWS Transform MGN fails acceptance tests, and the cutover is not yet finalized. What can the team do?
    a: "**Revert the cutover** to Ready for cutover, optionally delete the instance, fix the cause and launch again."
    facts: [fallback]
  - id: transform-mgn-016
    q: What does finalizing a cutover in AWS Transform MGN do to replication?
    a: "It **stops replication**, discards the replicated data and terminates the replication resources.\nThe agent is told to uninstall, so finalize only after validation."
    facts: [finalize]
  - id: transform-mgn-017
    q: An engineer sets an instance type in the EC2 launch template of an AWS Transform MGN source server, but right-sizing is on. Which type is used?
    a: "The **right-sizing** choice.\nIt overrides the launch template. Set right-sizing to None to keep your type."
    trap: true
    facts: [rightsize]
  - id: transform-mgn-018
    q: A company rehosting Windows servers with AWS Transform MGN brings its own Windows licenses. Which launch template tenancy is needed?
    a: "**Host**, which means a Dedicated Host.\nWith BYOL and another tenancy, the launch fails."
    facts: [byol]
  - id: transform-mgn-019
    q: After AWS Transform MGN launches each server, a company wants it joined to its directory domain with no manual work. Which feature fits?
    a: "**Post-launch actions**, run through the SSM Agent.\nThey include a predefined domain join action."
    facts: [actions]
  - id: transform-mgn-020
    q: A company needs replication into AWS and the ability to fail back to the original environment after a disaster. Should it use AWS Transform MGN or AWS Elastic Disaster Recovery?
    a: "**AWS Elastic Disaster Recovery**.\nBoth replicate blocks, but MGN has no failback."
    trap: true
    facts: [drs]
---
MGN launches instances from the replicated data in two rounds: tests that leave the source running, then one planned cutover. The mental model is rehearse many times, switch once, then remove the staging copy.

### How it works

1. Initial sync completes and the server becomes Ready for testing.
2. Launch a test instance, validate it and mark the server Ready for cutover.
3. Wait for the window, confirm no lag and stop services on the source.
4. Launch the cutover instance and validate the application.
5. Finalize the cutover, then disconnect and archive the source server in MGN.

| Launch choice | Use it when | Watch for |
|---|---|---|
| Right-sizing | MGN should pick the type from source CPU and RAM | It overrides the launch template type |
| Copy private IP | The address must stay the same | Subnet range must include it |
| Instance profile | The instance needs an IAM role | Set it in launch settings |
| BYOL Windows | You bring Windows licenses | Host tenancy |

Post-launch actions automate changes on the new instance, such as disaster recovery setup, a Windows upgrade or checks.

### Exam cues

- If the question says validate before migrating with no effect on the source, think a test launch, because replication continues.
- If the question says the cutover instance is wrong, think revert the cutover, before you finalize.
- If the question says automate changes after launch, think post-launch actions.
- If the question says fail back after a disaster, think Elastic Disaster Recovery and eliminate MGN.

### Remember

- Test at least two weeks before the cutover.
- Finalizing stops replication and discards the staging data.
- Copy private IP is off by default.
- Windows BYOL needs Host tenancy.

> **Trap:** Do not disconnect or finalize before the cutover instance is proven. Restarting replication after a disconnect needs the agent reinstalled.
