---
title: Origin path, ports and protocols
level: associate
order: 147
facts:
  - id: origin-path
    text: "An origin path makes CloudFront request content from a directory of the origin: CloudFront appends the path to the origin domain name, and the path starts with a slash and has no slash at the end."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginPath
  - id: custom-ports
    text: "A custom origin can listen on ports 80, 443 or 1024 to 65535 for HTTP and HTTPS; the defaults are 80 and 443."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesHTTPPort
  - id: custom-only
    text: "The origin protocol, port and minimum origin SSL protocol settings apply only to custom origins, not to S3 bucket origins."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginProtocolPolicy
  - id: min-origin-tls
    text: "The minimum origin SSL protocol is the lowest TLS version CloudFront can use for an HTTPS connection to a custom origin, and AWS recommends the latest version that the origin supports."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginSSLProtocols
  - id: s3-follows-viewer
    text: "Without origin access control, CloudFront sends requests to an S3 bucket origin with the protocol the viewer used, and this setting cannot be changed."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-cloudfront-to-s3-origin.html
  - id: s3-force-https
    text: "To require HTTPS to an S3 bucket origin without origin access control, set the viewer protocol policy to Redirect HTTP to HTTPS or HTTPS Only."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-cloudfront-to-s3-origin.html
  - id: oac-https
    text: "With origin access control set to always sign requests, CloudFront always uses HTTPS to the S3 origin."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html
  - id: website-port
    text: "An S3 static website endpoint is reached over HTTP on port 80 only."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesHTTPPort
  - id: new-bucket-307
    text: "A distribution over a recently created S3 bucket can return HTTP 307 Temporary Redirect for up to 24 hours while the bucket name propagates to all Regions; it stops with no action."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesDomainName
  - id: global-endpoint-307
    text: "A request to the legacy global endpoint of a bucket outside us-east-1 can go to us-east-1 first, and Amazon S3 then redirects it to the right Region with a 307."
    source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html#deprecated-global-endpoint
  - id: regional-domain
    text: "The origin domain of an S3 bucket has the Regional form, `bucket-name.s3.region.amazonaws.com`."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesDomainName
cards:
  - id: cloudfront-149
    q: "All the files of a site are under the `/production` directory of the origin, and viewers must not see that directory in the URL. Which Amazon CloudFront setting fits?"
    a: "**The origin path, set to `/production`.**\nCloudFront appends it to the origin domain name, so viewers ask for `/index.html` and the origin gets `/production/index.html`."
    facts: [origin-path]
  - id: cloudfront-150
    q: "An on-premises web server listens for HTTPS on port 8443. Can it be an Amazon CloudFront origin without a change to its port?"
    a: "**Yes, as a custom origin with HTTPS port 8443.**\nCustom origins accept 80, 443 and 1024 to 65535. S3 bucket origins have no port setting."
    facts: [custom-ports, custom-only]
  - id: cloudfront-151
    q: "Security policy bans TLS 1.0 between Amazon CloudFront and a custom origin. Which setting enforces it?"
    a: "**The minimum origin SSL protocol of the origin.**\nThe viewer security policy covers only the connection from the viewer to CloudFront."
    trap: true
    facts: [min-origin-tls]
  - id: cloudfront-152
    q: "A CloudFront distribution reads an S3 bucket origin with no origin access control. How do you require HTTPS between CloudFront and Amazon S3?"
    a: "**Require HTTPS from viewers**, with Redirect HTTP to HTTPS or HTTPS Only.\nCloudFront uses the viewer protocol to reach the bucket. Origin access control that always signs requests also uses HTTPS."
    trap: true
    facts: [s3-follows-viewer, s3-force-https, oac-https]
  - id: cloudfront-153
    q: "Minutes after an S3 bucket is created outside us-east-1, its CloudFront distribution redirects viewers to the S3 URL with status 307. Which origin domain avoids sending requests to the wrong Region?"
    a: "**The Regional domain name**, `bucket-name.s3.region.amazonaws.com`.\nThe legacy global name can go to us-east-1 first until DNS is updated.\nThe redirects also end without action, within 24 hours."
    facts: [new-bucket-307, global-endpoint-307, regional-domain]
  - id: cloudfront-154
    q: "Can an S3 static website endpoint used as an Amazon CloudFront origin be reached over HTTPS or on a custom port?"
    a: "**No.** The website endpoint supports only HTTP on port 80.\nUse the regular bucket endpoint when the origin connection needs HTTPS."
    trap: true
    facts: [website-port]
---
Origin settings tell CloudFront where the content is and how to connect to it: the domain name, an optional directory, the port and the protocol. An S3 bucket origin and a custom origin do not offer the same settings.

### How it works

1. CloudFront takes the origin domain name and appends the origin path, if there is one.
2. It then adds the path that the viewer asked for.
3. For a custom origin, it connects with the protocol, port and minimum TLS version of the origin settings.
4. For an S3 bucket origin, it uses the viewer protocol, or HTTPS when origin access control always signs requests.

| Setting | S3 bucket origin | Custom origin |
|---|---|---|
| Protocol to the origin | Viewer protocol, or HTTPS with origin access control that always signs | HTTP only, HTTPS only or match viewer |
| HTTP and HTTPS ports | Not available | 80, 443 or 1024 to 65535 |
| Minimum origin SSL protocol | Not available | Yes |
| Origin path | Yes | Yes |

### Exam cues

- If the question says serve a subdirectory of the origin without showing it in the URL, think origin path, because CloudFront adds the directory to each origin request.
- If the question says the origin listens on an unusual port, think custom origin, because S3 bucket origins have no port setting.
- If the question says set the minimum TLS version between CloudFront and the origin, think minimum origin SSL protocol, because the viewer security policy covers only viewers.
- If the question says 307 redirects from a new S3 bucket, think the Regional domain name of the bucket, because the global name can reach another Region first.

### Remember

- Default ports are 80 for HTTP and 443 for HTTPS.
- New bucket names can take up to 24 hours to propagate.
- S3 website endpoints use HTTP on port 80 only.

> **Trap:** CloudFront reaches an S3 bucket origin with the viewer's protocol when there is no origin access control. HTTPS to S3 then depends on the viewer protocol policy.
