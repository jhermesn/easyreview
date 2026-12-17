---
title: Pipeline artifact handling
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
CodeBuild artifacts carry build files into later CodePipeline actions or to S3. The settings differ between pipeline-managed outputs and standalone S3 output, so match the artifact configuration to how the build is used.

### How it works

1. For a CodePipeline action with multiple source artifacts, set `PrimarySource` to the input containing the buildspec. CodeBuild reads the buildspec from that input and extracts each input into a separate directory.
2. For multiple CodePipeline outputs, define each one as a secondary artifact and match its identifier to the action output name. The top-level `artifacts.files` sequence is still required.
3. For a CodePipeline batch build that should produce one combined artifact, enable `BatchEnabled` and `CombineArtifacts`.
4. For standalone S3 output, CodeBuild defaults to an uncompressed folder. Choose ZIP packaging when needed, and set the namespace type to `BUILD_ID` to include the build ID in the output path. By default, the namespace type is `NONE`.
5. Enable `overrideArtifactName` when the buildspec must override the configured artifact name. CodePipeline manages its own output location and packaging.
6. If the `BUILD` phase fails, CodeBuild still attempts `UPLOAD_ARTIFACTS`.

### Exam cues

- If a CodePipeline CodeBuild action has multiple inputs, think `PrimarySource`, because that input supplies the buildspec and each input gets a separate directory.
- If an action needs several output artifacts, think secondary artifacts with identifiers matching the action output names, because each output name must map to a buildspec artifact.
- If a CodePipeline batch build needs one combined artifact, think `BatchEnabled` and `CombineArtifacts`, because combining outputs requires batch builds to be enabled.
- If a standalone S3 artifact needs a build-specific path, think namespace type `BUILD_ID`, because the default `NONE` does not add the build ID.
- If a standalone S3 artifact must be a ZIP, set ZIP packaging, because the default is an uncompressed folder.
- If the buildspec must set the artifact name, enable `overrideArtifactName`, because it lets the buildspec name override the configured name.

### Remember

- Top-level `artifacts.files` is required even when only secondary artifacts are defined.
- CodePipeline manages its own output location and packaging.
- Standalone S3 defaults: uncompressed folder and namespace type `NONE`.
- `BUILD_ID` includes the build ID in the output path.
- `CombineArtifacts` requires `BatchEnabled`.
- CodeBuild attempts `UPLOAD_ARTIFACTS` even if `BUILD` fails.

> **Trap:** Do not omit the top-level `artifacts.files` sequence just because the buildspec defines only secondary artifacts.
