---
title: Key rotation
level: associate
order: 30
facts:
  - id: rotation-material
    text: Automatic and on-demand rotation replace current key material within the same logical KMS key.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html#rotate-keys
  - id: rotation-id
    text: Rotation within a KMS key preserves its key ID, ARN, policies, and permissions.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotating-keys-enable.html#rotating-keys-enable
  - id: old-material
    text: KMS retains AWS_KMS-origin key material and chooses the version needed to decrypt older ciphertext.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html#rotate-keys-how-it-works
  - id: no-data-rotation
    text: KMS key rotation does not rotate data keys or re-encrypt stored data.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html#rotate-keys
  - id: auto-eligible
    text: Automatic rotation supports symmetric encryption keys with KMS-generated material, AWS_KMS origin, in
      the standard store.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html#rotate-keys-how-it-works
  - id: auto-opt-in
    text: Automatic rotation is disabled by default for customer managed keys.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotating-keys-enable.html#rotate-keys-api
  - id: auto-default
    text: When automatic rotation is enabled without a custom period, its period is 365 days.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotating-keys-enable.html#rotate-keys-console
  - id: auto-range
    text: A custom automatic rotation period can be 90 to 2560 days.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotating-keys-enable.html#rotate-keys-console
  - id: demand-eligible
    text: On-demand rotation supports symmetric encryption customer managed keys with AWS_KMS or imported EXTERNAL
      material.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html#rotate-keys-how-it-works
  - id: demand-limit
    text: A KMS key supports at most 25 on-demand rotations.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotating-keys-on-demand.html#rotating-keys-on-demand
  - id: manual-required
    text: Asymmetric keys, HMAC keys, and keys in custom key stores support neither automatic nor on-demand
      rotation.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html#rotate-keys-how-it-works
  - id: manual-new-key
    text: Manual rotation creates a new KMS key and redirects applications or aliases to it.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys-manually.html
  - id: alias-old
    text: After manual rotation, an asymmetric decrypt or HMAC verification must identify the original key, not an
      alias redirected to the replacement.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys-manually.html
  - id: managed-year
    text: AWS managed keys rotate annually and customers cannot change their rotation settings.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotating-keys-enable.html#rotate-keys-console
  - id: rotation-status
    text: GetKeyRotationStatus reports automatic rotation settings and on-demand rotation in progress.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html#rotate-keys
  - id: config-rule
    text: The cmk-backing-key-rotation-enabled managed Config rule checks whether automatic rotation is enabled
      and has no parameters.
    source: https://docs.aws.amazon.com/config/latest/developerguide/cmk-backing-key-rotation-enabled.html
  - id: flexible-date
    text: Custom automatic rotation periods and on-demand rotation were introduced in April 2024.
    source: https://aws.amazon.com/about-aws/whats-new/2024/04/aws-kms-automatic-key-rotation/
  - id: asymmetric-term
    text: An asymmetric key has a related public key and private key.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html
  - id: hmac-term
    text: HMAC keys generate and verify keyed authentication codes used to check data integrity and authenticity.
    source: https://docs.aws.amazon.com/kms/latest/developerguide/hmac.html
  - id: regional-alias
    text: "A KMS alias is a separate resource pointing to one key in the same account and Region; repointing the alias changes its target without replacing the original key."
    source: https://docs.aws.amazon.com/kms/latest/developerguide/kms-alias.html#alias-about
