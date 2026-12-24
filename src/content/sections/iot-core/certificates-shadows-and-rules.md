---
title: "Device certificates, shadows and rules"
level: associate
order: 20
facts:
  - id: client-certificates
    text: "X.509 client certificates authenticate devices to AWS IoT over TLS."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/x509-client-certs.html
  - id: unique-certificate
    text: "AWS recommends a unique certificate for each device, so that a single device can be managed or have its certificate revoked."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/x509-client-certs.html
  - id: shadow-state
    text: "A device shadow makes the state of a device available to applications and other services whether the device is connected or not."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html
  - id: shadow-reconnect
    text: "An application can update a shadow while the device is offline; when the device reconnects, it receives the current shadow state and can change its own state to match."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html
  - id: shadow-desired
    text: "In a shadow document, desired holds the values that the device should change to."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/device-shadow-document.html
  - id: rules-actions
    text: "AWS IoT rules act on the MQTT topic stream: they filter or augment messages and send them to services such as DynamoDB, S3, SNS, SQS, Lambda, Kinesis and OpenSearch Service."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/iot-rules.html
  - id: rule-sql
    text: "A rule uses an SQL statement on a topic, such as SELECT with a WHERE condition, to choose the messages it acts on."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/iot-create-rule.html
  - id: rule-role
    text: "AWS IoT assumes an IAM role to access the resources that a rule action writes to."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/iot-create-rule.html
  - id: rule-streams
    text: "Rule actions can send device messages straight to a Kinesis data stream, a Firehose stream or a Step Functions state machine."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/iot-rule-actions.html
  - id: thing-name-variable
    text: "In an AWS IoT Core policy, iot:Connection.Thing.ThingName becomes the name of the registered thing. AWS IoT Core finds the thing through the certificate that the device presents."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/thing-policy-variables.html
  - id: attached-variable
    text: "iot:Connection.Thing.IsAttached set to true admits only devices whose certificate is attached to a thing in the registry."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/thing-policy-variables.html
  - id: client-id-variable
    text: "iot:ClientId holds the client ID that the device used to connect."
    source: https://docs.aws.amazon.com/iot/latest/developerguide/basic-policy-variables.html
cards:
  - id: iot-core-004
    q: "One device in a large AWS IoT Core fleet is stolen and must lose access at once, without touching the other devices. What makes this possible?"
    a: "A **unique X.509 certificate** for each device. Revoke the certificate of the stolen one.\nWith a shared certificate, revoking it would cut off the whole fleet."
    facts: [unique-certificate, client-certificates]
  - id: iot-core-005
    q: "An application must change a setting on a device that is often offline, using AWS IoT Core. How does the change reach the device?"
    a: "Write the new value as the **desired** state in the device shadow.\nWhen the device reconnects, it receives the shadow state and applies the change."
    facts: [shadow-desired, shadow-reconnect]
  - id: iot-core-006
    q: "An application must show the last known state of devices that are not connected to AWS IoT Core now. Should it query each device?"
    a: "No. Read the **device shadow**. It keeps the state available whether the device is connected or not."
    trap: true
    facts: [shadow-state]
  - id: iot-core-007
    q: "Only readings above a limit, published by devices to AWS IoT Core, must be stored in DynamoDB. What does this without a consumer application?"
    a: "An AWS IoT **rule**. Its SQL statement filters the messages and its action writes to the table."
    facts: [rules-actions, rule-sql]
  - id: iot-core-008
    q: "A device fleet must send telemetry to Kinesis Data Streams. Why put AWS IoT Core in front instead of giving each device access to the stream?"
    a: "AWS IoT Core authenticates each device with its own certificate and speaks MQTT.\nA rule then forwards the messages to the Kinesis stream, and shadows and other actions become available."
    facts: [client-certificates, unique-certificate, rules-actions, rule-streams]
  - id: iot-core-009
    q: "An AWS IoT Core rule matches messages, but nothing arrives in the target S3 bucket and the logs show access denied. Which permission should be checked?"
    a: "The **IAM role of the rule**. AWS IoT assumes it to write to the target.\nThe device certificate does not grant access to the bucket."
    trap: true
    facts: [rule-role]
  - id: iot-core-010
    q: "An AWS IoT Core policy limits each device to a topic with `${iot:ClientId}`. Why can a device with a valid certificate still reach the topic of another device, and what is stronger?"
    a: "The device chooses its own client ID, so it can send the ID of another one.\nAllow the connection only when the client ID equals `${iot:Connection.Thing.ThingName}`, and attach each certificate to its thing."
    trap: true
    facts: [client-id-variable, thing-name-variable, attached-variable]
---

AWS IoT Core does more than receive messages. Certificates identify each device, shadows keep its state while it is offline, and rules pass its messages to other AWS services without a consumer application.

### How it works

1. Give each device its own X.509 certificate. The device uses it to connect over TLS.
2. The device publishes messages to MQTT topics.
3. A rule selects messages from a topic with an SQL statement and runs its actions. AWS IoT assumes the IAM role of the rule to reach the target.
4. To change a device, an application writes the `desired` state to the shadow. The device applies it when it is connected.

| Need | Feature |
|---|---|
| Identify and revoke one device | Unique X.509 certificate |
| Read or change state while a device is offline | Device shadow |
| Filter messages and send them to an AWS service | Rule with an action |
| Run code next to the device | AWS IoT Greengrass |

### Exam cues

- If the question says devices with unreliable connections must receive a setting later, think device shadow, because it keeps the desired state until the device reconnects.
- If the question says store, queue or stream device messages without servers, think IoT rules, because an action writes to the service directly.
- If the question says large device fleet sending to Kinesis, think AWS IoT Core first, because it gives each device an identity and a rule forwards the data.
- If the question says one policy for many devices without impersonation, think thing policy variables, because AWS IoT Core resolves them through the certificate.

### Remember

- One certificate for each device.
- `desired` is the state the device should reach.
- A rule needs an IAM role for its target.
- `iot:ClientId` is what the device says. The thing name comes from the registry.

> **Trap:** A shadow is a stored copy of the state. Updating it does not change the device until the device receives the update and applies it.
