---
title: "Notebooks, interactive sessions and libraries"
level: associate
order: 110
facts:
  - id: runtime
    text: "Glue interactive sessions give an on-demand remote Spark runtime for developing scripts, reachable from Jupyter-compatible notebooks, IDEs, the CLI and the API; Glue Studio notebooks do not support Scala."
    source: https://docs.aws.amazon.com/glue/latest/dg/interactive-sessions-overview.html
  - id: bookmarks
    text: "Glue interactive sessions do not support job bookmarks, so notebook execution cannot establish that a production job bookmark works."
    source: https://docs.aws.amazon.com/glue/latest/dg/interactive-sessions-overview.html
  - id: session-role
    text: "A Glue notebook passes its role to interactive sessions; that role needs iam:PassRole and a trust relationship permitting sts:AssumeRole, plus sts:TagSession when session tags are used."
    source: https://docs.aws.amazon.com/glue/latest/dg/notebook-getting-started.html
  - id: git
    text: "Glue Studio source control supports job scripts and visual ETL jobs, but not notebooks."
    source: https://docs.aws.amazon.com/glue/latest/dg/edit-job-add-source-control-integration.html
  - id: packages
    text: "--additional-python-modules installs extra Python packages or wheel artifacts; --extra-py-files distributes Python files from a comma-separated list of S3 paths."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-libraries.html
  - id: offline
    text: "Glue 5.0 or later can install an S3 zip containing all required wheels and transitive dependencies with --additional-python-modules and installer option --no-index, without reaching a public package index."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-libraries.html
  - id: native
    text: "Glue does not compile native extensions in the job environment; precompiled wheels must match the runtime Python version, architecture and system libraries."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-libraries.html
  - id: venv
    text: "As documented in December 2026, Glue recommends virtual environments for Glue 5.0 or later; Glue 6.0 can cache a service-generated environment in S3 using --python-virtual-env-storage-prefix with --additional-python-modules."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-libraries.html
  - id: dependency-pins
    text: "Pinning a top-level Python package alone does not pin transitive dependency versions; bundling all wheels gives control of the resolved dependency set."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-python-libraries.html
  - id: billing
    text: "Interactive sessions are billed by DPU count for as long as each session stays active."
    source: https://aws.amazon.com/glue/pricing/
  - id: idle
    text: "A started notebook session times out after 48 hours by default; the %idle_timeout magic lowers it, %worker_type and %number_of_workers size it, and %stop_session ends it."
    source: https://docs.aws.amazon.com/glue/latest/dg/manage-notebook-sessions.html
  - id: jars
    text: "--extra-jars takes comma-separated S3 paths of files that Glue copies to the driver and executors and adds to the Java classpath."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html
  - id: script-source
    text: "Glue jobs can run a script that Glue generates or one that you provide; the generated PySpark script can be edited."
    source: https://docs.aws.amazon.com/glue/latest/dg/author-job-glue.html
  - id: languages
    text: "Glue ETL scripts can be written in Python or Scala."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming.html
  - id: visual-nodes
    text: "In the visual job editor each node is an action, such as reading a source or applying a transform; you can edit the nodes or the job script."
    source: https://docs.aws.amazon.com/glue/latest/dg/author-job-glue.html
