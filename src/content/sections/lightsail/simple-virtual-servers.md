---
title: Simple virtual servers
level: foundational
order: 10
facts:
  - id: purpose
    text: Amazon Lightsail is the easiest way to get started with AWS for anyone who needs to build websites or web applications.
    source: https://docs.aws.amazon.com/lightsail/latest/userguide/what-is-amazon-lightsail.html#what-is-amazon-lightsail
  - id: bundle
    text: Lightsail includes instances (virtual private servers), container services, managed databases, CDN distributions, load balancers, SSD block storage, static IP addresses, DNS management and snapshots, for a low, predictable monthly price.
    source: https://docs.aws.amazon.com/lightsail/latest/userguide/what-is-amazon-lightsail.html#what-is-amazon-lightsail
  - id: wordpress-blueprint
    text: A Lightsail WordPress blueprint provides a prepackaged operating system and WordPress application for a new instance.
    source: https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-quick-start-guide-wordpress.html
  - id: instance-updates
    text: "AWS does not update or patch the operating system or the applications on a Lightsail instance after it is created; the customer keeps software such as WordPress up to date."
    source: https://docs.aws.amazon.com/lightsail/latest/userguide/amazon-lightsail-update-wordpress-software.html
cards:
  - id: lightsail-004
    q: How can a user launch a preconfigured WordPress instance in Amazon Lightsail?
    a: Select a WordPress blueprint when creating the instance.
    facts: [wordpress-blueprint]
  - id: lightsail-001
    q: A small business wants to launch a WordPress website on AWS quickly, for a fixed, predictable monthly price. Which AWS service fits?
    a: Amazon Lightsail, which bundles a virtual server, storage and networking at a low monthly price.
    facts: [purpose, bundle]
  - id: lightsail-002
    q: What does Amazon Lightsail include besides virtual private servers?
    a: Container services, managed databases, CDN distributions, load balancers, block storage, static IPs, DNS management and snapshots.
    facts: [bundle]
  - id: lightsail-003
    q: Is Amazon Lightsail the best fit for a large application that needs fine-grained control of instance types and networking?
    a: No. Lightsail is the simple, fixed-price way to start; Amazon EC2 and Amazon VPC give full control.
    trap: true
    facts: [purpose]
  - id: lightsail-005
    q: "Who updates the operating system and WordPress on an Amazon Lightsail instance?"
    a: "The customer. AWS does not patch the operating system or the applications after the instance is created."
    trap: true
    facts: [instance-updates]
---
Amazon Lightsail packages a virtual server with storage, networking and optional databases into simple plans with a fixed monthly price. It suits simple websites, blogs and small applications.

### How it works

1. Pick a plan and an image, such as an operating system or an application like WordPress.
2. Lightsail launches the server with storage, a static IP and DNS options.
3. Add managed databases, load balancers or a CDN as the project grows.

### Exam cues

- If the question says launch a preconfigured WordPress instance, think a Lightsail WordPress blueprint, because it packages the application with an operating system.
- If the question says simple website, low predictable monthly price, little AWS experience, think Amazon Lightsail.

### Remember

- Fixed monthly price; everything bundled.
- You patch the operating system and applications on your Lightsail instances.

> **Trap:** Lightsail trades flexibility for simplicity. Complex architectures use EC2, VPC and the other services directly.
