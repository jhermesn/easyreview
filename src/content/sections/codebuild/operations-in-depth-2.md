---
title: "PLACEHOLDER codebuild/operations-in-depth-2"
level: professional
order: 120
facts:
  - id: multiple-artifacts
    text: With multiple CodePipeline outputs, all outputs must be secondary artifacts whose identifiers
      match the action output names.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodeBuild.html#action-reference-CodeBuild-output
  - id: primary-source
    text: A CodeBuild action with multiple input artifacts requires PrimarySource; CodeBuild reads its buildspec from that input and extracts each input to a separate directory.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodeBuild.html#action-reference-CodeBuild-input
  - id: standalone-output
    text: For S3 output, CodeBuild defaults to an uncompressed folder; ZIP packaging is an option. CodePipeline manages its own output location and packaging.
    source: https://docs.aws.amazon.com/codebuild/latest/APIReference/API_ProjectArtifacts.html#CodeBuild-Type-ProjectArtifacts-packaging
  - id: standalone-namespace
    text: For S3 output, namespaceType defaults to NONE; BUILD_ID includes the build ID in the output path.
    source: https://docs.aws.amazon.com/codebuild/latest/APIReference/API_ProjectArtifacts.html#CodeBuild-Type-ProjectArtifacts-namespaceType
  - id: artifact-name-override
    text: The overrideArtifactName project flag lets a buildspec name override the configured artifact name.
    source: https://docs.aws.amazon.com/codebuild/latest/APIReference/API_ProjectArtifacts.html#CodeBuild-Type-ProjectArtifacts-overrideArtifactName
  - id: batch-combine
    text: CombineArtifacts combines artifacts from a CodePipeline batch build into one output and requires BatchEnabled.
    source: https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodeBuild.html#action-reference-CodeBuild-config
  - id: secondary-files-required
    text: The top-level artifacts.files sequence is required even if the buildspec defines only secondary artifacts.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html#build-spec.artifacts.secondary-artifacts
  - id: upload-after-failure
    text: CodeBuild always attempts the UPLOAD_ARTIFACTS phase even if the BUILD phase fails.
    source: https://docs.aws.amazon.com/codebuild/latest/userguide/view-build-details-phases.html
cards:
  - id: codebuild-020
    q: A CodePipeline build needs a compiled package and a separate test bundle from one CodeBuild
      action. How must its outputs be named?
    a: Define both under `artifacts.secondary-artifacts`. Every CodePipeline output name must match its
      buildspec artifact identifier.
    facts:
      - multiple-artifacts
  - id: codebuild-048
    q: A CodePipeline CodeBuild action receives two source artifacts. How does it find the buildspec?
    a: Set `PrimarySource` to one input artifact. CodeBuild looks for the buildspec there and extracts each input into its own directory.
    facts: [primary-source]
  - id: codebuild-049
    q: A standalone CodeBuild project needs each S3 output as a ZIP under a build-specific path. Which settings matter?
    a: Set packaging to `ZIP` and namespace type to `BUILD_ID`. Their defaults are an uncompressed folder and no build ID.
    facts: [standalone-output, standalone-namespace]
  - id: codebuild-050
    q: A standalone CodeBuild project needs its buildspec to generate a unique S3 artifact name. What project setting permits it?
    a: Enable `overrideArtifactName` so the buildspec name overrides the project artifact name.
    facts: [artifact-name-override]
  - id: codebuild-053
    q: A CodePipeline CodeBuild batch action needs one combined output artifact. Which options should it enable?
    a: Enable `BatchEnabled` and `CombineArtifacts`. The latter combines the batch builds' outputs.
    facts: [batch-combine]
  - id: codebuild-054
    q: A CodeBuild buildspec defines only secondary artifacts. Can it omit the top-level artifacts.files sequence?
    a: No. The top-level `artifacts.files` sequence is still required.
    trap: true
    facts: [secondary-files-required]
  - id: codebuild-055
    q: A CodeBuild BUILD phase fails. Is the artifact upload phase skipped?
    a: No. CodeBuild still attempts `UPLOAD_ARTIFACTS`.
    trap: true
    facts: [upload-after-failure]
---
PLACEHOLDER first paragraph.

### How it works

PLACEHOLDER

### Exam cues

PLACEHOLDER

### Remember

PLACEHOLDER

> **Trap:** PLACEHOLDER
