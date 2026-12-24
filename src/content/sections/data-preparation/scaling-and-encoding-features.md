---
title: Scaling, transforming and encoding features
level: associate
order: 60
facts:
  - id: min-max
    text: DataBrew MIN_MAX scaling maps numeric values to the interval from zero to one, while SCALE_BETWEEN uses specified lower and upper values.
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.data-science.html
  - id: standardization
    text: Standardized numeric features have mean zero and standard deviation one; Data Wrangler Standard Scaler subtracts the mean and scales to unit variance.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: robust
    text: Data Wrangler Robust Scaler uses statistics designed to resist outliers, while Min Max Scaler maps features to a chosen range.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: feature-creation
    text: AWS describes binning, splitting, calculated features and one-hot encoding as ways to create features; binning can convert numeric variables into categories.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/feature-engineering.html
  - id: crosses
    text: AWS feature transformation techniques include Cartesian products of features and domain-specific calculated features.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/feature-engineering.html
  - id: category-order
    text: Data Wrangler distinguishes ordered categories from categories without an inherent order and supports integer ordinal encoding or one-hot indicator representations.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: unseen-categories
    text: Data Wrangler categorical encodings are defined from categories present when the step is created; categories first encountered in a later job are handled as missing values by the configured invalid-handling strategy.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: datetime
    text: Data Wrangler datetime featurization can output separate date-part columns or a vector; AWS recommends cyclic embeddings for linear models and deep networks, and ordinal embeddings for tree algorithms.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: pca
    text: SageMaker AI PCA reduces dimensionality using new uncorrelated components formed from original features, ordered by how much variability they explain.
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/pca.html
  - id: selection
    text: Feature selection keeps a relevant subset of available features, with feature importance and correlation among the factors used to choose them.
    source: https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/feature-engineering.html
  - id: skew
    text: "DataBrew RESCALE_OUTLIERS_WITH_SKEW reduces distribution skew by applying a log or root transform."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.outliers.RESCALE_OUTLIERS_WITH_SKEW.html
  - id: similarity
    text: "Data Wrangler similarity encoding suits many or noisy categories: it builds low-dimensional embeddings in which similar strings get similar vectors."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-transform.html
  - id: dominance
    text: "For certain loss functions, scaling keeps a model from being dominated by the weight of a single feature; SageMaker AI Linear Learner has a normalization option for this."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/ll_how-it-works.html
  - id: bin-non-linear
    text: "Binning helps when a number's relation to the target is not linear, because each bin can then have its own linear relation with the target."
    source: https://docs.aws.amazon.com/machine-learning/latest/dg/data-transformations-reference.html#quantile-binning-transformation
  - id: quantile-bins
    text: "Quantile binning forms a chosen number of equal-size bins from the distribution of all values and replaces each number with its bin."
    source: https://docs.aws.amazon.com/machine-learning/latest/dg/data-transformations-reference.html#quantile-binning-transformation
  - id: dimensionality
    text: "Data becomes sparse as the number of dimensions grows, which harms statistical analysis (the curse of dimensionality); for SageMaker AI k-NN, dimension reduction is typical above 1,000 dimensions."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/k-nearest-neighbors.html
