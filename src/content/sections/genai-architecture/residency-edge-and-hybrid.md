---
title: Data residency, edge and hybrid designs
level: professional
order: 70
facts:
  - id: in-region
    text: With in-Region inference on Bedrock, requests never leave the Region you specify, which fits rules that require processing in one Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/models-region-compatibility.html
  - id: geo-global
    text: Geographic cross-Region inference keeps data processing within a geography, while global inference can use any supported commercial Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/models-region-compatibility.html
  - id: prefix-choice
    text: Some Regions belong to more than one geography; from Sydney the au prefix routes only among Australian Regions and apac can route to any supported Asia Pacific Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/models-region-compatibility.html
  - id: stored-destination
    text: With geographic inference, prompts and outputs might leave the source Region, and any of them stored for abuse detection are stored in the destination Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html
  - id: log-location
    text: Bedrock model invocation logging is off by default and supports only CloudWatch Logs or S3 destinations in the same account and Region.
    source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
  - id: local-rag
    text: For strict residency, an AWS example runs the whole RAG application on an Outposts rack, with a self-hosted model on EC2 and a local vector store, so documents stay on the rack.
    source: https://aws.amazon.com/blogs/machine-learning/implement-rag-while-meeting-data-residency-requirements-using-aws-hybrid-and-edge-services/
  - id: slm-template
    text: An AWS solution template deploys a self-managed small language model with RAG and an open embedding model entirely in Local Zones or on Outposts.
    source: https://aws.amazon.com/blogs/compute/build-rag-powered-ai-solutions-at-the-edge-with-aws-local-zones-and-outposts/
  - id: hybrid-agent
    text: In AWS's hybrid RAG example, an agent in the Region interprets each prompt and routes some requests to a model hosted in a Local Zone or on an Outpost.
    source: https://aws.amazon.com/blogs/machine-learning/implement-rag-while-meeting-data-residency-requirements-using-aws-hybrid-and-edge-services/
  - id: wavelength-edge
    text: Wavelength places compute and storage services at the edge of communications service providers' networks, for low latency to mobile devices and end users.
    source: https://docs.aws.amazon.com/wavelength/latest/developerguide/what-is-wavelength.html
  - id: local-zone-edge
    text: Local Zones place compute, storage, database and other selected AWS resources close to large population and industry centers.
    source: https://docs.aws.amazon.com/local-zones/latest/ug/what-is-aws-local-zones.html
  - id: greengrass-ml
    text: IoT Greengrass lets devices act locally on the data they generate and run predictions based on machine learning models.
    source: https://docs.aws.amazon.com/greengrass/v2/developerguide/what-is-iot-greengrass.html
  - id: private-dns
    text: On-premises networks cannot use the VPC's Route 53 Resolver directly; to reach a VPC endpoint from there you can use Route 53 Resolver endpoints and rules.
    source: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html
  - id: govcloud
    text: "Amazon Bedrock runs in both AWS GovCloud (US) Regions with some differences, for example no Bedrock Marketplace and no Data Automation in GovCloud (US-East); model availability differs by Region."
    source: https://docs.aws.amazon.com/govcloud-us/latest/UserGuide/govcloud-bedrock.html
  - id: rack-capacity
    text: "Compute and storage on an Outpost are finite and set by the racks installed, so plan for the first workloads, growth and spare capacity for failures."
    source: https://docs.aws.amazon.com/whitepapers/latest/aws-outposts-high-availability-design/aws-outposts-high-availability-design.html
  - id: wavelength-split
    text: "A Wavelength Zone can run the parts of an application that need low latency, while they keep using services in the parent Region."
    source: https://docs.aws.amazon.com/wavelength/latest/developerguide/what-is-wavelength.html
