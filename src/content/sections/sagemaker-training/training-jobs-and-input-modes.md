---
title: Training jobs, storage and input modes
level: associate
order: 10
facts:
  - id: job-request
    text: "A CreateTrainingJob request names the algorithm image, an IAM role, the input data channels, the instances and their storage, the S3 output location and a stopping condition."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrainingJob.html
  - id: released
    text: "Without a keep alive period for a warm pool, the provisioned resources of a training job spin down after the job completes."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/train-warm-pools.html
  - id: sources
    text: "Training data can come from Amazon S3, Amazon EFS or Amazon FSx for Lustre, and it must be in the same Region as the training job."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html
  - id: file-mode
    text: "File mode is the default: it downloads the whole dataset before training starts, so the instance needs enough storage to hold all of it."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html
  - id: fastfile
    text: "Fast file mode streams S3 objects on demand as files, so training starts without a full download. It works best with sequential reads and takes S3 prefixes, not manifest files. It has largely replaced pipe mode, which streams S3 data into a named pipe that the code reads."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html
  - id: fsx
    text: "FSx for Lustre suits datasets too large for file mode, many small files that are hard to combine, or random reads."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-best-practices.html
  - id: fsx-s3
    text: "An FSx for Lustre file system linked to an S3 bucket presents the S3 objects as files and can write data back to S3."
    source: https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html
  - id: shards
    text: "Many small files slow the file mode download, so AWS suggests packing them into larger files with formats such as TFRecord, WebDataset or RecordIO."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-best-practices.html
  - id: file-systems
    text: "A job that reads FSx for Lustre or EFS must connect to a VPC, using a subnet in the Availability Zone of an FSx file system. For EFS, the data must already be there before training."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html
  - id: distribution
    text: "For S3 data, FullyReplicated copies the whole dataset to every instance, and ShardedByS3Key gives each instance a share of the objects."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_S3DataSource.html
  - id: manifest
    text: "A manifest file lists the object keys to train on. An augmented manifest is a JSON Lines file with data and metadata, and its channel must use pipe mode."
    source: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_S3DataSource.html
  - id: s3-endpoint
    text: "An S3 gateway endpoint gives a VPC access to S3 without an internet gateway or NAT device, at no additional charge."
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html
  - id: express
    text: "A training job can read an S3 Express One Zone directory bucket in file, fast file or pipe mode, which lets the storage sit close to the training compute."
    source: https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data.html
cards:
  - id: sagemaker-training-001
    q: "A SageMaker training job in File mode fails because the instance has no room for the dataset. Which input mode streams the S3 objects and keeps file access?"
    a: "**Fast file mode** (`FastFile`).\nObjects are read on demand, so the dataset need not fit on the volume."
    facts: [fastfile, file-mode]
  - id: sagemaker-training-002
    q: "A SageMaker training job reads large files from S3 in order and spends a long time downloading before it starts. What is the simplest change?"
    a: "Set the channel to **FastFile** mode.\nNo file system or VPC is needed, and training starts before a full download."
    facts: [fastfile, file-systems]
  - id: sagemaker-training-003
    q: "A SageMaker training job reads millions of small files at random, and they cannot easily be combined. Fast file mode or FSx for Lustre?"
    a: "**FSx for Lustre**.\nFast file mode works best with sequential reads, and AWS points to FSx for this pattern."
    trap: true
    facts: [fsx, fastfile]
  - id: sagemaker-training-004
    q: "A SageMaker training job must read from an FSx for Lustre file system. What network settings does the job need?"
    a: "A **VPC configuration** with a subnet in the file system's **Availability Zone**, plus security groups."
    facts: [file-systems]
  - id: sagemaker-training-005
    q: "Training data for a SageMaker job sits only on an EBS volume snapshot. Can the job use the snapshot as its data source?"
    a: "**No**. The sources are S3, EFS or FSx for Lustre.\nRestore the volume on an instance and copy the data to S3."
    trap: true
    facts: [sources]
  - id: sagemaker-training-006
    q: "A SageMaker training job uses 4 instances, and each one should read a different part of the S3 objects. Which setting does this?"
    a: "`S3DataDistributionType` set to **ShardedByS3Key**.\n`FullyReplicated` would copy everything to all four."
    facts: [distribution]
  - id: sagemaker-training-007
    q: "A SageMaker training job in File mode is slow to start because the data is many tiny S3 objects. How can the data be changed?"
    a: "Pack them into larger **shards**, such as TFRecord, WebDataset or RecordIO files.\nEach small file is otherwise downloaded on its own."
    facts: [shards]
  - id: sagemaker-training-008
    q: "A SageMaker training job takes its channel from an augmented manifest file. Which input mode must the channel use?"
    a: "**Pipe** mode.\nFast file mode does not support augmented manifests."
    trap: true
    facts: [manifest, fastfile]
  - id: sagemaker-training-009
    q: "A SageMaker training job in private subnets reads S3 through a NAT gateway. How can the S3 traffic avoid NAT?"
    a: "Add an **S3 gateway endpoint** to the VPC.\nIt needs no NAT device and has no additional charge."
    facts: [s3-endpoint]
  - id: sagemaker-training-010
    q: "A dataset is already stored in Amazon EFS. Can a SageMaker training job read it there, and what must the job have?"
    a: "**Yes**, EFS is a data source, so no copy to S3 is needed first.\nThe job must connect to a **VPC** that reaches the file system."
    facts: [sources, file-systems]
  - id: sagemaker-training-070
    q: "A SageMaker training job streams from S3 with fast file mode, and request latency is the bottleneck. The team wants faster storage without running a file system. What fits?"
    a: "An **S3 Express One Zone** directory bucket near the training compute.\nThe job keeps fast file mode; file and pipe mode work with it too."
    facts: [express]
---
A training job is one run of training on managed compute. You describe the image, the data, the machines and where the result goes. The choice of data source and input mode decides how fast the job starts and how well the GPUs are fed.

### How it works

1. The job pulls the container image and starts the instances.
2. Each channel is downloaded, streamed or mounted, depending on the source and mode.
3. The training code runs until it ends or hits the stopping condition.
4. The model goes to the S3 output path and the instances are released.

| Option | Choose when | Watch out |
|---|---|---|
| File mode | Small dataset | Full download first, disk must hold it |
| Fast file mode | Larger files read in order | Random reads are slower |
| Pipe mode | Code already reads a FIFO, or augmented manifest | Code must support it |
| S3 Express One Zone, any of the three modes | S3 latency is the limit | Data is in one Availability Zone |
| FSx for Lustre | Many small files, random reads, very large data | Needs a VPC |
| Amazon EFS | Data already lives there | Needs a VPC |

### Exam cues

- If the question says start fast without changing how the script opens files, think fast file mode, because it looks like a file system.
- If the question says many small files and random access, think FSx for Lustre, because it delivers very high throughput and IOPS.
- If the question says avoid NAT charges for S3 access from a VPC, think S3 gateway endpoint.
- If the question says lower S3 latency and no file system to run, think S3 Express One Zone, because the input mode can stay the same.
- If the question says each instance trains on different objects, think ShardedByS3Key.

### Remember

- File mode is the default.
- Sources: S3, EFS, FSx for Lustre, all in the job's Region.
- Augmented manifest: pipe mode only.
- Without a warm pool, instances spin down when the job completes.

> **Trap:** More instances do not split the data by themselves. With FullyReplicated each instance receives all of it.
