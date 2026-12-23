---
title: Modernizing mainframe, .NET and SQL Server workloads
level: professional
order: 40
facts:
  - id: mainframe
    text: For z/OS COBOL and PL/I with JCL, CICS, Db2 and VSAM, AWS Transform analyzes and documents code, extracts business logic, decomposes monoliths, refactors COBOL into Java or reimagines applications from generated requirements.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-app-mainframe.html
  - id: replatform
    text: Replatforming a mainframe application on the Rocket Software suite preserves its language, code and artifacts, which keeps application changes limited and existing skills useful.
    source: https://docs.aws.amazon.com/m2/latest/userguide/what-is-m2.html
  - id: closed
    text: AWS Mainframe Modernization is no longer open to new customers, in both its managed runtime and self-managed experiences; AWS points to vendor offerings and AWS Transform.
    source: https://docs.aws.amazon.com/m2/latest/userguide/mainframe-modernization-availability-change.html
  - id: domains
    text: Mainframe applications can be modernized iteratively by business domain, and verified by recording test scenarios on the mainframe, running them on AWS and comparing the results.
    source: https://docs.aws.amazon.com/transform/latest/userguide/transform-app-mainframe-modernization-journey.html
  - id: ebcdic
    text: Mainframe data is typically EBCDIC encoded and must be converted for ASCII environments; change data capture tools usually convert it, but exported VSAM and flat files can need their own conversion.
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/patterns/convert-and-unpack-ebcdic-data-to-ascii-on-aws-by-using-python.html
  - id: db2
    text: With Db2 for z/OS as a source, AWS DMS supports only full load tasks, not change data capture.
    source: https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.DB2zOS.html
  - id: dotnet
    text: "AWS Transform for .NET assesses .NET repositories and ports .NET Framework applications to cross-platform .NET. It does not transform Win32 DLLs that lack core compatible libraries."
    source: https://docs.aws.amazon.com/transform/latest/userguide/dotnet.html
  - id: tests
    text: The .NET transformation builds the code on Linux, runs existing unit tests and generates missing ones.
    source: https://docs.aws.amazon.com/transform/latest/userguide/dotnet-testing-and-validation.html
  - id: sql
    text: AWS Transform converts SQL Server schemas and stored procedures to Aurora PostgreSQL and updates ADO.NET and Entity Framework code; .NET Framework 4.x and earlier applications must be upgraded with AWS Transform for .NET first.
    source: https://docs.aws.amazon.com/transform/latest/userguide/sql-server-modernization.html
  - id: data
    text: AWS Transform converts and deploys the SQL Server schema but does not migrate real data; AWS DMS is used for that.
    source: https://docs.aws.amazon.com/transform/latest/userguide/sql-server-create-job.html
  - id: deploy
    text: For modernized Windows applications, AWS Transform can target Amazon ECS or Linux on Amazon EC2 for deployment, and the move away from licensed software lowers operating cost.
    source: https://aws.amazon.com/transform/windows/
  - id: babelfish
    text: Babelfish for Aurora PostgreSQL accepts SQL Server client connections and T-SQL with some differences, so applications move with fewer code changes and keep their database drivers.
    source: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/babelfish.html
cards:
  - id: transform-022
    q: A company wants to end its dependence on COBOL skills by converting a z/OS application to Java. Which AWS service does the refactoring?
    a: "**AWS Transform** for mainframe.\nIt analyzes, documents, decomposes and refactors COBOL into Java."
    facts: [mainframe]
  - id: transform-023
    q: A company must move a z/OS application off the mainframe with limited code change and keep its COBOL skills. Refactor or replatform?
    a: "**Replatform**.\nIt preserves the language and code. Refactoring converts the application to Java."
    facts: [replatform, mainframe]
  - id: transform-024
    q: A new customer plans to replatform a mainframe application on the AWS Mainframe Modernization managed runtime. Is that available?
    a: "No. **AWS Mainframe Modernization** is closed to new customers.\nLook at vendor offerings or AWS Transform."
    trap: true
    facts: [closed]
  - id: transform-025
    q: How can a team show that a mainframe application modernized on AWS behaves like the original?
    a: "**Record test scenarios on the mainframe**, run them on AWS and compare source and target results."
    facts: [domains]
  - id: transform-026
    q: A company wants AWS DMS to keep Aurora PostgreSQL in sync with Db2 for z/OS by change data capture until cutover. Will that work?
    a: "No. For Db2 for z/OS, DMS runs **full load only**.\nOngoing sync needs another approach."
    trap: true
    facts: [db2]
  - id: transform-027
    q: A company moves .NET Framework applications to Linux with AWS Transform. What kind of dependency can block the port?
    a: "A **Win32 DLL** with no core compatible library.\nAWS Transform does not convert it."
    facts: [dotnet]
  - id: transform-028
    q: An ASP.NET application on .NET Framework 4.8 uses SQL Server and should move to Aurora PostgreSQL with AWS Transform. What must happen first?
    a: "**Upgrade it with AWS Transform for .NET**.\nSQL Server modernization does not support .NET Framework 4.x or earlier."
    trap: true
    facts: [sql]
  - id: transform-029
    q: AWS Transform has converted and deployed a SQL Server schema to Aurora PostgreSQL. Are the production rows there?
    a: "No. It converts the **schema**, not real data.\nMigrate the data with AWS DMS."
    trap: true
    facts: [data]
  - id: transform-030
    q: A company wants to leave SQL Server with as few application code changes as possible and keep its SQL Server drivers. Which AWS option fits?
    a: "**Babelfish for Aurora PostgreSQL**.\nIt accepts SQL Server connections and T-SQL, with some differences."
    facts: [babelfish]
  - id: transform-031
    q: Where can AWS Transform for Windows deploy a .NET application it has made cross-platform?
    a: "**Amazon EC2 Linux** or **Amazon ECS**.\nLeaving licensed software lowers operating cost."
    facts: [deploy]
---
AWS Transform also rewrites code and databases, not only servers. The mental model is analyze first, change in slices, and prove the new system matches the old one.

### How it works

1. Connect the source code, and for databases upload the schema.
2. Review the assessment and the plan.
3. Transform the code or schema and check the results.
4. Migrate the data separately, test and deploy.

| Workload path | Choose when | Not when |
|---|---|---|
| Mainframe replatform | Limited change, keep COBOL skills | COBOL dependence must end |
| Mainframe refactor to Java | The code and skills should be modern | Change must stay minimal |
| .NET port | Windows applications should run on Linux | A needed Win32 DLL has no core version |
| SQL Server to Aurora PostgreSQL | Code and schema can change | Application must stay unchanged |
| Babelfish | Few code changes and same drivers | T-SQL differences break the application |

### Exam cues

- If the question says COBOL to Java, think AWS Transform for mainframe refactoring.
- If the question says preserve code and skills, think replatform and eliminate refactor.
- If the question says Linux for .NET Framework, think AWS Transform for .NET.
- If the question says move the rows, think AWS DMS, because Transform converts schema.
- If the question says continuous Db2 for z/OS replication, eliminate DMS.

### Remember

- AWS Mainframe Modernization is closed to new customers.
- SQL Server modernization targets Aurora PostgreSQL.
- .NET Framework 4.x needs the .NET port before SQL Server modernization.
- Mainframe data is usually EBCDIC and needs conversion.

> **Trap:** A converted schema is not a migrated database. Data movement and testing remain.
