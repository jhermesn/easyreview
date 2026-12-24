---
title: CloudFront compression, regional caches, and domains
level: associate
order: 130
facts:
  - id: automatic-compression
    text: "CloudFront can automatically compress supported file types when the cache behavior enables compression and the viewer supports compressed content."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesCacheBehavior.html#DownloadDistValuesCompressObjectsAutomatically
  - id: regional-edge-cache
    text: "For eligible cacheable requests, a CloudFront edge location can consult a regional edge cache before the origin; an origin response can populate both cache layers. Dynamic requests bypass regional edge caches."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html#CloudFrontRegionaledgecaches
  - id: distribution-domain
    text: "CloudFront assigns a distribution a domain name ending in cloudfront.net; an alternate domain name lets an application use its own hostname."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html
  - id: default-certificate
    text: "For the assigned cloudfront.net domain name, CloudFront provides the TLS certificate, so requiring HTTPS only needs a change of the viewer protocol policy; an alternate domain name needs a certificate from ACM or one that you import."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html
  - id: proxy-methods
    text: "PUT, POST, PATCH, OPTIONS and DELETE requests go from the edge location straight to the origin and skip regional edge caches."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html#CloudFrontRegionaledgecaches
  - id: load-test-dns
    text: "A CloudFront load test should send requests from several geographic regions, have each client make its own DNS request, and spread requests over all the IP addresses that DNS returns."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/load-testing.html
cards:
  - id: cloudfront-104
    q: "How can Amazon CloudFront reduce the size of eligible files delivered to viewers that accept compressed content?"
    a: "Enable automatic compression on the cache behavior. CloudFront compresses supported file types for compatible viewers."
    facts: [automatic-compression]
  - id: cloudfront-106
    q: "Does every Amazon CloudFront edge cache miss require a request to the application origin?"
    a: "No. A regional edge cache can satisfy eligible requests. If both layers miss, the origin response can fill both caches; dynamic requests bypass the regional cache."
    facts: [regional-edge-cache]
  - id: cloudfront-107
    q: "What hostname can an application use to request content from a new Amazon CloudFront distribution before configuring its own domain?"
    a: "The assigned cloudfront.net hostname. An alternate domain name allows a custom application hostname."
    facts: [distribution-domain]
  - id: cloudfront-156
    q: "An application uses only the assigned `cloudfront.net` domain name of an Amazon CloudFront distribution and must accept HTTPS only. Does it need an ACM certificate?"
    a: "**No.** CloudFront supplies the certificate for that name.\nSet the viewer protocol policy to redirect HTTP or to HTTPS only. A certificate of your own is needed for an alternate domain name."
    trap: true
    facts: [default-certificate]
  - id: cloudfront-166
    q: "A load test sends all its traffic to one IP address that DNS returned for an Amazon CloudFront distribution. Why is the result misleading?"
    a: "It tests only a small part of the CloudFront resources.\nUse clients in several regions, with separate DNS requests, and spread the load over every returned address."
    trap: true
    facts: [load-test-dns]
---
A CloudFront distribution gets its own hostname, can compress files for viewers that accept it, and adds a regional cache layer between edge locations and the origin.

### How it works

1. Each distribution receives a domain name ending in `cloudfront.net`, which works right away. An alternate domain name lets the application serve content under its own hostname.
2. When a cache behavior enables compression and the viewer accepts compressed content, CloudFront can compress supported file types automatically.
3. For eligible cacheable requests, an edge location that misses can ask a regional edge cache before going to the origin. The origin response can fill both layers.
4. Dynamic requests skip the regional edge cache and go to the origin.

### Exam cues

- If the question asks how to shrink eligible files for viewers without changing the origin, think automatic compression on the cache behavior.
- If the question asks whether every edge miss reaches the origin, the answer is no for cacheable content, because a regional edge cache can serve it.
- If the question asks which hostname works before a custom domain is set up, think the `cloudfront.net` domain of the distribution.
- If the question says require HTTPS on the default `cloudfront.net` name, think viewer protocol policy only, because CloudFront supplies that certificate.

### Remember

- Compression needs both the cache behavior setting and a viewer that accepts compressed content.
- Regional edge caches only help cacheable requests.
- `PUT`, `POST`, `PATCH`, `OPTIONS` and `DELETE` also skip regional edge caches.
- Load test CloudFront from several regions, with independent DNS requests.

> **Trap:** Dynamic requests do not use regional edge caches, so adding one does not reduce origin load for them.
