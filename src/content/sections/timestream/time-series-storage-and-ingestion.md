---
title: Time series databases on AWS
level: professional
order: 10
facts:
  - id: live-closed
    text: "Timestream for LiveAnalytics closed to new customers on June 20, 2025; existing customers can keep using it."
    source: https://docs.aws.amazon.com/timestream/latest/developerguide/AmazonTimestreamForLiveAnalytics-availability-change.html
  - id: live-tiers
    text: "Timestream for LiveAnalytics is serverless, keeps recent data in a memory store and moves historical data to a magnetic store by retention policy."
    source: https://docs.aws.amazon.com/timestream/latest/developerguide/what-is-timestream.html
  - id: influx-versions
    text: "Timestream for InfluxDB is managed InfluxDB, offering InfluxDB 3 Core and Enterprise for new workloads and InfluxDB 2 for existing InfluxDB 2 workloads."
    source: https://aws.amazon.com/timestream/faqs/
  - id: influx-clients
    text: "Timestream for InfluxDB runs instances or clusters in your VPC, and existing InfluxDB client libraries and Telegraf agents can point at its endpoint."
    source: https://aws.amazon.com/timestream/faqs/
  - id: tags-fields
    text: "InfluxDB indexes tags but not fields, so filtering on a tag is more efficient than filtering on a field."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/timestream-for-influxdb-well-architected-framework/performance-efficiency.html
  - id: cardinality
    text: "Cardinality is the number of unique tag value combinations; keep it low and put per-point unique identifiers in fields."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/timestream-for-influxdb-well-architected-framework/performance-efficiency.html
  - id: multi-az
    text: "A Timestream for InfluxDB Multi-AZ DB instance has one standby for failover, and the standby serves no read traffic."
    source: https://docs.aws.amazon.com/timestream/latest/developerguide/timestream-for-influx-managing-multi-az.html
  - id: iot-rule
    text: "An AWS IoT Core rule has an InfluxDB action that writes device telemetry to an InfluxDB database, with optional batching."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/influxdb-rule-action.html
  - id: retention
    text: "Setting retention on an InfluxDB bucket deletes data older than the retention period."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/timestream-for-influxdb-well-architected-framework/cost-optimization.html
  - id: downsampling
    text: "InfluxDB tasks can pre-aggregate data into other measurements or buckets for dashboards."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/timestream-for-influxdb-well-architected-framework/performance-efficiency.html
  - id: not-relational
    text: "Timestream for InfluxDB is not the right solution for a relational data model, or for queries that cannot filter by time."
    source: https://docs.aws.amazon.com/prescriptive-guidance/latest/timestream-for-influxdb-well-architected-framework/cost-optimization.html
  - id: prometheus
    text: "Amazon Managed Service for Prometheus is a serverless, Prometheus-compatible monitoring service for container metrics."
    source: https://docs.aws.amazon.com/prometheus/latest/userguide/what-is-Amazon-Managed-Service-Prometheus.html
cards:
  - id: timestream-001
    q: "A new AWS customer needs a managed time series database and plans to use Amazon Timestream. Which offering can it start with?"
    a: "**Timestream for InfluxDB**.\nTimestream for LiveAnalytics closed to new customers on June 20, 2025."
    trap: true
    facts: [live-closed, influx-versions]
  - id: timestream-002
    q: "A team runs open-source InfluxDB 2 with Telegraf agents and wants AWS to manage the database with little change. What fits?"
    a: "**Timestream for InfluxDB** with InfluxDB 2.\nExisting clients and Telegraf point at the new endpoint."
    facts: [influx-versions, influx-clients]
  - id: timestream-003
    q: "An existing Amazon Timestream for LiveAnalytics customer asks where old data is kept after it leaves the memory store. What is the answer?"
    a: "In the **magnetic store**.\nRetention policies move data there from the memory store."
    facts: [live-tiers]
  - id: timestream-004
    q: "In Timestream for InfluxDB, every query filters by device location. Should location be stored as a tag or a field?"
    a: "As a **tag**.\nTags are indexed and fields are not."
    facts: [tags-fields]
  - id: timestream-005
    q: "A Timestream for InfluxDB schema tags every point with a unique request ID, and memory use keeps climbing. What should change?"
    a: "Store the ID as a field, not a tag.\nUnique tag values raise cardinality, which should stay low."
    facts: [cardinality]
  - id: timestream-006
    q: "A Timestream for InfluxDB instance is made Multi-AZ to take dashboard reads off the writer. Will that work?"
    a: "No. The single standby serves only failover.\nIt takes no read traffic."
    trap: true
    facts: [multi-az]
  - id: timestream-007
    q: "Devices publish readings to AWS IoT Core that must land in Timestream for InfluxDB without custom code. What should the team use?"
    a: "An IoT rule with the **InfluxDB action**, batching points if useful."
    facts: [iot-rule]
  - id: timestream-008
    q: "A team using Timestream for InfluxDB wants recent data at full detail and only averages for older data. Which two features help?"
    a: "**Tasks** to write the averages to another bucket, and **retention** on the detailed bucket."
    facts: [downsampling, retention]
  - id: timestream-009
    q: "Kubernetes workloads expose Prometheus metrics and the team wants to keep PromQL without running servers. Is Timestream the natural choice?"
    a: "No. Use **Amazon Managed Service for Prometheus**.\nIt is serverless and Prometheus-compatible."
    trap: true
    facts: [prometheus]
---
Time series data arrives in time order, is rarely changed, is read by time range and loses value as it ages. A database built for it indexes by time and lets old detail expire. Readings from devices and servers are the usual case.

### How it works

1. A point has a measurement name, tags that describe the source, fields with values, and a time stamp.
2. Writers send points from clients, Telegraf agents or an IoT rule.
3. Queries select a time range and filter on tags.
4. Retention deletes old points, after tasks have kept the summaries you need.

| Need | Option |
|---|---|
| New time series work | Timestream for InfluxDB |
| Existing InfluxDB code and Telegraf | Timestream for InfluxDB |
| Existing LiveAnalytics workload | Timestream for LiveAnalytics |
| Prometheus metrics from containers | Amazon Managed Service for Prometheus |
| Relational model | A relational database |

### Exam cues

- If the question says sensor or metric data for a new customer, think Timestream for InfluxDB, because LiveAnalytics is closed to new customers.
- If the question says serverless with memory and magnetic tiers, think Timestream for LiveAnalytics, because an older question may still describe it.
- If the question says PromQL, think Amazon Managed Service for Prometheus, because it is compatible with Prometheus.

### Remember

- LiveAnalytics closed to new customers: June 20, 2025.
- Tags are indexed, fields are not. Keep cardinality low.
- Multi-AZ: one standby, no reads.
- Instances live in your VPC.

> **Trap:** "Amazon Timestream" alone can mean either engine. Older material describes the serverless one, which a new customer cannot choose.
