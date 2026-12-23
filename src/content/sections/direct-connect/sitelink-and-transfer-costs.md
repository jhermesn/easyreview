---
title: SiteLink and what Direct Connect data transfer costs
level: professional
order: 60
facts:
  - id: sitelink
    text: SiteLink sends data between Direct Connect locations without passing through an AWS Region; it needs BGP and private or transit virtual interfaces attached to the same Direct Connect gateway.
    source: https://aws.amazon.com/directconnect/faqs/
  - id: sitelink-enable
    text: SiteLink is enabled per virtual interface, at two or more virtual interfaces in two or more Direct Connect locations.
    source: https://aws.amazon.com/directconnect/faqs/
  - id: sitelink-off
    text: A Direct Connect gateway does not advertise on-premises prefixes learned on a virtual interface without SiteLink to the SiteLink virtual interfaces; public interfaces and private ones on a virtual private gateway cannot use SiteLink.
    source: https://aws.amazon.com/blogs/networking-and-content-delivery/introducing-aws-direct-connect-sitelink/
  - id: sitelink-price
    text: SiteLink costs 0.50 USD per hour for each virtual interface that has it enabled, even without traffic, plus a per-GB SiteLink data transfer charge.
    source: https://aws.amazon.com/directconnect/pricing/sitelink/
  - id: payg
    text: Pay-as-you-go Direct Connect charges port hours while a port is provisioned and data transfer out by source Region and location; data transfer in costs nothing.
    source: https://aws.amazon.com/directconnect/pricing/
  - id: port-rates
    text: Outside Japan, a dedicated 1 Gbps port lists at 0.30 USD per hour and a 10 Gbps port at 2.25 USD per hour, and an AWS pricing example bills 0.02 USD per GB out from US East (Ohio).
    source: https://aws.amazon.com/directconnect/pricing/
  - id: internet-rate
    text: Data transfer out over Site-to-Site VPN is billed at standard AWS rates; an AWS example in US East (Ohio) pays 0.09 USD per GB after the first free 100 GB.
    source: https://aws.amazon.com/vpn/pricing/
  - id: who-pays
    text: The port owner pays port hours; on private interfaces the account owning the sending resources pays data transfer out, and on transit interfaces the VPC owner does, plus Transit Gateway charges.
    source: https://aws.amazon.com/directconnect/faqs/
  - id: public-vif
    text: Over a public virtual interface, transfer to public prefixes that the same payer account owns and advertises there is billed to the resource owner at the Direct Connect rate.
    source: https://aws.amazon.com/directconnect/faqs/
  - id: not-internet
    text: Direct Connect data transfer out covers only data sent to your Direct Connect location; transfer over the internet is billed at internet rates.
    source: https://aws.amazon.com/directconnect/pricing/
  - id: hosted-limits
    text: A hosted connection supports only one virtual interface, and a hosted virtual interface lets another account use your connection once that account accepts it.
    source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/hosted-vif.html
  - id: flat-rate
    text: Since September 2026, dedicated connections can use flat-rate billing, a fixed hourly rate with no per-GB data transfer out within the chosen tier; SiteLink traffic is not covered.
    source: https://aws.amazon.com/directconnect/pricing/flat-rate/
cards:
  - id: direct-connect-036
    q: "Two data centers each have Direct Connect and need to exchange traffic over the AWS network without entering a Region. What do you configure?"
    a: "Enable **SiteLink** on the private or transit virtual interfaces and attach them to one Direct Connect gateway."
    facts: [sitelink, sitelink-enable]
  - id: direct-connect-037
    q: "Two offices connect through private virtual interfaces on one Direct Connect gateway but cannot reach each other. SiteLink is off. Is this expected?"
    a: "Yes. Without SiteLink the gateway does not pass one site's prefixes to the other.\nEnable it on both interfaces."
    trap: true
    facts: [sitelink-off, sitelink-enable]
  - id: direct-connect-038
    q: "SiteLink is enabled on virtual interfaces that carry no traffic this month. Is there any SiteLink charge?"
    a: "Yes. Each enabled virtual interface is billed per hour, with data charged per GB on top."
    trap: true
    facts: [sitelink-price]
  - id: direct-connect-039
    q: "A company sends about 10 TB a month from US East (Ohio) to its data center. At the AWS example rates, does a 1 Gbps dedicated Direct Connect port cost less than a VPN over the internet?"
    a: "Yes, for transfer and port fees. The port is about 219 USD a month and saves about 0.07 USD per GB, so it pays off above roughly 3 TB.\nPartner and circuit fees come on top."
    facts: [port-rates, internet-rate]
  - id: direct-connect-040
    q: "A shared services account owns a Direct Connect transit virtual interface and Transit Gateway. An application account's VPC sends data on premises. Who pays the data transfer out?"
    a: "The account that owns the **VPC**. Transit Gateway charges come on top of Direct Connect transfer."
    facts: [who-pays]
  - id: direct-connect-041
    q: "A team expects Direct Connect to lower the bill for CloudFront and S3 downloads by internet users. Will it?"
    a: "No. Direct Connect rates apply to data sent to your Direct Connect location, not to internet users."
    trap: true
    facts: [not-internet]
  - id: direct-connect-042
    q: "A company needs several virtual interfaces on one Direct Connect link to separate environments. Can a hosted connection do that?"
    a: "No. A hosted connection supports one virtual interface.\nUse a dedicated connection, or more hosted connections."
    trap: true
    facts: [hosted-limits]
  - id: direct-connect-043
    q: "Data transfer over a 10 Gbps dedicated Direct Connect connection is very large and hard to predict. Which billing mode gives a fixed bill?"
    a: "**Flat-rate billing**: a fixed hourly rate with no per-GB transfer out within the tier. SiteLink traffic is billed separately."
    facts: [flat-rate]
---
Direct Connect cost and site-to-site connectivity are separate decisions. SiteLink turns the AWS network into a link between your own sites, and the bill depends on the port, the transfer and who sends it.

### How it works

1. To join sites, enable SiteLink on a private or transit virtual interface at each location and attach them to one Direct Connect gateway.
2. Without SiteLink, those sites do not reach each other through the gateway.
3. Estimate the bill from port hours, data transfer out and any SiteLink fees.
4. Compare with internet or VPN transfer rates to find the volume where the port pays off.
5. For high and unpredictable volume on dedicated connections, check flat-rate billing.

| Item | Who pays or what it costs |
|---|---|
| Port hours | Port owner, also when idle |
| Data in | Free |
| Data out, private interface | Owner of the sending resources |
| Data out, transit interface | VPC owner, plus Transit Gateway charges |
| SiteLink | Hourly per interface plus per GB |

### Exam cues

- If the question says connect branch sites over the AWS backbone, think SiteLink, because it links Direct Connect locations without passing through a Region.
- If the question says reduce a large outbound bill to a data center, think Direct Connect transfer rates against internet rates, because data sent over the connection costs less per GB.
- If the question says internet users download content, think CloudFront, because Direct Connect rates cover only data sent to your Direct Connect location.
- If the question says predictable cost on a dedicated port, think flat-rate, because it is a fixed hourly rate with no per-GB charge within the tier.

### Remember

- SiteLink: 0.50 USD per hour per enabled interface, plus per GB.
- Example: 1 Gbps port 0.30 USD per hour; 0.02 USD per GB out against 0.09 USD over the internet from Ohio.
- Data in is free.
- Hosted connection: one virtual interface.

> **Trap:** A low per-GB rate does not pay for the port at low volume. Compare port hours with the transfer saved.
