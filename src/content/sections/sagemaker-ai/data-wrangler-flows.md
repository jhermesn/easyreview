---
title: Data Wrangler
level: associate
order: 80
facts:
  - id: canvas
    text: "Data Wrangler, now used through SageMaker Canvas, imports, transforms, analyzes and exports data for ML in a data flow, with little or no code."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html
  - id: sources
    text: "Data Wrangler imports from sources such as Amazon S3, Athena, Redshift and Snowflake."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-import.html
  - id: report
    text: "The Data Quality and Insights report shows problems such as missing values, outliers, duplicate rows, target leakage and class imbalance, and includes a quick model estimate."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-data-insights.html
  - id: bias
    text: "The Data Wrangler bias report analyzes the target column against a facet column that might carry bias, before any model is trained."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-analyses.html
  - id: balance
    text: "The Balance data transform handles an underrepresented category with random oversampling, random undersampling or SMOTE, which interpolates new minority samples."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: transforms
    text: "Data Wrangler has over 300 built-in transforms, and custom ones can be written in PySpark, SQL or pandas."
    source: https://aws.amazon.com/sagemaker/ai/data-wrangler/
  - id: sample
    text: "A data flow can work on a sample of the dataset (first K, random or stratified) to speed up exploration, and the transforms are applied to the full dataset at export."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-flow-edit-sampling.html
  - id: remote-job
    text: "An export to S3 that exceeds the local 5 GB memory capacity starts a remote job, on EMR Serverless by default or as a SageMaker Processing job."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-export-data.html
  - id: targets
    text: "A data flow can be exported to S3, Feature Store, a SageMaker pipeline, a serial inference pipeline or Python code."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-data-prep.html
  - id: inference
    text: "A serial inference pipeline built from a flow applies its transforms to raw data at prediction time, batch or real time, and ignores transforms that remove data."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-data-export.html#data-wrangler-data-export-inference
  - id: databrew
    text: "AWS Glue DataBrew is a serverless visual tool to clean and normalize data without code, used by business analysts, data scientists and data engineers."
    source: https://docs.aws.amazon.com/databrew/latest/dg/what-is.html
  - id: glue
    text: "AWS Glue is a serverless data integration service for ETL pipelines into data lakes, with a central data catalog."
    source: https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html
  - id: more-sources
    text: "Data import in SageMaker Canvas also covers Amazon RDS, Amazon Aurora, Salesforce Data Cloud and databases reached through JDBC connectors, such as Databricks and SQL Server. It supports Amazon Redshift provisioned clusters, not Redshift Serverless."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-importing-data.html
  - id: analyses
    text: "Data Wrangler has built-in visualizations such as histograms and scatter plots, and its Data Quality and Insights report detects anomalous samples with the isolation forest algorithm."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-analyses.html
  - id: images
    text: "Data Wrangler has built-in image transforms. Corrupt image adds noise to training images, which helps to make a model more robust when it later receives a corrupted image."
    source: https://aws.amazon.com/blogs/machine-learning/prepare-image-data-with-amazon-sagemaker-data-wrangler/
  - id: connections
    text: "Through a direct connection, Data Wrangler can always import the latest data of the source. A cataloged connection is the result of a data transfer, so its data can be out of date until the next transfer."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-import.html
