---
title: Apache Spark in Athena
level: associate
order: 70
facts:
  - id: interactive-spark
    text: "Athena runs interactive Spark analytics without user-managed infrastructure, scales up to configured maximums, and its console notebooks (PySpark engine version 3) mix code, text and plots in cells."
    source: https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark.html
  - id: engine-clients
    text: As of December 2026, Athena console notebooks use PySpark engine version 3, while Apache Spark 3.5 uses SageMaker Unified Studio notebooks or Spark Connect compatible clients.
    source: https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark.html
  - id: spark-workgroup
    text: Athena Spark requires a Spark-enabled workgroup; Spark workgroups use the notebook editor rather than the SQL query editor, and a workgroup's engine type cannot be changed after creation.
    source: https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark-getting-started.html
  - id: role-results
    text: A Spark workgroup uses a service role and an S3 calculation-result location; Athena can create these defaults or use configurations the user supplies.
    source: https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark-getting-started.html
  - id: notebook-session
    text: Opening an Athena console notebook starts a session automatically; closing the browser tab does not terminate that session, so explicit termination or idle timeout matters.
    source: https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark-getting-started.html
  - id: session-settings
    text: For the PySpark engine version 3 console workflow, the default idle timeout is 20 minutes, the coordinator and executor sizes are one DPU each, and the default maximum concurrent capacity is 20 DPUs.
    source: https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark-getting-started.html
  - id: capacity-ceiling
    text: Increasing an Athena Spark session's maximum concurrent DPUs sets a ceiling rather than immediately allocating all that capacity; allocation depends on load and resource availability.
    source: https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark-getting-started.html
  - id: catalog-access
    text: The Athena Spark example notebook uses Spark DataFrames, Spark SQL and the Glue Data Catalog, with role permissions for the relevant databases, tables and S3 data.
    source: https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark-getting-started.html
  - id: notebook-files
    text: Athena Notebook explorer provides import and export actions for notebook files.
    source: https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark-getting-started.html
  - id: spark-start
    text: "AWS states that interactive Athena for Apache Spark applications start in under a second."
    source: https://aws.amazon.com/athena/spark/
  - id: spark-billing
    text: "Athena for Apache Spark is charged per DPU-hour for the time an application runs, billed per second, rather than by data scanned."
    source: https://aws.amazon.com/athena/pricing/
cards:
  - id: athena-064
    q: An analyst wants interactive Python Spark exploration in Athena without managing a cluster. What workgroup is required?
    a: A Spark-enabled Athena workgroup with a service role and an S3 calculation-result location.
    facts: [interactive-spark, spark-workgroup, role-results]
  - id: athena-065
    q: Can an existing Athena SQL workgroup be changed to a Spark workgroup?
    a: No. The engine type cannot be changed after creation; create a Spark-enabled workgroup.
    trap: true
    facts: [spark-workgroup]
  - id: athena-066
    q: As of December 2026, where should an analyst run Athena Apache Spark 3.5 code?
    a: SageMaker Unified Studio notebooks or a Spark Connect compatible client. The Athena console notebook workflow uses PySpark engine version 3.
    facts: [engine-clients]
  - id: athena-067
    q: An analyst closes an active Athena console notebook tab. Has its Spark session necessarily ended?
    a: No. Terminate the session explicitly or let its idle timeout apply.
    trap: true
    facts: [notebook-session]
  - id: athena-068
    q: An Athena Spark session maximum is raised. Are all DPUs up to that maximum immediately allocated?
    a: No. It is a ceiling; Athena allocates according to compute load and resource availability.
    trap: true
    facts: [capacity-ceiling]
  - id: athena-069
    q: What are the default idle timeout and maximum concurrent DPUs in the Athena PySpark engine version 3 console session workflow?
    a: A 20-minute idle timeout and a maximum of 20 concurrent DPUs. Coordinator and executor sizes are one DPU each.
    facts: [session-settings]
  - id: athena-070
    q: An Athena Spark notebook cannot access the Glue tables and S3 data used by its code. Which workgroup identity should be checked?
    a: The workgroup's service role. It needs permissions for the relevant catalog resources and S3 data.
    facts: [role-results, catalog-access]
  - id: athena-071
    q: How can an analyst move a notebook file into or out of the Athena console notebook workspace?
    a: Use the import or export actions in Notebook explorer.
    facts: [notebook-files]
  - id: athena-079
    q: "Is an Athena for Apache Spark session charged by the data it scans, like a per-TB Athena SQL query?"
    a: "No. It is charged per DPU-hour for the time the application runs, billed per second."
    facts: [spark-billing]
    trap: true
  - id: athena-078
    q: "An analyst needs ad hoc PySpark exploration that starts quickly, with no cluster to launch. Which AWS option in Athena fits?"
    a: "Athena for Apache Spark. Sessions are serverless and AWS states they start in under a second."
    facts: [spark-start, interactive-spark]
---
Apache Spark in Athena supports interactive data exploration with Python code. Athena manages the compute, while the workgroup and session determine access, result storage and capacity limits.

### How it works

1. Choose the release and client. As of December 2026, console notebooks use PySpark engine version 3. Spark 3.5 runs through SageMaker Unified Studio notebooks or Spark Connect compatible clients.
2. Create a Spark-enabled workgroup with a service role and an S3 calculation-result location. A SQL workgroup cannot be converted to Spark.
3. Open a console notebook to start its session. The notebook can use Spark DataFrames, Spark SQL and Glue catalog resources within the role's permissions.
4. Set the idle timeout and maximum concurrent Data Processing Units, or DPUs. The coordinator manages executors, which perform calculations; the maximum is a scaling ceiling.
5. Terminate a session when finished. Import or export notebook files through Notebook explorer when moving your work.

| Need | Athena feature | Boundary |
|---|---|---|
| Exploration with code and plots | Spark notebook | Billed per DPU-hour, not per data scanned |
| A question SQL can answer | SQL workgroup | Uses the SQL query editor |
| Spark 3.5 client access | Unified Studio or Spark Connect | Console workflow uses the older PySpark engine |
| Bound session scaling | Maximum concurrent DPUs | Does not preallocate the full maximum |

### Exam cues

- If the question says interactive Spark code without cluster management, think Athena Spark, because Athena manages and scales the resources.
- If the question says change an existing SQL workgroup to Spark, think a new workgroup, because the engine type is fixed at creation.
- If the question says closing a tab should release an active session, think explicit termination, because closing the notebook tab does not end it.
- If the question says a notebook cannot read catalog resources, think service-role permissions, because the notebook's access depends on that role.

### Remember

- Sessions start in under a second and are billed per DPU-hour, per second.
- The console workflow's default idle timeout is 20 minutes.
- Its default maximum is 20 concurrent DPUs.
- Coordinator and executor sizes in that workflow are one DPU each.
- A higher maximum allows scaling when needed and available.

> **Trap:** SQL engine version 3 and PySpark engine version 3 name different workgroup engines. A SQL query editor is not a Spark notebook.