cards:
  - id: data-preparation-041
    q: An AWS Glue DataBrew numeric feature must lie between zero and one. Which scaling strategy fits?
    a: MIN_MAX. SCALE_BETWEEN is available when different bounds are required.
    facts: [min-max]
  - id: data-preparation-042
    q: A SageMaker Data Wrangler numeric transform must center a column and scale it to unit variance. Which scaler fits?
    a: Standard Scaler. It subtracts the mean and scales to unit variance.
    facts: [standardization]
  - id: data-preparation-043
    q: A SageMaker Data Wrangler numeric column needs scaling based on statistics resistant to extreme values. Which scaler fits?
    a: Robust Scaler, which uses statistics designed to resist outliers.
    facts: [robust]
  - id: data-preparation-044
    q: In AWS feature engineering, what does binning do to a numeric variable?
    a: It represents numeric values as categories, creating a categorical feature.
    facts: [feature-creation]
  - id: data-preparation-045
    q: A SageMaker Data Wrangler encoder is defined before a new category appears. Will the later job automatically learn that category's encoding?
    a: No. The new category is treated as missing and follows the invalid-handling strategy.
    trap: true
    facts: [unseen-categories]
  - id: data-preparation-046
    q: A SageMaker Data Wrangler datetime feature is intended for a linear model. Which embedding mode does AWS recommend?
    a: Cyclic. AWS recommends ordinal datetime embeddings for tree algorithms.
    facts: [datetime]
  - id: data-preparation-047
    q: A SageMaker AI pipeline must retain a subset of existing features for interpretation. Is PCA the same operation?
    a: No. Feature selection retains a subset; PCA creates components combining original features.
    trap: true
    facts: [pca, selection]
  - id: data-preparation-048
    q: Which SageMaker Data Wrangler categorical encoding can represent unordered categories with separate indicators?
    a: One-hot encoding. Ordinal categories have an inherent order and can be represented with integer encodings.
    facts: [category-order]
  - id: data-preparation-093
    q: "An AWS Glue DataBrew amount column is heavily right-skewed. Which kind of transform reduces the skew?"
    a: "A log or root transform, as applied by RESCALE_OUTLIERS_WITH_SKEW."
    facts: ["skew"]
  - id: data-preparation-094
    q: "A SageMaker Data Wrangler column has thousands of categories with spelling variants. Which encoding fits better than one-hot?"
    a: "Similarity encoding. It gives similar strings similar low-dimensional vectors."
    facts: ["similarity"]
  - id: data-preparation-110
    q: "A SageMaker AI Linear Learner model uses income in thousands and age in years, and income outweighs age. What preparation step helps?"
    a: "**Scale the features**, for example with the algorithm's normalization option.\nA large range should not decide a feature's weight."
    facts: [dominance, standardization]
  - id: data-preparation-111
    q: "Risk is high for both low and high values of a number, and an Amazon SageMaker AI linear model fits poorly. Which feature change helps?"
    a: "**Bin** the number, so each range gets its own effect.\nThe cost is that differences inside a bin are lost."
    facts: [bin-non-linear, quantile-bins]
  - id: data-preparation-112
    q: "In data for Amazon SageMaker AI, bins of equal width on a skewed number leave some bins almost empty. Which binning avoids this?"
    a: "**Quantile binning**. It sets the edges from the distribution, so bins hold about the same number of rows."
    facts: [quantile-bins]
  - id: data-preparation-113
    q: "Does adding every available column always help a SageMaker AI k-NN model?"
    a: "No. With many dimensions the data becomes **sparse** and close neighbors mean less.\nSelect features or reduce dimensions first."
    trap: true
    facts: [dimensionality, selection]
---
Feature engineering selects and transforms model inputs. Scaling changes numeric ranges, encoding gives categories a numeric representation, and extraction creates features such as principal components.

### How it works

1. Choose numeric scaling according to the desired range or statistics. Min-max sets bounds; standard scaling centers and rescales; robust scaling uses statistics resistant to outliers.
2. Reduce skew with a log or root transform.
3. Create useful inputs from existing data through binning, splitting, calculated features or feature products. Bin a number when its relation to the target is not linear.
4. Encode categories with attention to their natural order. Set invalid handling for categories that were absent when the encoder was defined.
5. Choose datetime embeddings for the model family. Reduce dimensionality with PCA when composite components fit the task, or select a subset when existing features must remain.

| Goal | Technique |
|---|---|
| Map values to chosen bounds | Min-max scaling |
| Center and scale to unit variance | Standard scaling |
| Use statistics resistant to outliers | Robust scaling |
| Represent categories with indicators | One-hot encoding |
| Encode many or misspelled categories | Similarity encoding |
| Reduce skew | Log or root transform |
| Model a non-linear numeric relation | Binning |
| Same number of rows in each bin | Quantile binning |
| Create fewer composite features | PCA |
| Keep a subset of existing features | Feature selection |

### Exam cues

- If the question says numeric values must fit a fixed interval, think min-max scaling, because it maps values to bounds.
- If the question says one feature outweighs others because of its range, think scaling, because the range is not importance.
- If the question says too many columns and sparse data, think feature selection or dimension reduction.
- If the question says preserve existing feature identities, think feature selection, because PCA creates composite components.
- If the question says new categories appear in a later Data Wrangler job, think invalid handling, because the encoder's categories were fixed when the step was defined.

### Remember

- DataBrew MIN_MAX uses the interval from zero to one.
- Standardized features have mean zero and standard deviation one.
- Binning trades detail inside each bin for a simpler relation.
- PCA components are uncorrelated and ordered by explained variability.

> **Trap:** A numeric category code does not prove that categories have a natural order. Distinguish ordered categories from nominal categories before choosing an encoding.
