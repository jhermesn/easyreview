---
title: Cutting the cost of content delivery
level: professional
order: 160
facts:
  - id: origin-free
    text: "Data transfer from AWS origins such as S3, EC2 or Elastic Load Balancing to CloudFront is free; CloudFront charges for data transfer out to viewers and for HTTP or HTTPS requests, with prices that vary by region."
    source: https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/
  - id: hit-ratio
    text: "Raising the cache hit ratio, for example with longer `max-age` values, fewer headers in the cache key and Origin Shield, serves more requests from CloudFront caches."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cache-hit-ratio.html
  - id: origin-shield
    text: "Origin Shield is an extra caching layer that lowers origin load and can reduce origin operating costs, and it has its own charge."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html
  - id: compression
    text: "CloudFront data transfer is billed on the amount served, so serving compressed objects can cost less."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html
  - id: price-class
    text: "A price class lowers delivery prices by using fewer edge locations, and viewers outside it may see higher latency."
    source: https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/
  - id: invalidation
    text: "The first 1,000 invalidation paths each month are free and each further path is charged, even when bundled in one request."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PayingForInvalidation.html
  - id: versioned
    text: "AWS recommends versioned file names for files that are updated often, which also avoids invalidation charges."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html
  - id: flat-rate
    text: "A flat-rate plan bundles CloudFront with services such as AWS WAF, DDoS protection, Route 53, CloudWatch Logs ingestion and S3 storage credits for a monthly price with no overage charges."
    source: https://aws.amazon.com/cloudfront/pricing/
  - id: payg
    text: "AWS says pay-as-you-go is better when you need full control of service features, custom configurations or features not in flat-rate plans, or expect large, predictable traffic spikes."
    source: https://aws.amazon.com/cloudfront/pricing/
  - id: flat-rate-limits
    text: "A distribution must disable features a flat-rate plan does not support, such as real-time access logs, before subscribing; Lambda@Edge can be used but is billed pay-as-you-go."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/flat-rate-pricing-plan.html
  - id: savings-bundle
    text: "The CloudFront Security Savings Bundle saves up to 30% for a one-year monthly spend commitment, covers CloudFront Functions and Lambda@Edge too, and includes some AWS WAF usage."
    source: https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/
  - id: custom-pricing
    text: "Discounted custom pricing requires committing to 10 TB or more of monthly data transfer for at least a year."
    source: https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/
  - id: wildcard-path
    text: "An invalidation path with the `*` wildcard is billed as one path, even when it removes thousands of files."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PayingForInvalidation.html
cards:
  - id: cloudfront-134
    q: "An Amazon CloudFront distribution serves large text files and the data transfer bill is high. What low-effort change cuts billed bytes?"
    a: "**Serve compressed files.**\nTransfer is billed on the amount served."
    facts: [compression]
  - id: cloudfront-135
    q: "Viewers of a CloudFront distribution are almost all in a few regions and cost matters more than latency elsewhere. What do you change?"
    a: "**Choose a smaller price class.**\nViewers outside its locations may see higher latency."
    facts: [price-class]
  - id: cloudfront-136
    q: "A release pipeline invalidates thousands of paths on Amazon CloudFront every month. How do you remove that cost?"
    a: "**Use versioned file names.**\nOnly the first 1,000 paths a month are free."
    facts: [versioned, invalidation]
  - id: cloudfront-137
    q: "A small site needs Amazon CloudFront with AWS WAF and a predictable monthly bill, even during an attack. What pricing option fits?"
    a: "**A CloudFront flat-rate plan.**\nIt bundles these for a monthly price with no overage charges."
    facts: [flat-rate]
  - id: cloudfront-138
    q: "A CloudFront distribution depends on real-time access logs. Can it move to a flat-rate plan unchanged?"
    a: "**No.** Unsupported features such as real-time logs must be disabled first.\nOtherwise stay on pay-as-you-go."
    trap: true
    facts: [flat-rate-limits, payg]
  - id: cloudfront-139
    q: "A company has steady CloudFront spend, uses AWS WAF and wants a discount through a one-year commitment. What can it buy by itself?"
    a: "**The CloudFront Security Savings Bundle.**\nUp to 30% off for a monthly spend commitment, with some WAF usage included."
    facts: [savings-bundle]
  - id: cloudfront-140
    q: "Does a CloudFront flat-rate plan cover Lambda@Edge invocations?"
    a: "**No.** Lambda@Edge works with the plans but is billed pay-as-you-go."
    trap: true
    facts: [flat-rate-limits]
  - id: cloudfront-158
    q: "A deployment must remove thousands of files under one directory from the Amazon CloudFront cache. How do you keep the invalidation charge low?"
    a: "**Submit one wildcard path**, such as `/images/*`.\nIt counts as one path, while a list of files counts one path per file."
    facts: [wildcard-path, invalidation]
---
Delivery cost comes mostly from bytes sent to viewers, requests, and extras added to a distribution. Reduce what is sent, serve more from cache, and pick the pricing model that matches the traffic.

### How it works

1. Put CloudFront in front of the AWS origin, so origin transfer to CloudFront is free.
2. Raise the hit ratio with a small cache key, long TTLs and versioned names.
3. Compress objects.
4. Choose the pricing model and price class.

| Traffic and need | Choose |
|---|---|
| Predictable bill with WAF included, no overage | Flat-rate plan |
| Full feature control or large predictable spikes | Pay-as-you-go |
| Steady spend, one-year commitment | Security Savings Bundle |
| At least 10 TB a month for a year or more | Custom pricing |

### Exam cues

- If the question says cut egress from S3 or a load balancer, think CloudFront, because transfer from AWS origins to CloudFront is free.
- If the question says lower cost and some users may be slower, think price class, because fewer edge locations cost less but add latency for viewers outside them.
- If the question says frequent updates and invalidation cost, think versioned names, because a new name needs no invalidation.
- If the question says no surprise charges, think flat-rate plan, because it has a monthly price with no overage charges.

### Remember

- AWS origin to CloudFront: free.
- 1,000 free invalidation paths a month.
- Security Savings Bundle: up to 30%, one year.
- A wildcard invalidation counts as one path.

> **Trap:** Origin Shield adds its own charge. Use it when the origin savings justify it, not only to lower the bill.