cards:
  - id: glue-090
    q: "An AWS Glue developer wants several Spark statements to share a remote runtime while developing ETL. What feature fits?"
    a: "An interactive session. It provides an on-demand Spark backend for development and testing."
    facts: ["runtime"]
  - id: glue-091
    q: "Can a local Jupyter-compatible client run code on AWS Glue without a local Spark cluster?"
    a: "Yes. The Glue Jupyter kernel can execute code on an interactive-session backend."
    facts: ["runtime"]
  - id: glue-092
    q: "An AWS Glue notebook successfully reads input. Does that prove job bookmarks will skip it in production?"
    a: "No. Interactive sessions do not support job bookmarks; exercise them in a job run."
    facts: ["bookmarks"]
    trap: true
  - id: glue-093
    q: "Can AWS Glue Studio Git integration version a notebook directly?"
    a: "No. It supports scripts and visual ETL jobs, but not notebooks."
    facts: ["git"]
    trap: true
  - id: glue-094
    q: "An AWS Glue Spark job needs a packaged Python dependency and a separate Python helper file. Which parameters fit?"
    a: "--additional-python-modules for packages; --extra-py-files for helper files hosted in S3."
    facts: ["packages"]
  - id: glue-095
    q: "An AWS Glue 5.0 job cannot reach a public package index. How can it install all its Python dependencies?"
    a: "Supply a complete zip of wheels from S3 and set --python-modules-installer-option to --no-index."
    facts: ["offline"]
  - id: glue-096
    q: "Can an AWS Glue job compile a missing native Python extension during startup?"
    a: "No. Supply a precompiled wheel compatible with the runtime, architecture and system libraries."
    facts: ["native"]
    trap: true
  - id: glue-097
    q: "An AWS Glue 6.0 job should resolve Python dependencies once and reuse the environment. Which supported setting fits?"
    a: "Add --python-virtual-env-storage-prefix alongside --additional-python-modules to cache a service-generated environment in S3."
    facts: ["venv"]
  - id: glue-116
    q: "An AWS Glue notebook user leaves sessions open after work. What limits the cost?"
    a: "Stop the session, or set a short %idle_timeout. Sessions bill while active and default to 48 hours."
    facts: ["billing", "idle"]
  - id: glue-115
    q: "An AWS Glue Spark job needs a Java library that is stored in Amazon S3. Which job parameter adds it?"
    a: "--extra-jars. It copies the file to driver and executors and adds it to the classpath."
    facts: ["jars"]
  - id: glue-144
    q: "A team has existing PySpark and Scala transformation scripts. Can AWS Glue jobs run them, or must jobs be built in the visual editor?"
    a: "Glue jobs can run your own scripts in Python or Scala. The visual editor is optional, and the script it generates can be edited too."
    facts: [script-source, languages]
---
AWS Glue interactive sessions let a notebook or local client develop transformations against a remote Spark runtime. Production execution still needs its own checks for features such as bookmarks and dependency installation.

### How it works

1. Start an interactive session from a supported client with a role that can be passed to the session.
2. Set size and idle timeout with magics such as `%worker_type`, `%number_of_workers` and `%idle_timeout` before the first cell runs. Stop the session with `%stop_session`.
3. Run transformation statements on the shared remote Spark backend. Use a job run to test bookmarks.
4. Supply Python packages and helper files through the appropriate job parameters. Package complete wheels for environments without public package-index access.
5. Keep scripts or visual ETL jobs in Glue Studio source control; notebook files are outside that integration.

A job script can come from three places: your own Python or Scala code, a notebook, or the visual editor, where source, transform and target nodes form a graph and Glue generates the script.

| Dependency need | Parameter or artifact | Boundary |
|---|---|---|
| Install Python packages | --additional-python-modules | Runtime package resolution can vary |
| Add a Java library | --extra-jars | Added to the classpath |
| Distribute Python helper files | --extra-py-files | Files are hosted in S3 |
| Install without a public index | Complete zip of wheels and --no-index | Include transitive dependencies |
| Load a native extension | Compatible precompiled wheel | Job runtime does not compile it |

In December 2026, the documented recommendation for Glue 5.0 or later is a virtual environment. Glue 6.0 supports a service-generated environment cached in S3 to reuse resolved dependencies.

### Exam cues

- If the question says develop Spark transformations from Jupyter, think an interactive session, because the runtime executes remotely.
- If the question says prove incremental bookmark behavior, think a job run, because sessions do not support bookmarks.
- If the question says no access to a public package index, think a complete wheel bundle, because installation can use S3 artifacts offline.

### Remember

- Glue ETL scripts: Python or Scala, generated or your own.
- Interactive sessions do not support job bookmarks.
- Sessions bill while active; default idle timeout is 48 hours.
- Glue Studio notebooks do not support Scala or direct Studio source-control integration.
- Zip-of-wheels installation is supported from Glue 5.0.
- Native wheels must match Python, architecture and system libraries.

> **Trap:** Pinning only a top-level package does not freeze its transitive dependencies. A complete dependency artifact avoids resolving a different dependency tree on each run.