cards:
  - id: kms-007
    q: What are the default and configurable periods for automatic AWS KMS rotation, and what remains unchanged?
    a: Once enabled, the default is 365 days; choose 90 to 2560 days for eligible symmetric AWS_KMS-origin keys.
      The key ID and ARN stay the same, and old ciphertext remains decryptable with retained material.
    facts:
      - auto-default
      - auto-range
      - auto-eligible
      - rotation-id
      - old-material
  - id: kms-008
    q: Which AWS KMS keys require manual replacement rather than automatic or on-demand rotation?
    a: Asymmetric keys, HMAC keys, and custom-key-store keys. Create a new key and redirect the application or
      alias. Imported symmetric keys support on-demand rotation, but not automatic rotation.
    trap: true
    facts:
      - manual-required
      - manual-new-key
      - demand-eligible
      - auto-eligible
  - id: kms-013
    q: A team rotates an AWS KMS key and expects stored application data and data keys to change. What happens?
    a: Only the current KMS key material changes. Existing data is not re-encrypted and data keys are not rotated.
    trap: true
    facts:
      - rotation-material
      - no-data-rotation
  - id: kms-014
    q: A team needs an eligible customer managed AWS KMS key to rotate annually while old ciphertext stays
      readable. What should it enable?
    a: Enable automatic rotation with the default 365-day period. KMS retains earlier AWS_KMS-origin material for
      decryption while preserving the key ID.
    facts:
      - auto-default
      - auto-eligible
      - old-material
      - rotation-id
  - id: kms-022
    q: A team requires a 180-day AWS KMS automatic rotation period. Can the managed Config rotation rule enforce
      that age through a parameter?
    a: No. Configure the eligible key period, then use a custom age check if needed.
      `cmk-backing-key-rotation-enabled` has no parameters and checks enablement, not rotation age.
    trap: true
    facts:
      - auto-range
      - config-rule
  - id: kms-087
    q: "An application identifies its AWS KMS key by an alias during manual key replacement. What can the administrator change without rewriting the application, and where must the new target be?"
    a: "Repoint the alias to a compatible replacement key in the same account and Region. The alias is independent of its original key."
    facts: [regional-alias]
---
KMS rotation changes key material, the secret cryptographic value behind a key, while automatic and on-demand rotation keep the same logical key. Manual rotation replaces the key resource and redirects future use to it.

### How it works

1. Identify the key type and material origin, which says whether KMS generated the material or you imported it.

   | Key type | Automatic rotation | On-demand rotation | Manual replacement |
   | --- | --- | --- | --- |
   | Symmetric encryption, standard store, `AWS_KMS` origin | Optional | Supported | Supported |
   | Symmetric encryption, imported `EXTERNAL` material | Unsupported | Supported | Supported |
   | Asymmetric, HMAC, or custom-key-store key | Unsupported | Unsupported | Required to replace material |

   An asymmetric key has a public and private key pair. An HMAC key generates and verifies a keyed authentication code, a value used to detect changed or unauthentic messages.
2. Enable automatic rotation for an eligible customer managed key. It is off by default. Once enabled, the default period is 365 days, configurable from 90 to 2560 days.
3. For eligible keys needing immediate rotation, use on-demand rotation. A key supports at most 25 on-demand rotations.
4. Keep the key ID and ARN unchanged during automatic or on-demand rotation. For KMS-generated material, KMS retains older material and selects it when decrypting older ciphertext. Stored data and generated data keys are not re-encrypted or rotated.
5. For manual replacement, create a new key and redirect the application or alias, a name pointing to a KMS key. Keep track of the original key for operations on earlier data. An asymmetric decrypt or HMAC verification cannot use an alias that now points to a different key.

Custom automatic periods and on-demand rotation arrived in April 2024. AWS managed keys rotate annually; customers cannot change that setting.

The Config managed rule `cmk-backing-key-rotation-enabled` checks automatic rotation enablement and has no parameters.

An alias is an independent Regional resource associated with one KMS key in the same account and Region. For manual replacement, repoint it to a compatible new key so applications using that alias can keep their existing reference. The original key remains a separate resource.

### Exam cues

- If the question says rotate every 180 days, think a custom automatic period on an eligible symmetric key, because the allowed range is 90 to 2560 days.
- If the question says enforce a maximum rotation age with the managed Config rule, think a custom age check, because the rule only tests enablement and has no parameters.
- If the question says rotation should rewrite all stored ciphertext, think a separate data re-encryption process, because KMS rotation does not rewrite data or data keys.

### Remember

- Automatic: customer opt-in, 365-day default, 90 to 2560 days configurable.
- On-demand: supported symmetric keys, at most 25 rotations per key.
- Manual: new key resource and redirected future use.
- AWS managed keys: annual rotation controlled by AWS.

> **Trap:** Rotating key material does not re-encrypt stored data or rotate data keys.
