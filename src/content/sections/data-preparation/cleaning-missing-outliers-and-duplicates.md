---
title: Missing values, outliers and duplicates
level: associate
order: 50
facts:
  - id: imputation
    text: "Data Wrangler imputes numbers with the mean or median and categories with the most frequent value, accepts a custom fill, and can add a Boolean column marking originally missing values."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: forward-fill
    text: Data Wrangler forward fill replaces missing time-series values with the preceding non-missing value, but cannot fill a missing value at the beginning without an earlier value.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: outlier-methods
    text: "Data Wrangler detects numeric outliers by standard deviation, quantiles or min and max limits, then clips them, removes the rows or marks them invalid."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: reused-statistics
    text: Data Wrangler outlier detection statistics are computed from the data available when the transform is defined and reused when its job runs.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: rcf
    text: SageMaker AI Random Cut Forest is an unsupervised anomaly detector that assigns scores to data points, with higher scores indicating more anomalous observations.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/randomcutforest.html
  - id: databrew-cleaning
    text: DataBrew quality actions include filling missing values, removing invalid values, flagging duplicate rows and deleting duplicate rows.
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.data-quality.html
  - id: fuzzy-matches
    text: AWS Glue FindMatches learns from labeled examples to identify matching records even without a shared unique identifier or exactly matching fields, and can run in Spark-based Glue jobs.
    source: https://docs.aws.amazon.com/glue/latest/dg/machine-learning.html
  - id: write-clean-copy
    text: Athena CTAS creates a new table from query results and stores the resulting data files in a specified S3 location.
    source: https://docs.aws.amazon.com/athena/latest/ug/ctas.html
  - id: append-results
    text: Athena INSERT INTO adds query results to a destination table and writes new S3 files instead of rewriting existing ones.
    source: https://docs.aws.amazon.com/athena/latest/ug/insert-into.html
  - id: outlier-strategies
    text: "DataBrew FLAG_OUTLIERS offers Z_SCORE (distance from the mean), MODIFIED_Z_SCORE (distance from the median) and IQR strategies, adding a flag column."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.FLAG_OUTLIERS.html
  - id: row-number
    text: "ROW_NUMBER numbers rows from 1 within each PARTITION BY group in ORDER BY order."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_WF_ROW_NUMBER.html
  - id: coalesce
    text: "COALESCE, a synonym of NVL in Redshift, returns the first argument in the list that is not null."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_NVL_function.html
  - id: one-hot
    text: "One-hot encoding turns a category column into one new column of 0 and 1 values for each distinct category."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.ONE_HOT_ENCODING.html
  - id: one-hot-use
    text: "For categories with no order, such as product category, one-hot encoding is the most common way to get numbers."
    source: https://aws.amazon.com/blogs/big-data/7-most-common-data-preparation-transformations-in-aws-glue-databrew/
  - id: ordinal
    text: "Ordinal encoding replaces each category with an integer, which suits categories with a natural order, such as levels of education."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html
cards:
  - id: data-preparation-033
    q: A SageMaker Data Wrangler categorical column has missing values. Which imputation uses the most common category?
    a: Impute missing. It uses the most frequent value for categorical data; Fill missing supplies a custom replacement.
    facts: ["imputation"]
  - id: data-preparation-034
    q: A SageMaker Data Wrangler workflow fills missing values but must preserve which rows were originally missing. Which transform helps?
    a: Add indicator for missing, before filling the values. Its Boolean column records original missingness.
    facts: ["imputation"]
  - id: data-preparation-035
    q: Can SageMaker Data Wrangler forward fill supply a missing first time-series value from a later observation?
    a: No. Forward fill uses a preceding non-missing observation, so it cannot fill the beginning that way.
    trap: true
    facts: ["forward-fill"]
  - id: data-preparation-036
    q: A SageMaker Data Wrangler numeric column has known acceptable lower and upper limits. Which outlier method fits?
    a: Min-max numeric outliers, using explicit thresholds.
    facts: ["outlier-methods"]
  - id: data-preparation-037
    q: A SageMaker Data Wrangler workflow must retain rows while limiting extreme numeric values to detection bounds. Which fix method fits?
    a: Clip. Remove drops rows, while Invalidate replaces the outlier with an invalid value.
    facts: ["outlier-methods"]
  - id: data-preparation-038
    q: A SageMaker Data Wrangler outlier job runs against new records. Does it automatically compute fresh detection statistics from those records?
    a: No. It reuses the statistics computed when the transform was defined.
    trap: true
    facts: ["reused-statistics"]
  - id: data-preparation-039
    q: Which SageMaker AI algorithm scores anomalies without requiring labeled training examples?
    a: Random Cut Forest. Higher anomaly scores indicate more unusual observations.
    facts: ["rcf"]
  - id: data-preparation-073
    q: "Extreme values distort the mean of an AWS Glue DataBrew column. Which outlier strategy measures distance from the median?"
    a: "MODIFIED_Z_SCORE. Z_SCORE measures distance from the mean."
    facts: ["outlier-strategies"]
  - id: data-preparation-090
    q: "A model in Amazon SageMaker needs numbers, but a column holds country names with no order. One-hot or ordinal encoding?"
    a: "**One-hot encoding**: one indicator column for each country.\nOrdinal encoding would give the countries an order that does not exist."
    facts: [one-hot, one-hot-use, ordinal]
---
Cleaning addresses absent values, extreme observations and duplicate records. Imputation replaces a missing value; outlier handling changes or removes unusual values; record matching identifies observations that describe the same entity.

### How it works

1. Inspect missingness and choose a replacement method that minimizes bias. Preserve missingness in an indicator column when it must remain visible.
2. For time series, forward fill uses the previous observed value. It cannot supply an initial missing observation from the future.
3. Choose statistical, quantile or explicit threshold detection for outliers, then decide whether to clip, remove or invalidate them.
4. Use DataBrew duplicate actions for duplicate rows, or teach AWS Glue FindMatches when records differ but may represent the same entity.
5. In Redshift SQL, replace nulls with `COALESCE`, and keep the latest row per key with `ROW_NUMBER`.
6. For SQL-based preparation, persist selected results with Athena CTAS or add them to an existing destination using INSERT INTO.

| Requirement | Method |
|---|---|
| Replace missing numeric data | Mean or median imputation |
| Replace missing categories | Most frequent value or a custom fill |
| Preserve original missingness | Boolean missing indicator |
| Retain rows while bounding outliers | Clip |
| Flag outliers in a DataBrew recipe | Z-score, modified z-score or IQR |
| Keep the newest row per key in SQL | ROW_NUMBER, then keep row 1 |
| Score anomalies without training labels | Random Cut Forest |
| Match records with differing fields | FindMatches |

### Exam cues

- If the question says preserve the fact that a value was absent, think missing indicator, because replacement alone does not record the original state.
- If the question says keep rows but bound extreme values, think clipping, because removal discards rows.
- If the question says find duplicates without exact fields or identifiers, think FindMatches, because it learns matching patterns from labeled examples.
- If the question says turn categories without an order into numbers, think one-hot encoding, because integers would suggest a ranking.

### Remember

- Forward fill needs an earlier non-missing value.
- Random Cut Forest produces anomaly scores.
- Data Wrangler jobs reuse the outlier statistics established while defining the step.
- No order: one-hot encoding. Natural order: ordinal encoding.

> **Trap:** Missing-value replacement, anomaly scoring and duplicate matching solve different problems. A high anomaly score does not identify a duplicate record.
