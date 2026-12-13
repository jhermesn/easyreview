---
title: "PLACEHOLDER ec2/operations-in-depth-3"
level: professional
order: 150
facts:
  - id: public-restart
    text: "EC2 releases an automatically assigned public IPv4 address when an instance stops or hibernates; a secondary network interface prevents automatic replacement at restart."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html
  - id: multiple-network-cards
    text: "On some EC2 instance types, placing interfaces on separate network cards can increase available network bandwidth."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/network-interface-attachments.html
  - id: cr-sharing
    text: "A Capacity Reservation cannot be transferred to another account, but eligible reservations can be shared."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
  - id: cr-host
    text: "Capacity Reservations cannot be used with Dedicated Hosts."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html
cards:
  - id: ec2-173
    q: "What happens to an EC2 automatic public IPv4 address after a stop and start when a secondary network interface is attached?"
    a: "The original address is released, and EC2 does not automatically assign a replacement."
    facts: [public-restart]
  - id: ec2-175
    q: "How can supported EC2 instances use multiple network cards to increase available bandwidth?"
    a: "Attach network interfaces to different network cards."
    facts: [multiple-network-cards]
  - id: ec2-170
    q: "Can an EC2 Capacity Reservation be transferred to another account or used on a Dedicated Host?"
    a: "It cannot be transferred or used on a Dedicated Host. Eligible reservations can be shared."
    facts: [cr-sharing, cr-host]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
