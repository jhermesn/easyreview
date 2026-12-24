---
title: DataBrew profiles and quality rulesets
level: associate
order: 20
facts:
  - id: profile-purpose
    text: A DataBrew profile job evaluates a dataset and writes profiling results to S3.
    source: https://docs.aws.amazon.com/databrew/latest/dg/jobs.profile.html
  - id: recipe-purpose
    text: A DataBrew recipe job cleans and normalizes data by applying transformations and writing results to an output location.
    source: https://docs.aws.amazon.com/databrew/latest/dg/jobs.recipe.html
  - id: profile-output
    text: DataBrew profile jobs save results in S3, and profile and validation results can be inspected in the DataBrew console.
    source: https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html
  - id: column-statistics
    text: DataBrew column profiling supports missing and distinct value counts, minimum, maximum, mean, median, distributions and outlier detection.
    source: https://docs.aws.amazon.com/databrew/latest/dg/profile.configuration.html
  - id: cross-column-statistics
    text: DataBrew supports dataset duplicate-row counts and Pearson correlations between selected numeric columns.
    source: https://docs.aws.amazon.com/databrew/latest/dg/profile.configuration.html
  - id: rule-threshold
    text: "A DataBrew rule can check aggregates, such as a maximum or a share of missing values, or row values such as ranges and prefixes with a passing threshold; one unmet rule fails the ruleset."
    source: https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html
  - id: validation-job
    text: Multiple DataBrew rulesets can belong to a dataset, and a profile job can evaluate one or more of them and produce a validation report alongside the profile.
    source: https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html
  - id: simple-types
    text: DataBrew column quality rules support simple types such as strings and numbers, but not complex types such as arrays or structures.
    source: https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html
  - id: validation-events
    text: DataBrew emits a validation event for each evaluated ruleset, with SUCCEEDED, FAILED or ERROR and the report location; EventBridge can match these events to trigger actions.
    source: https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-rules.html
  - id: pii-option
    text: DataBrew profile entity detection is disabled when EntityDetectorConfiguration is absent; configuration selects which personally identifiable information types to detect.
    source: https://docs.aws.amazon.com/databrew/latest/dg/profile.configuration.html
  - id: narrow-profile
    text: DataBrew ProfileColumns selects columns by name or pattern, and IncludedStatistics restricts which evaluations a profile job performs.
    source: https://docs.aws.amazon.com/databrew/latest/dg/profile.configuration.html
cards:
  - id: data-preparation-009
    q: An AWS Glue DataBrew workflow needs missing-value statistics before choosing cleanup steps. Which job type fits?
    a: A profile job. It evaluates data; a recipe job performs the transformations.
    facts: [profile-purpose, recipe-purpose, column-statistics]
  - id: data-preparation-010
    q: An AWS Glue DataBrew ruleset has been created for a dataset. What must run to obtain validation results?
    a: A profile job configured with that ruleset. Creating the ruleset alone does not evaluate it.
    trap: true
    facts: [validation-job]
  - id: data-preparation-011
    q: An AWS Glue DataBrew rule accepts a comparison when enough rows satisfy it. Must every row pass?
    a: No. A row-level check can use a passing proportion; the configured rule criteria determine success.
    trap: true
    facts: [rule-threshold]
  - id: data-preparation-012
    q: How can an AWS Glue DataBrew pipeline react to failed quality validation?
    a: Match the ruleset validation event in EventBridge and trigger the next action using its validation state.
    facts: [validation-events]
  - id: data-preparation-013
    q: Does AWS Glue DataBrew profile personally identifiable information when EntityDetectorConfiguration is missing?
    a: No. Configure entity detection and the entity types to inspect.
    trap: true
    facts: [pii-option]
  - id: data-preparation-014
    q: An AWS Glue DataBrew profile needs only selected columns and a few metrics. Which settings limit the work?
    a: ProfileColumns and IncludedStatistics. They select columns and evaluations.
    facts: [narrow-profile]
  - id: data-preparation-015
    q: Can an AWS Glue DataBrew column quality rule directly validate an array column?
    a: No. Column quality rules apply to simple types, not arrays or structures.
    trap: true
    facts: [simple-types]
  - id: data-preparation-016
    q: Which AWS Glue DataBrew profile metrics inspect duplicated records and relationships between numeric columns?
    a: Duplicate-row counts and Pearson correlations between selected numeric columns.
    facts: [cross-column-statistics]
---
AWS Glue DataBrew profiles describe a dataset before cleanup. A ruleset adds acceptance criteria, so a profile run can report both the data's characteristics and whether it meets those criteria.

### How it works

1. Select the dataset and the columns and statistics to evaluate.
2. Define quality rules for simple columns. Use aggregate checks or a required passing proportion for row comparisons.
3. Attach the dataset's rulesets to a profile job and run it.
4. Inspect the profile and validation report in the console or S3. Route validation events through EventBridge when another action depends on the result.

| Configuration | Use |
|---|---|
| ProfileColumns | Limit which columns are evaluated |
| IncludedStatistics | Limit which statistics are calculated |
| EntityDetectorConfiguration | Enable detection of selected PII types |
| Rulesets | Define acceptance criteria for profile job validation |

### Exam cues

- If the question says measure missing values before cleaning, think profile job, because it gathers statistics.
- If the question says alert when a quality check fails, think ruleset validation event, because it contains the result and report location.
- If the question says detect personal information, think explicit entity configuration, because detection is disabled without it.

### Remember

- A profile job evaluates rulesets; a recipe job transforms data.
- One dataset can have multiple rulesets.
- Column quality rules apply to simple types.

> **Trap:** A completed profile run and a passed quality check are different signals. Inspect the ruleset's validation state before proceeding.
