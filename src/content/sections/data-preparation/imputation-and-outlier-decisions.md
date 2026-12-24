---
title: Choosing an imputation and an outlier fix
level: associate
order: 55
facts:
  - id: computed-fill
    text: "For numeric columns, Data Wrangler Impute missing computes the mean or the median of the values that are present; for categorical columns it uses the most frequent value, and a label of your own needs Fill missing."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html#canvas-transform-handle-missing
  - id: median-robust
    text: "The Data Wrangler insights report describes the median as a statistic that is robust to outliers and measures outliers from it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-data-insights.html
  - id: drop-rows
    text: "Deleting rows with missing values can lose valuable data, especially when the values are not missing completely at random, and leaves a smaller sample that may represent the population less well."
    source: https://aws.amazon.com/blogs/publicsector/improve-road-safety-by-analyzing-traffic-patterns-with-no-code-ml-using-amazon-sagemaker-canvas/
  - id: advanced
    text: "AWS names regression, k-nearest neighbor and other model-based imputation as more advanced techniques than filling with the mean, median or mode."
    source: https://aws.amazon.com/blogs/publicsector/improve-road-safety-by-analyzing-traffic-patterns-with-no-code-ml-using-amazon-sagemaker-canvas/
  - id: knn-output
    text: "The k-nearest neighbor method averages the values of the closest points for a number and takes their most frequent label for a class."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/k-nearest-neighbors.html
  - id: glue-fill
    text: "The AWS Glue FillMissingValues transform trains a model, with methods such as linear regression and random forest, on the input dataset and writes its predictions for null values and empty strings to a new column."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-transforms-fillmissingvalues.html
  - id: glue-increments
    text: "With incremental datasets, Glue FillMissingValues trains on each increment separately, so its predictions may be less accurate."
    source: https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-transforms-fillmissingvalues.html
  - id: outlier-harm
    text: "Outliers can lower model accuracy and lengthen training; the Data Wrangler fixes are Clip, which moves them to the detection bound, Remove, which drops the rows, and Invalidate."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html#canvas-transform-handle-outlier-quantile-numeric
  - id: out-of-scope
    text: "In an AWS rent prediction example, rows with extreme rents are removed because the model is not meant to predict such values."
    source: https://aws.amazon.com/blogs/machine-learning/accelerate-data-preparation-with-data-quality-and-insights-in-amazon-sagemaker-data-wrangler/
  - id: iqr
    text: "The interquartile range (IQR) covers the middle 50% of the values. DataBrew's IQR strategy flags values beyond the first and last quartiles according to a threshold; the default is 3, and AWS's IQR example sets 1.5."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.FLAG_OUTLIERS.html
  - id: filter
    text: "The Data Wrangler Filter data transform keeps rows by a condition on a column, such as greater than or less than, and two filters on the same column keep a range."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html#canvas-transform-filter-data
cards:
  - id: data-preparation-096
    q: "A SageMaker Data Wrangler numeric column has a few huge values and some missing ones. Which computed fill distorts it least?"
    a: "The **median**. It is robust to outliers, while the mean includes every extreme value."
    facts: [median-robust, computed-fill]
  - id: data-preparation-097
    q: "A column with missing values depends strongly on other columns of an AWS Glue dataset. Which imputation uses that relation?"
    a: "A **model-based** one, such as Glue `FillMissingValues`. It predicts the missing value from the dataset.\nA mean or median looks at its own column only."
    facts: [glue-fill, advanced, computed-fill]
  - id: data-preparation-098
    q: "A category column prepared in SageMaker Data Wrangler stores colors as codes 1 to 5, with some missing. Is the mean code a sensible fill?"
    a: "No. The codes are labels, so an average has no meaning.\nUse the most frequent value, a label of its own, or a predicted class."
    trap: true
    facts: [computed-fill, knn-output]
  - id: data-preparation-099
    q: "People with very high incomes often leave the income field empty in a dataset for Amazon SageMaker AI. Is dropping those rows safe if there are few?"
    a: "No. The values are **not missing at random**, so the remaining rows no longer represent the population.\nImpute, and mark which values were missing."
    trap: true
    facts: [drop-rows]
  - id: data-preparation-100
    q: "In data for an Amazon SageMaker AI model, extreme values turn out to be real cases the model must also serve. Remove or clip them?"
    a: "**Clip** or keep them. Removing drops the rows, so the model never sees such cases.\nRemove values that are errors or outside what the model should predict."
    facts: [outlier-harm, out-of-scope]
  - id: data-preparation-101
    q: "An outlier rule in AWS Glue DataBrew must rely on the middle half of the values and not on the mean. Which strategy fits?"
    a: "**IQR**. It uses the first and last quartiles.\nZ-score measures distance from the mean."
    facts: [iqr]
  - id: data-preparation-102
    q: "In SageMaker Data Wrangler, only rows with a value between two known limits should stay. What is the simplest transform?"
    a: "**Filter data**, with one condition for each limit.\nNo outlier statistics are needed when the limits are known."
    facts: [filter]
  - id: data-preparation-103
    q: "AWS Glue FillMissingValues runs on small daily increments, and its predictions are poor. What is a likely cause?"
    a: "Each increment is its own **training data**, so the model learns from few rows.\nRun it on a larger dataset."
    facts: [glue-increments, glue-fill]
---
Knowing the transforms is half of the task. The other half is choosing one from the cause: why the value is missing, or why it is extreme. A good mental model is to ask what the remaining data will look like after the fix.

### How it works

1. Find out why values are missing. If the gap is related to the value itself, dropping rows biases the data.
2. Pick the fill by data type and shape, then keep a marker of what was missing.
3. For extreme values, check whether they are errors, cases outside the model's purpose, or real cases it must serve.
4. Remove the first two kinds. Clip or keep the third.

| Situation | Choice |
|---|---|
| Number, roughly symmetric values | Mean |
| Number with outliers or a long tail | Median |
| Category without an order | Most frequent value, own label or predicted class |
| Column related to other columns | Model-based imputation, such as regression, k-nearest neighbor or Glue FillMissingValues |
| Few incomplete rows, missing by chance | Dropping them is simple |
| Data is scarce, or the gap has a pattern | Impute instead of dropping |

| Extreme value | Choice |
|---|---|
| Confirmed error | Remove or correct |
| Outside what the model should predict | Remove or filter |
| Real case the model must handle | Clip or keep |

### Exam cues

- If the question says skewed column or extreme values, think median, because it is robust to outliers.
- If the question says preserve relations between columns, think model-based imputation, because a mean or median ignores the other columns.
- If the question says few records are available, avoid dropping rows, because each one carries data.
- If the question says keep only values in a known range, think filters, because no statistics are needed.

### Remember

- Mean and median are for numbers only.
- IQR is the range of the middle 50% of the values.
- Clip keeps the row. Remove drops it.

> **Trap:** An outlier is not always an error. Removing real rare cases makes the model weakest where it may matter most.
