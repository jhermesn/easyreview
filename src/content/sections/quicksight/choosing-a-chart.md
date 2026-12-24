---
title: "Choosing a chart"
level: associate
order: 15
facts:
  - id: line
    text: "Line charts compare how one or more measures change over a period of time."
    source: https://docs.aws.amazon.com/quick/latest/userguide/line-charts.html
  - id: bar
    text: "A bar chart shows the values of a measure for each item of a dimension; clustered and stacked types add a second dimension."
    source: https://docs.aws.amazon.com/quick/latest/userguide/bar-charts.html
  - id: histogram
    text: "A histogram shows the distribution of one continuous measure by counting the values in each bin, and outliers appear off to the side."
    source: https://docs.aws.amazon.com/quick/latest/userguide/histogram-charts.html
  - id: box
    text: "A box plot summarizes a distribution with its median, quartiles, minimum and maximum."
    source: https://docs.aws.amazon.com/quick/latest/userguide/box-plots.html
  - id: scatter
    text: "A scatter plot places items by two measures, one on each axis, and bubble size can show a third measure."
    source: https://docs.aws.amazon.com/quick/latest/userguide/scatter-plot.html
  - id: pie
    text: "Pie charts are best for the percentage of a total when there are few items and precision is not important."
    source: https://docs.aws.amazon.com/quick/latest/userguide/pie-chart.html
  - id: tree
    text: "A tree map draws one rectangle per item, sized by its share of the whole, and color can show another measure."
    source: https://docs.aws.amazon.com/quick/latest/userguide/tree-map.html
cards:
  - id: quicksight-062
    q: "An AWS Quick Sight dashboard must show how endpoint latency changes from day to day. Which visual fits?"
    a: "A **line chart**. It is made for measures over a period of time."
    facts: [line]
  - id: quicksight-063
    q: "An analyst wants the shape of the distribution of one numeric feature in AWS Quick Sight. Bar chart or histogram?"
    a: "**Histogram**. It counts the values of a continuous measure in bins.\nA bar chart compares a measure between categories."
    trap: true
    facts: [histogram, bar]
  - id: quicksight-064
    q: "Which AWS Quick Sight visual shows whether two numeric measures move together?"
    a: "A **scatter plot**, with one measure on each axis."
    facts: [scatter]
  - id: quicksight-065
    q: "An AWS Quick Sight author must compare the median and quartiles of a measure between groups. Which visual fits?"
    a: "A **box plot**.\nA bar chart of averages would hide the spread."
    facts: [box, bar]
  - id: quicksight-066
    q: "An AWS Quick Sight visual must show the share of the total for about 60 items. Pie chart or tree map?"
    a: "**Tree map**, where rectangle size is the share.\nA pie chart is best with few items."
    facts: [tree, pie]
---
A chart answers one kind of question. Decide first whether you ask about time, categories, a distribution, a relation or a share, and the visual type follows.

### How it works

1. Name the question the reader has.
2. Count the measures and dimensions it needs.
3. Pick the visual type and drop the ones that answer another question.

| Question | Visual |
|---|---|
| How does it change over time? | Line chart |
| Which category is larger? | Bar chart |
| How are the values of one measure spread? | Histogram |
| What are the median and quartiles of each group? | Box plot |
| Do two measures move together? | Scatter plot |
| What is the share of a few items? | Pie chart |
| What is the share of many items? | Tree map |

### Exam cues

- If the question says trend, think line chart, because time runs along one axis.
- If the question says distribution of a feature, think histogram, because it counts values in bins.
- If the question says relation between two numeric features, think scatter plot, because each axis holds one of them.

### Remember

- Histogram: one continuous measure. Bar chart: a measure for each category.
- A box plot shows median and quartiles.
- Pie charts suit few items.

> **Trap:** A histogram looks like a bar chart, but its bars are ranges of one number, not categories.
