---
title: Custom error pages and error caching
level: associate
order: 145
facts:
  - id: codes
    text: "CloudFront can return a custom error page for status codes 400, 403, 404, 405, 414, 416, 500, 501, 502, 503 and 504, with a different object or the same one for each code."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/creating-custom-error-pages.html
  - id: page-behavior
    text: "To get a custom error page, CloudFront takes the first cache behavior whose path pattern matches the path of the page and requests it from the origin of that behavior."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HTTPStatusCodes.html#HTTPStatusCodes-custom-error-pages-not-in-cache
  - id: two-locations
    text: "To keep error pages in another origin, the distribution needs a cache behavior whose path pattern matches the error page path and whose origin is the one that holds the pages."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-different-locations.html
  - id: separate-origin
    text: "AWS recommends an S3 bucket for custom error pages, apart from the application content, because an origin that returns 5xx errors cannot serve its own error pages."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-procedure.html
  - id: page-access
    text: "Error pages in S3 must be publicly accessible or reached through origin access control; error pages in a custom origin must be publicly accessible."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-procedure.html
  - id: page-missing
    text: "If the custom error page itself is unavailable, the viewer gets the status code returned by the origin that holds the error pages."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GeneratingCustomErrorResponses.html
  - id: change-code
    text: "CloudFront can return a custom error page with a different status code from the one the origin sent, such as 200 in place of 500."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-response-code.html
  - id: error-ttl
    text: "The error caching minimum TTL is set per status code and defaults to 10 seconds; if the origin sends max-age, s-maxage or Expires with the error, CloudFront uses the longer of the two times."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-expiration.html
  - id: error-ttl-tradeoff
    text: "A short error caching time sends more requests to a failing origin, and a long one can keep showing the error after the object is available again."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-expiration.html
  - id: expired-copy
    text: "If an expired object is still in the edge cache and the origin returns a 5xx error, CloudFront serves the expired object during the error caching minimum TTL."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HTTPStatusCodes.html#HTTPStatusCodes-custom-error-pages-in-cache
  - id: functions-on-errors
    text: "When the origin returns status 400 or higher, CloudFront does not run edge functions on viewer response, but it does run Lambda@Edge functions on origin response."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-function-restrictions-all.html#function-restrictions-status-codes
  - id: with-failover
    text: "With an origin group, viewers get the custom error page when the primary returns a code that is not a failover criterion, or when the secondary also returns a failure code."
    source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/high_availability_origin_failover.html#concept_origin_groups.custom-error
cards:
  - id: cloudfront-141
    q: "A web application behind Amazon CloudFront starts to return 503 errors, and the custom error page stored on the same servers does not appear. How should the page be hosted?"
    a: "**In a separate origin, such as an S3 bucket.**\nA failing origin cannot serve its own error page.\nAdd a cache behavior for the error page path that points to that bucket."
    facts: [separate-origin, two-locations]
  - id: cloudfront-142
    q: "How does Amazon CloudFront choose the origin from which it gets a custom error page?"
    a: "**By the cache behavior that matches the path of the error page.**\nIt uses the origin of the first matching behavior, not the origin that failed."
    trap: true
    facts: [page-behavior]
  - id: cloudfront-143
    q: "A CloudFront Function on viewer response must add a header to 500 errors sent by the origin. Will it run?"
    a: "**No.** Edge functions on viewer response do not run when the origin returns 400 or higher.\nA Lambda@Edge function on origin response does run for those errors."
    trap: true
    facts: [functions-on-errors]
  - id: cloudfront-144
    q: "Corporate proxies block 5xx responses, so users of a CloudFront site never see its friendly error page. What can the distribution change without code?"
    a: "**The response code returned with the custom error page**, for example 200 in place of 500."
    facts: [change-code]
  - id: cloudfront-145
    q: "A CloudFront distribution has a long error caching minimum TTL for 503. What are the benefit and the cost?"
    a: "**Fewer requests reach the failing origin, but viewers can keep getting the error after it recovers.**\nA shorter TTL does the opposite."
    facts: [error-ttl-tradeoff]
  - id: cloudfront-146
    q: "An origin sends a 404 with `Cache-Control: max-age=60` and the CloudFront error caching minimum TTL is 10 seconds. How long is the error cached?"
    a: "**60 seconds.** CloudFront uses the longer of the header value and the error caching minimum TTL.\nThe maximum TTL of the behavior still limits the header value."
    trap: true
    facts: [error-ttl]
  - id: cloudfront-147
    q: "A CloudFront origin group already fails over to a second Region. When do viewers still get a custom error page?"
    a: "**When the primary returns a code that is not a failover criterion, or the secondary fails too.**\nFailover serves the content from another origin; an error page only explains the failure."
    facts: [with-failover]
  - id: cloudfront-148
    q: "An operator deletes the custom 500 page from the S3 bucket that a CloudFront distribution uses for error pages. What does a viewer get when the application fails with 500?"
    a: "**The status code from the bucket, such as 404.**\nCloudFront passes on the code returned by the origin that holds the error pages."
    trap: true
    facts: [page-missing]
---
A custom error page is an object, usually an HTML file, that CloudFront returns in place of the plain error from the origin. The error caching minimum TTL decides how long CloudFront keeps answering with that error before it asks the origin again.

### How it works

1. The origin returns an error, or does not answer in time.
2. CloudFront looks up the error page path that is configured for that status code.
3. The first cache behavior that matches this path decides which origin supplies the page.
4. CloudFront returns the page, with the original status code or with another one that you choose.
5. The error stays cached for the error caching minimum TTL, or longer if the origin sends a longer cache header.

If the object is still in the edge cache after its expiry, a 5xx error does not reach the viewer during that time: CloudFront serves the expired copy.

| Need | Choose |
|---|---|
| Explain the failure to the user | Custom error page in a separate S3 origin |
| Keep serving the content when an origin fails | Origin group with a secondary origin |
| Change an error response with code | Lambda@Edge on origin response |
| Fewer requests to a failing origin | Longer error caching minimum TTL |

### Exam cues

- If the question says the error page also fails when the application fails, think a separate S3 origin and a cache behavior for the error page path, because the failing origin cannot serve the page.
- If the question says viewers still see an error after the origin recovered, think error caching minimum TTL, because CloudFront keeps the error for that time.
- If the question says run code on error responses, think Lambda@Edge on origin response, because viewer response functions do not run for status 400 or higher.
- If the question says viewers must still get the content, think origin failover, because an error page only replaces the message.

### Remember

- The error caching minimum TTL is 10 seconds by default and is set per status code.
- Error pages in S3 can stay private with origin access control.
- CloudFront can change the status code that it sends with the page.

> **Trap:** CloudFront does not get the error page from the origin that failed unless the cache behavior for the page path points there.