cards:
  - id: sagemaker-ai-044
    q: "Before any modeling, a team wants one SageMaker Data Wrangler output that lists missing values, outliers, duplicates and likely target leakage. What produces it?"
    a: "The **Data Quality and Insights report**.\nIt also gives a quick model estimate."
    facts: [report]
  - id: sagemaker-ai-045
    q: "A column known only after the outcome makes a model look almost perfect. Which problem is this, and which SageMaker Data Wrangler output flags it?"
    a: "**Target leakage**, flagged by the Data Quality and Insights report.\nThe column will not exist at prediction time."
    facts: [report]
  - id: sagemaker-ai-046
    q: "One class is rare in a dataset prepared in SageMaker Data Wrangler. What corrects this with the least work?"
    a: "The **Balance data** transform: random oversampling, undersampling or SMOTE.\nNo script or separate job has to be written."
    facts: [balance]
  - id: sagemaker-ai-047
    q: "A team must check in SageMaker Data Wrangler whether outcomes differ across age groups before training. What do they run?"
    a: "A **bias report** with the label as target and age as the facet."
    facts: [bias]
  - id: sagemaker-ai-048
    q: "A SageMaker Data Wrangler flow looks right on screen. Has the whole dataset been transformed?"
    a: "Not necessarily. The flow can work on a sample.\nExport applies the transforms to the full dataset."
    trap: true
    facts: [sample]
  - id: sagemaker-ai-049
    q: "A real-time model must receive raw records and apply the same preparation as in a SageMaker Data Wrangler flow. What should be exported?"
    a: "A **serial inference pipeline** from the flow.\nIt transforms the raw data before the model predicts."
    facts: [inference, targets]
  - id: sagemaker-ai-050
    q: "Business analysts must clean and normalize data visually for reporting, with no ML feature work. Data Wrangler or AWS Glue DataBrew?"
    a: "**DataBrew**, a serverless visual cleaning tool.\nData Wrangler is aimed at preparing and featurizing data for ML."
    facts: [databrew, canvas]
  - id: sagemaker-ai-051
    q: "A SageMaker Data Wrangler export to S3 is far larger than the 5 GB the Canvas application can process itself. What runs it?"
    a: "A remote job: **EMR Serverless** by default, or a **SageMaker Processing job** if configured."
    facts: [remote-job]
  - id: sagemaker-ai-118
    q: "A team wants to import a table from Amazon Redshift Serverless into SageMaker Canvas for Data Wrangler. Does the Redshift connector support it?"
    a: "No. It supports provisioned clusters. Unload the table to Amazon S3 and import the files."
    trap: true
    facts: [more-sources, sources]
  - id: sagemaker-ai-148
    q: "Data in SageMaker Data Wrangler comes from a SaaS application through a cataloged connection, and recent changes are missing. Why?"
    a: "A **cataloged connection** holds the result of a transfer. Run the transfer again.\nA **direct connection** always reaches the most recent data."
    trap: true
    facts: [connections]
  - id: sagemaker-ai-149
    q: "An image model works on clean training photos but fails on noisy ones in production. Which SageMaker Data Wrangler transform helps without code?"
    a: "**Corrupt image**, which adds noise to training images.\nThe model then learns from clean and degraded images."
    facts: [images]
  - id: sagemaker-ai-150
    q: "A data scientist wants to see distributions and relations between columns while preparing data in SageMaker Data Wrangler. Is a separate BI dashboard needed?"
    a: "No. Data Wrangler has built-in **histograms and scatter plots**."
    facts: [analyses]
---
Data Wrangler is the visual data preparation tool of SageMaker AI. You build a flow of steps once, look at the data as you go, then run the flow on everything or reuse it elsewhere.

### How it works

1. Import data from a source into a flow. Files in S3, provisioned Redshift clusters, Amazon RDS, Aurora and databases with a JDBC connector all work.
2. Explore a sample with analyses and the quality report.
3. Add transforms, built in or custom.
4. Export. Large S3 exports run as remote jobs.

| Tool | Choose it for |
|---|---|
| Data Wrangler | Preparing and featurizing data for ML, with analyses |
| AWS Glue DataBrew | Visual cleaning and normalizing without code |
| AWS Glue ETL | Large data integration pipelines and a data catalog |

### Exam cues

- If the question says visual preparation for ML with least code, think Data Wrangler.
- If the question says find leakage, outliers or imbalance early, think the Data Quality and Insights report.
- If the question says make an image model cope with noisy pictures, think the Corrupt image transform.
- If the question says always the latest source data, think a direct connection, because a cataloged one waits for the next transfer.
- If the question says fix a rare class, think the Balance data transform, because it needs no custom code.
- If the question says identical preparation at inference, think a serial inference pipeline built from the flow.

### Remember

- Redshift source: provisioned clusters, not Redshift Serverless.
- Over 300 built-in transforms, also for images.
- Sampling: first K, random, stratified.
- Over 5 GB, an S3 export uses EMR Serverless by default or a Processing job.

> **Trap:** The first K rows of a sorted file are a biased sample. Use random or stratified sampling.
