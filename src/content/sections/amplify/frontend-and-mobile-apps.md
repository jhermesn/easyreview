---
title: Frontend and mobile apps
level: foundational
order: 10
facts:
  - id: cypress-tests
    text: Amplify Hosting can run Cypress end-to-end tests in the test phase of an amplify.yml build specification.
    source: https://docs.aws.amazon.com/amplify/hosting/userguide/running-tests.html
  - id: hosting
    text: AWS Amplify Hosting provides a Git-based workflow for hosting full-stack serverless web applications with continuous deployment.
    source: https://docs.aws.amazon.com/amplify/hosting/userguide/welcome.html#welcome
  - id: cdn
    text: Amplify deploys apps to the AWS global content delivery network (CDN).
    source: https://docs.aws.amazon.com/amplify/hosting/userguide/welcome.html#welcome
  - id: frameworks
    text: Amplify Hosting supports SSR frameworks such as Next.js and Nuxt, SPA frameworks such as React, Angular and Vue.js, and static site generators such as Hugo and Gatsby.
    source: https://docs.aws.amazon.com/amplify/hosting/userguide/welcome.html#amplify-framework-support
  - id: ios-backend
    text: AWS Amplify supports building an iOS app with a serverless cloud backend.
    source: https://docs.aws.amazon.com/hands-on/latest/build-ios-app-amplify/build-ios-app-amplify.html
cards:
  - id: amplify-005
    q: How can AWS Amplify Hosting run browser end-to-end tests during a build?
    a: Configure Cypress commands in the test phase of the build specification.
    facts: [cypress-tests]
  - id: amplify-001
    q: A frontend team wants to deploy a React web app from Git with continuous deployment and global delivery, without managing servers. Which AWS service fits?
    a: AWS Amplify (Amplify Hosting).
    facts: [hosting, cdn, frameworks]
  - id: amplify-002
    q: Which AWS service helps create and deploy frontend web and mobile applications?
    a: AWS Amplify.
    facts: [hosting]
  - id: amplify-003
    q: Does AWS Amplify require a team to set up its own web servers to host an app?
    a: No. Amplify Hosting deploys the app to the AWS CDN with a Git-based workflow.
    trap: true
    facts: [hosting, cdn]
  - id: amplify-004
    q: Which AWS toolset can help a developer build an iOS app with a serverless cloud backend?
    a: AWS Amplify.
    facts: [ios-backend]
---
AWS Amplify is the AWS toolset for frontend web and mobile developers. Amplify Hosting deploys a full-stack app from a Git repository on every push and serves it through the AWS global CDN.

### How it works

1. Connect a Git repository.
2. Amplify builds and deploys on each commit (continuous deployment).
3. The app is served from the AWS global CDN.

Amplify also supports iOS apps with serverless cloud backends.

### Exam cues

- If the question says run browser tests during an Amplify Hosting build, think Cypress in the test phase, because the build specification supports it.
- If the question says build and deploy frontend web or mobile apps quickly, think AWS Amplify.

### Remember

- Git-based continuous deployment; global CDN; common web frameworks.

> **Trap:** Amplify is for building and hosting app frontends; running a fleet of web servers yourself is Amazon EC2 or Elastic Beanstalk.
