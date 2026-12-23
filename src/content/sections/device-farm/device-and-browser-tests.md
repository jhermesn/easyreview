---
title: Device and browser tests
level: associate
order: 10
facts:
  - id: purpose
    text: AWS Device Farm tests Android, iOS and web apps on real physical phones and tablets hosted by AWS.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#welcome
  - id: region
    text: Device Farm is available in the US West (Oregon) Region, us-west-2.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#welcome
  - id: remote
    text: Remote access allows interactive use of a device in a browser or local Appium testing through a managed endpoint.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#remote-access-intro
  - id: automated
    text: Device Farm runs uploaded app tests on multiple devices in parallel in a managed test environment.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#automated-test-intro
  - id: results
    text: Automated test reports include results, logs, screenshots and test artifacts.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#automated-test-intro
  - id: run
    text: A run combines a specific app build, test set and device set and contains one or more jobs.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/test-runs.html#test-runs
  - id: job
    text: A job tests one app against one device.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#welcome-terminology
  - id: device-pool
    text: A device pool is a collection of devices that typically share characteristics such as platform, manufacturer or model.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html#welcome-terminology
  - id: browser
    text: Device Farm desktop browser testing runs Selenium tests on AWS-hosted desktop browsers in parallel and produces videos and Selenium logs.
    source: https://docs.aws.amazon.com/devicefarm/latest/testgrid/what-is-testgrid.html#what-is-testgrid
  - id: fuzz
    text: Device Farm offers a built-in fuzz test for Android and iOS that does not require the user to write test scripts.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/test-types.html#test-types-built-in
  - id: fuzz-events
    text: The Device Farm built-in fuzz test sends random user interface events to devices and reports results.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/test-types-built-in-fuzz.html#test-types-built-in-fuzz
  - id: selenium
    text: Selenium is a testing framework that uses scripts to control a web browser and simulate user interaction.
    source: https://docs.aws.amazon.com/devicefarm/latest/testgrid/getting-started.html#getting-started
  - id: frameworks
    text: Device Farm supports Appium and Android Instrumentation for Android tests, and Appium, XCTest and XCTest UI for iOS tests.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/test-types.html#test-types-framework
  - id: appium
    text: Appium is an open-source tool for automating native and mobile web applications.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/test-types-appium.html#test-types-appium
  - id: retention
    text: Device Farm stores uploaded apps and files for 30 days and run results, logs and screenshots for 400 days.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/test-runs.html#test-runs-retention
  - id: job-timeout
    text: The Device Farm console defaults the per-device job timeout to 150 minutes.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/how-to-create-test-run.html#how-to-create-test-run-console
  - id: recording
    text: The Device Farm console offers an option to enable video recording during a test run.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/how-to-create-test-run.html#how-to-create-test-run-console
  - id: pipeline
    text: Service-side execution can be used to run Device Farm tests from a CI/CD pipeline.
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/test-types.html#test-types
  - id: device-state
    text: "A Device Farm run can install additional apps, add extra data files and preset the device location. For Android native tests it can also set the radio states (Wi-Fi, Bluetooth, GPS, NFC) and the device locale."
    source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/how-to-create-test-run.html
cards:
  - id: device-farm-001
    q: What does AWS Device Farm provide for mobile application testing?
    a: Testing on AWS-hosted physical phones and tablets, including automated tests and interactive remote access.
    facts: [purpose, remote, automated]
  - id: device-farm-002
    q: A team needs to run Selenium tests on multiple desktop browsers in parallel. Which AWS Device Farm feature fits?
    a: Device Farm desktop browser testing. It also produces videos and Selenium logs.
    facts: [browser]
  - id: device-farm-003
    q: "A release pipeline needs automated tests for an app on multiple physical mobile devices. How can AWS Device Farm help?"
    a: "Run Device Farm tests from the pipeline using service-side execution. Tests can run in parallel on managed devices."
    facts: [pipeline, automated]
  - id: device-farm-004
    q: "How can AWS Device Farm help a team inspect the outcome of automated mobile app tests?"
    a: "It provides test reports with results, logs, screenshots and artifacts."
    facts: [results]
  - id: device-farm-005
    q: Can AWS Device Farm test an Android or iOS app without a user-written test script?
    a: Yes. Its built-in fuzz test does not require one.
    facts: [fuzz]
    trap: true
  - id: device-farm-006
    q: "A team wants to test an Android app on several physical devices at once without managing the devices. Which AWS service fits?"
    a: "AWS Device Farm runs uploaded tests in parallel on managed physical devices."
    facts: [purpose, automated]
  - id: device-farm-007
    q: "A team needs automated Selenium tests across hosted desktop browsers. Which AWS service supports this?"
    a: "AWS Device Farm runs Selenium tests in parallel on hosted desktop browsers."
    facts: [browser]
  - id: device-farm-008
    q: "A team wants to test an iOS app without writing test scripts. Which AWS Device Farm test can it use?"
    a: "Use the built-in fuzz test. It sends random user interface events and reports the results."
    facts: [fuzz, fuzz-events]
  - id: device-farm-009
    q: "An Android app must be tested on real phones with Wi-Fi off, in another language and at a given location. Can AWS Device Farm prepare the devices this way?"
    a: "Yes. A run can preset the device location, and for Android native tests also the radio states and the locale.\nIt can install other apps that the test needs, too."
    facts: [device-state]
---

AWS Device Farm tests mobile and web applications on physical phones and tablets hosted by AWS. It also runs Selenium tests on hosted desktop browsers. Selenium is a framework for scripts that control a browser and simulate user actions.

### How it works

1. For automated mobile testing, upload the app and tests. Select a device pool, a collection of devices with shared characteristics.
2. A run combines a specific app build, tests and devices. It contains jobs, each testing one app on one device.
3. Device Farm executes tests in parallel on available devices and produces a report with results, logs, screenshots and test artifacts. Video recording can be enabled for a run.
4. For interactive debugging, use remote access to a physical device in a browser. Alternatively, run local Appium tests against a managed endpoint. Appium is a tool for automating native and mobile web applications.

### Exam cues

- If the question says test an app on physical mobile devices in parallel, think Device Farm automated testing, because it runs uploaded tests on managed devices.
- If the question says reproduce a mobile issue manually on a specific device, think Device Farm remote access, because it provides interactive access.
- If the question says run Selenium tests across desktop browsers, think Device Farm desktop browser testing, because it hosts browser instances and records videos and logs.
- If the question says test Android or iOS without writing scripts, think the Device Farm built-in fuzz test, because it sends random user interface events and reports results.
- If the question says test with a radio off or with a preset location, think the device state settings of a Device Farm run.

### Remember

- Device Farm is available in US West (Oregon), `us-west-2`.
- Uploaded apps and files are retained for 30 days; run results, logs and screenshots are retained for 400 days.
- The console's default per-device job timeout is 150 minutes.
- Service-side test execution can be used from an automated software release pipeline.
- Supported mobile frameworks include Appium and Android Instrumentation for Android, and Appium, XCTest and XCTest UI for iOS.
- Radio states and locale can be set only for Android native tests.

> **Trap:** A Device Farm job tests one app on one device. A run can contain multiple jobs and devices.