cards:
  - id: genai-architecture-054
    q: A regulation says Amazon Bedrock prompts must be processed in one named Region only. Which inference option fits?
    a: "**In-Region** inference in that Region.\nA geographic profile can use other Regions of the geography."
    facts: [in-region, geo-global]
  - id: genai-architecture-055
    q: Data must stay in Australia, and a team calling Amazon Bedrock from Sydney picks the apac inference profile. Is that safe?
    a: "**No**. `apac` can route to any supported Asia Pacific Region.\nThe `au` prefix routes only within Australia."
    facts: [prefix-choice]
    trap: true
  - id: genai-architecture-056
    q: A residency review of an Amazon Bedrock design checks only where the database rests. What about a geographic inference profile?
    a: "Check **processing and retention** too.\nPrompts may leave the source Region, and any kept for abuse detection stay in the destination Region."
    facts: [stored-destination]
  - id: genai-architecture-057
    q: A company enables Amazon Bedrock invocation logging for a workload in one Region. Where can the prompts in those logs be written directly?
    a: "To CloudWatch Logs or S3 in the **same account and Region**.\nCopies made later are part of the residency review."
    facts: [log-location]
  - id: genai-architecture-058
    q: Documents may not leave a company's building, and it still wants retrieval augmented answers on AWS hardware. What fits?
    a: "A **fully local RAG on Outposts**: self-hosted model on EC2, local embeddings and vector store."
    facts: [local-rag, slm-template]
  - id: genai-architecture-059
    q: A hybrid design uses an agent in an AWS Region that routes some prompts to a model on Outposts. No prompt may leave the site. Does it comply?
    a: "**No**. The agent in the Region **reads each prompt** to route it.\nUse a fully local design."
    facts: [hybrid-agent, local-rag]
    trap: true
  - id: genai-architecture-060
    q: A mobile application on a 5G network needs very low latency to a self-hosted model on AWS. Wavelength Zone or Local Zone?
    a: "**Wavelength**, which sits at the edge of the carrier's network.\nLocal Zones serve users near large population centers."
    facts: [wavelength-edge, local-zone-edge]
  - id: genai-architecture-061
    q: Factory machines must get predictions from a small model even without a connection to AWS. Which AWS IoT service fits?
    a: "**IoT Greengrass**.\nThe device acts locally and runs the prediction itself."
    facts: [greengrass-ml]
  - id: genai-architecture-062
    q: On-premises servers connected by Direct Connect cannot resolve the name of an Amazon Bedrock interface endpoint in a VPC. What can be added?
    a: "**Route 53 Resolver endpoints** and rules.\nThe VPC's own resolver is not usable from outside the VPC."
    facts: [private-dns]
  - id: genai-architecture-066
    q: "A design uses several Amazon Bedrock features in a commercial Region and must move to AWS GovCloud (US). What should be checked first?"
    a: "**Model and feature availability** in the GovCloud Region.\nBedrock runs there, but some features and models are missing."
    facts: [govcloud]
  - id: genai-architecture-067
    q: "A self-hosted model, an embedding model and a vector store will run on an AWS Outposts rack. Can the team add capacity on demand at peak, as in a Region?"
    a: "No. The rack's capacity is **finite**.\nSize it for all three plus growth and spare hosts before ordering."
    trap: true
    facts: [rack-capacity]
  - id: genai-architecture-068
    q: "A mobile app on a carrier network needs fast light processing and also a large model on Amazon Bedrock. How should the work be split?"
    a: "Run the light, latency-sensitive steps in the **Wavelength Zone** and call the model in the **parent Region**."
    facts: [wavelength-split]
---
Residency rules say where data may rest and where it may be processed. Edge and hybrid designs put the model or the data near users or on site when a Region alone does not meet the rule or the latency.

### How it works

1. List where data rests, where it is processed and where logs, vectors and backups are written.
2. Choose the widest inference scope the rule allows: one Region, one geography or global.
3. If data may not leave a site, run retrieval and the model there.
4. If only selected data may leave, send that part to the Region and keep the rest local.
5. Connect on premises privately and resolve endpoint names.

| Need | Place |
| --- | --- |
| Managed models, one Region | Bedrock in-Region |
| Data must stay on your premises | Self-hosted model on Outposts |
| Low latency near a city | Local Zones |
| Low latency to 5G mobile devices | Wavelength |
| Predictions on the device | IoT Greengrass |

### Exam cues

- If the question says one Region only, think in-Region inference, because a geographic profile can route elsewhere.
- If it says within the EU or another geography, think a geographic profile.
- If it says data cannot leave the site, think a self-hosted model and local retrieval.
- If it says the common case locally and hard cases in the Region, check that the rule lets that data leave.

A small model at the edge can handle routine work when the link is slow or the data must stay.

### Remember

- In-Region: one Region. Geographic: one geography. Global: anywhere supported.
- Invocation logs stay in the same account and Region.
- Fully local RAG keeps the model and vector store on the rack.
- Outposts capacity does not burst: size it before deployment.
- GovCloud (US): Bedrock in both Regions, fewer features.

> **Trap:** A hybrid design is not a local design. Check which component in the Region sees the prompt.
