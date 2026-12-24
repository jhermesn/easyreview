---
title: Forecasting, anomalies and recommendations
level: associate
order: 80
facts:
  - id: deepar
    text: DeepAR uses recurrent neural networks to train one model over many related time series and can forecast new series that resemble them; ARIMA and ETS fit one model to each series, and DeepAR scores its forecast distribution with weighted quantile loss.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html
  - id: deepar-single
    text: With a single time series, standard methods such as ARIMA or ETS might be more accurate than DeepAR, which starts to outperform them with hundreds of related series.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html
  - id: deepar-input
    text: "DeepAR training files use JSON Lines or Parquet records with start and target, plus optional cat (static categories) and dynamic_feat (time-varying features); a model trained with dynamic_feat needs it at inference, covering the prediction length."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html
  - id: deepar-context
    text: context_length sets how far back DeepAR looks and prediction_length how far ahead it forecasts; AWS recommends starting context_length at the prediction_length value.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html
  - id: deepar-split
    text: AWS evaluates DeepAR by training on each series without its last prediction_length points and testing on those later points.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html
  - id: canvas
    text: SageMaker Canvas can build time series forecasts and other models without you writing code.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/canvas.html
  - id: rcf
    text: Random Cut Forest is unsupervised and gives each point an anomaly score; a common practice treats scores more than three standard deviations from the mean as anomalous.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/randomcutforest.html
  - id: rcf-hp
    text: In Random Cut Forest, more num_trees reduces noise in scores, and 1/num_samples_per_tree should approximate the ratio of anomalous to normal data.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/rcf_how-it-works.html
  - id: ip-insights
    text: IP Insights is unsupervised and learns which IPv4 addresses go with which entities, such as user IDs, to score unusual sign-ins or activity.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ip-insights.html
  - id: supervised-fraud
    text: SageMaker AI XGBoost is a supervised algorithm that predicts a target variable from labeled examples, including binary classes.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html
  - id: recommend
    text: Amazon Personalize is a fully managed service that uses your data to generate item recommendations for your users.
    source: https://docs.aws.amazon.com/personalize/latest/dg/what-is-personalize.html
  - id: own-recommender
    text: Factorization Machines is a good choice for high-dimensional sparse tasks such as click prediction and item recommendation.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/fact-machines.html
  - id: deepar-lags
    text: "DeepAR also uses lagged values, so it looks further back than context_length; AWS advises giving it the entire series, not pieces, and says a large context_length is not needed."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html#deepar_best_practices
  - id: deepar-horizon
    text: "A DeepAR prediction_length above 400 makes the model slow and less accurate; to forecast further, aggregate the data to a lower frequency, such as 5 minutes in place of 1."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/deepar.html#deepar_best_practices
  - id: rcf-test
    text: "Random Cut Forest accepts an optional labeled test channel, used to compute accuracy, precision, recall and F1."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/randomcutforest.html
  - id: ip-input
    text: "IP Insights trains on CSV with an entity identifier in the first column and an IPv4 address in the second."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ip-insights.html
