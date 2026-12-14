---
title: IAM operations and troubleshooting
level: associate
order: 180
facts:
  - id: date-window
    text: DateGreaterThan and DateLessThan with aws:CurrentTime can bound access to a time window.
    source: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html#Conditions_Date
cards:
  - id: iam-176
    q: "An IAM policy must allow access only during a scheduled maintenance window. Which condition should the operator configure?"
    a: "Use date conditions with aws:CurrentTime to bound access to the window, such as DateGreaterThan and DateLessThan."
    facts: [date-window]
---
IAM date conditions can restrict access to a maintenance window by comparing the request time with configured bounds.

### How it works

1. Use aws:CurrentTime as the time value for the condition.
2. Use DateGreaterThan and DateLessThan to bound the access window.

### Exam cues

- If the question says configure IAM access during a maintenance window, think date conditions on aws:CurrentTime, because DateGreaterThan and DateLessThan can bound access to that window.

### Remember

- DateGreaterThan sets the lower time bound.
- DateLessThan sets the upper time bound.
- Both conditions compare against aws:CurrentTime.

> **Trap:** A maintenance window has two bounds. Configure both the start and end date conditions.
