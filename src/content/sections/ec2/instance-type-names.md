---
title: Reading instance type names
level: associate
order: 15
facts:
  - id: series
    text: "The first letters of an EC2 instance type name give its series: C is compute optimized, M general purpose, R memory optimized, G graphics intensive and P GPU accelerated."
    source: https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html
  - id: parts
    text: "After the series come the generation number and the option letters, and the size follows the period, such as xlarge."
    source: https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html
  - id: options
    text: "Option letters describe the hardware: a means AMD processors, g AWS Graviton processors, i Intel processors, d instance store volumes and n network and EBS optimization."
    source: https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html
cards:
  - id: ec2-280
    q: "What do the Amazon EC2 instance type names c7g.xlarge and r7i.xlarge tell you?"
    a: "C is compute optimized with Graviton processors (g). R is memory optimized with Intel processors. The 7 is the generation and xlarge is the size."
    facts: [series, parts, options]
  - id: ec2-281
    q: "A batch job on Amazon EC2 keeps the CPU busy and has no GPU code. Should it run on a C or a P instance type?"
    a: "A C type, the compute optimized series. P types add GPUs that this job would not use."
    facts: [series]
  - id: ec2-282
    q: "An Amazon EC2 workload runs on m7g instances and now needs fast temporary storage on local disks. Which letter in a type name shows that the instance has them?"
    a: "**d**, as in m7gd. It marks instance store volumes."
    facts: [options]
---
An EC2 instance type name describes the hardware behind it. Read the letters and you can rule out most types before you open a specification page.

### How it works

1. The first letters give the series, which is what the type is good at.
2. The number is the generation.
3. The letters after the number are options, such as the processor maker or local disks.
4. The part after the period is the size.

| Part of c7gd.xlarge | Meaning |
|---|---|
| c | Compute optimized |
| 7 | Generation |
| g | AWS Graviton processors |
| d | Instance store volumes |
| xlarge | Size |

### Exam cues

- If the question says CPU-bound batch work with no GPU code, think a C type, because P types add accelerators that the work would not use.
- If the question says large data sets in memory, think an R type, because the series is memory optimized.

### Remember

- Series: C compute, M general purpose, R memory, P GPU.
- Processors: a for AMD, g for Graviton, i for Intel.
- d means local instance store, n means more network and EBS performance.

> **Trap:** The letter g has two meanings. As the series it means graphics intensive, and after the generation number it means Graviton processors.