cards:
  - id: ai-ml-fundamentals-060
    q: A retailer has hundreds of related product sales series, some very short, and wants one SageMaker AI model for all. Which built-in algorithm fits?
    a: DeepAR. It trains jointly on related series and can forecast similar new ones.
    facts: [deepar]
  - id: ai-ml-fundamentals-061
    q: A team has one time series only and wants a forecast. Is SageMaker AI DeepAR automatically the best choice?
    a: "No. For a single series, ARIMA or ETS might be more accurate.\nDeepAR gains its advantage with many related series."
    trap: true
    facts: [deepar-single]
  - id: ai-ml-fundamentals-062
    q: A SageMaker AI DeepAR model was trained with a promotion flag in dynamic_feat. What must an inference request include?
    a: The flag values for the history and for the whole forecast horizon, so future values must be known.
    facts: [deepar-input]
  - id: ai-ml-fundamentals-063
    q: How should a team split time series data to test a SageMaker AI DeepAR model?
    a: "By time: hold out the last prediction_length points of each series and train on what comes before.\nA random split would let training see the future."
    trap: true
    facts: [deepar-split]
  - id: ai-ml-fundamentals-064
    q: A business analyst needs a sales forecast on AWS and writes no code. Which SageMaker AI option fits?
    a: SageMaker Canvas, which builds time series forecasts without code.
    facts: [canvas]
  - id: ai-ml-fundamentals-065
    q: A SageMaker AI team must flag unusual spikes in metrics and has no labeled anomalies. Which built-in algorithm fits, and what does it output?
    a: Random Cut Forest. It returns an anomaly score per point, and you decide the cut-off.
    facts: [rcf]
  - id: ai-ml-fundamentals-066
    q: About 0.4% of points are anomalies. Which SageMaker AI Random Cut Forest num_samples_per_tree value matches?
    a: "About 256, because 1/256 is roughly 0.4%."
    facts: [rcf-hp]
  - id: ai-ml-fundamentals-067
    q: Which SageMaker AI built-in algorithm scores a sign-in from an IP address that is unusual for that user?
    a: IP Insights.
    facts: [ip-insights]
  - id: ai-ml-fundamentals-068
    q: An online shop wants personalized product recommendations without building or training its own algorithm on AWS. What fits?
    a: Amazon Personalize, a fully managed recommendation service. Factorization Machines would mean training and hosting your own model.
    facts: [recommend, own-recommender]
  - id: ai-ml-fundamentals-069
    q: A team on SageMaker AI has thousands of transactions already labeled as fraud or not. Should it start with Random Cut Forest or XGBoost?
    a: XGBoost. Labels let a supervised classifier learn fraud directly, while Random Cut Forest only scores how unusual a point is.
    facts: [supervised-fraud, rcf]
  - id: ai-ml-fundamentals-088
    q: "A SageMaker AI DeepAR series has a yearly pattern. Must context_length cover a full year for the model to use it?"
    a: "No. DeepAR adds **lagged values** from before the context window.\nGive it the full history and keep `context_length` near the forecast length."
    trap: true
    facts: [deepar-lags, deepar-context]
  - id: ai-ml-fundamentals-089
    q: "A SageMaker AI DeepAR forecast on 1-minute data needs 2,000 steps and is slow and inaccurate. What should change?"
    a: "**Aggregate to a lower frequency**, so fewer steps cover the same time.\nAvoid a `prediction_length` above 400."
    facts: [deepar-horizon]
  - id: ai-ml-fundamentals-090
    q: "SageMaker AI Random Cut Forest trains without labels. How can a team still get precision and recall from the job?"
    a: "Add the optional **test channel with labeled data**.\nThe labels score the model; they do not train it."
    trap: true
    facts: [rcf, rcf-test]
---
These tasks have their own built-in tools: forecasting over time, spotting unusual points and suggesting items. Pick by the data shape and by whether labels exist.

### How it works

1. Forecasting: give the history per series, hold out the latest points and forecast ahead.
2. Anomaly detection: score each point, then choose where the cut-off sits.
3. Recommendations: use a managed service, or train a model on sparse interaction data.

| Need | Option |
|---|---|
| Many related series | DeepAR |
| One series, classic method | ARIMA or ETS |
| Forecast without code | SageMaker Canvas |
| Unusual values, no labels | Random Cut Forest |
| Unusual IP for a user | IP Insights |
| Recommendations, managed | Amazon Personalize |
| Recommendations, own model | Factorization Machines, Object2Vec |

### Exam cues

- If the question says many related series or new items with little history, think DeepAR, because it shares learning across series.
- If the question says anomalies with no labels, think Random Cut Forest, because it scores points without examples.
- If the question says suspicious IP address for a user, think IP Insights, because it learns usual pairs.
- If the question says labeled fraud examples exist, think a classifier such as XGBoost, because labels let you learn the target directly.

### Remember

- DeepAR: `start`, `target`, `cat`, `dynamic_feat`.
- DeepAR: keep `prediction_length` at 400 or less and give the full series.
- RCF: common cut-off is three standard deviations. A labeled test channel adds precision, recall and F1.
- IP Insights input: CSV with entity and IPv4 address.
- Split time series by time.

> **Trap:** Features known only after the fact cannot go into `dynamic_feat`, because inference needs their future values.
