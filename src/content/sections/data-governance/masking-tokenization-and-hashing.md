---
title: Masking, tokenization, hashing and encryption
level: associate
order: 10
facts:
  - id: partial-masking
    text: DataBrew can obscure selected characters in a column or replace a field with null or remove the column.
    source: https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html
  - id: query-masking
    text: Redshift dynamic data masking applies rules for users or roles during queries while leaving stored values unchanged.
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_ddm.html
  - id: substitution
    text: DataBrew substitution replaces personal values with plausible alternatives.
    source: https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html
  - id: shuffle
    text: DataBrew shuffling rearranges values among rows within the same column.
    source: https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html
  - id: deterministic
    text: DataBrew deterministic encryption produces matching ciphertext for matching input values.
    source: https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html
  - id: probabilistic
    text: DataBrew probabilistic encryption produces different ciphertext when a value is encrypted again.
    source: https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html
  - id: decrypt
    text: DataBrew can recover encrypted column values using encryption keys.
    source: https://docs.aws.amazon.com/databrew/latest/dg/personal-information-protection.html
  - id: hash-join
    text: Redshift masking policies can use hashed values for joins without exposing the original personal values to the query user.
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_ddm.html
  - id: hash-transform
    text: AWS Glue's Detect PII transform can replace detected personal values with their SHA-256 hash output.
    source: https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html
  - id: tokens
    text: Tokenization substitutes tokens for sensitive values; reversible implementations restrict access to the operation that retrieves the original value.
    source: https://aws.amazon.com/blogs/security/how-to-use-tokenization-to-improve-data-security-and-reduce-audit-scope/
  - id: token-attributes
    text: Tokenization can preserve length, character set or consistent mappings when applications need those properties.
    source: https://aws.amazon.com/blogs/security/how-to-use-tokenization-to-improve-data-security-and-reduce-audit-scope/
  - id: source-protection
    text: Tokenizing sensitive values at the source can keep the original values out of a data lake.
    source: https://aws.amazon.com/blogs/security/how-to-use-tokenization-to-improve-data-security-and-reduce-audit-scope/
  - id: unsalted-hash
    text: "Without a salt, equal inputs give equal hashes, so rainbow-table attacks become possible."
    source: https://aws.amazon.com/blogs/dotnet/modernize-net-applications-from-the-command-line-with-atx-cli/
  - id: unique-salt
    text: "A random salt added to each value before hashing gives repeated values different hashes, so a hash can be mapped back only through a separate, access-controlled lookup table."
    source: https://aws.amazon.com/blogs/machine-learning/identifying-and-working-with-sensitive-healthcare-data-with-amazon-comprehend-medical/
  - id: hmac
    text: "A keyed hash (HMAC) combines a hash function with a secret key. Only someone with the key can produce the same output for the same input."
    source: https://aws.amazon.com/blogs/security/how-to-protect-hmacs-inside-aws-kms/
  - id: databrew-hash
    text: "The DataBrew CRYPTOGRAPHIC_HASH step uses HMAC_SHA256 by default, with the key in AWS Secrets Manager. The plain MD5 and SHA options need no secret."
    source: https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions.CRYPTOGRAPHIC_HASH.html
  - id: databrew-irreversible
    text: "In a DataBrew job output, redacted, replaced and hashed values cannot be recovered. When the original is needed later, encrypt the column instead."
    source: https://aws.amazon.com/blogs/big-data/introducing-pii-data-identification-and-handling-using-aws-glue-databrew/
cards:
  - id: data-governance-002
    q: Does Amazon Redshift dynamic data masking erase the original personal value from the database?
    a: No. It changes query output according to masking policies and preserves stored data.
    trap: true
    facts: [query-masking]
  - id: data-governance-003
    q: An AWS data lake consumer needs substitute identifiers, but an approved application must retrieve the originals later. Which design fits?
    a: Reversible tokenization with restricted detokenization access.
    facts: [tokens]
  - id: data-governance-004
    q: A DataBrew recipe must produce matching encrypted values for matching inputs. Which encryption mode fits, and what remains visible?
    a: Deterministic encryption. Matching ciphertext reveals that the input values are equal.
    facts: [deterministic]
  - id: data-governance-005
    q: A DataBrew recipe encrypts the same value again using probabilistic encryption. Should the ciphertext match the earlier result?
    a: No. Probabilistic encryption produces different ciphertext on each application.
    trap: true
    facts: [probabilistic]
  - id: data-governance-006
    q: Amazon Redshift users must join masked identifiers without seeing the original personal values. What can a masking policy use?
    a: Hashed values. Redshift supports joining the masked data without exposing its original values.
    facts: [hash-join]
  - id: data-governance-007
    q: A DataBrew dataset should keep its existing column values but break their original association with rows. Which transformation fits?
    a: Shuffling. It rearranges values among rows within a column.
    facts: [shuffle]
  - id: data-governance-008
    q: An AWS data lake application expects identifiers with the original length and character set, without receiving the original identifiers. What tokenization properties should be selected?
    a: Format preservation for length and character set. Tokenization can retain these attributes for application compatibility.
    facts: [token-attributes]
  - id: data-governance-053
    q: "An AWS data lake stores plain SHA-256 hashes of phone numbers. Why can an attacker still recover many of them, and what helps?"
    a: "Equal inputs give equal hashes, so a precomputed table of likely numbers reveals them. Add a salt, or use a keyed hash (HMAC) with a secret key."
    trap: true
    facts: [unsalted-hash, unique-salt, hmac]
  - id: data-governance-054
    q: "Customer identifiers in an AWS data lake must be hashed but still match across tables for joins. Random salt for each value, or one secret key?"
    a: "One secret key with HMAC: the same input always gives the same hash for holders of that key.\nA random salt for each value gives repeated values different hashes, which breaks joins."
    trap: true
    facts: [hmac, unique-salt]
  - id: data-governance-055
    q: "An AWS Glue DataBrew recipe must replace a column with hashes that need a secret to reproduce. Which step fits, and where is the secret?"
    a: "`CRYPTOGRAPHIC_HASH` with an HMAC algorithm; `HMAC_SHA256` is the default. The key is in AWS Secrets Manager."
    facts: [databrew-hash]
  - id: data-governance-057
    q: "An approved application must read the original values of a column later. Should an AWS Glue DataBrew recipe hash or encrypt it?"
    a: "**Encrypt** it, because DataBrew can decrypt with the key.\nRedacted, replaced and hashed values cannot be recovered."
    facts: [databrew-irreversible, decrypt]
---
Masking limits what a reader sees. Tokenization replaces an identifier with a substitute, while encryption supports recovery with a key. Choose according to whether users need a partial display, matching identifiers or authorized recovery.

### How it works

1. Decide which consumers need the original value and which can use a substitute. Tokenization at the source can keep originals out of a shared lake.
2. For stored copies, use DataBrew masking, substitution or shuffling according to the required output. Shuffling keeps column values but changes their association with rows.
3. For role-dependent warehouse views, attach Redshift masking policies. The underlying table retains its original values.
4. For recovery, use reversible tokens with controlled detokenization, or encryption with controlled key access. For joins over masked identifiers, Redshift supports hashed values.

| Required use | Protection | Distinction |
|---|---|---|
| Display selected characters | Partial masking | Hides portions of a value |
| Different views for different roles | Redshift dynamic masking | Preserves the stored original |
| Recover an original from a substitute | Reversible tokenization | Controls access to detokenization |
| Recover encrypted column values | Encryption | Needs the encryption key |
| Join masked Redshift identifiers | Hash-based masking | Avoids exposing the original to the query user |

Deterministic encryption retains equality between encrypted values. Probabilistic encryption produces different ciphertext when the same value is processed again. DataBrew supports both approaches; they serve different requirements.

A plain hash hides a value only when nobody can guess it. Short or predictable values, such as phone numbers, can be hashed in advance and looked up. Two fixes exist:

| Method | Same input gives | Use when |
|---|---|---|
| Random salt for each value | Different hashes | Each value must be protected on its own; no joins on the hash |
| Keyed hash (HMAC) with one secret | The same hash | Tables must still join or deduplicate on the hash |

### Exam cues

- If the question says stop rainbow-table lookups of hashed values, think salt or HMAC, because a plain hash of a known value never changes.
- If the question says hashed identifiers must still join, think HMAC with one key, because a different salt for each value breaks the match.
- If the question says each role sees a different identifier display, think Redshift dynamic masking, because policies apply at query time.
- If the question says an approved application must recover an identifier from a token, think reversible tokenization, because detokenization is a separate controlled operation.
- If the question says a substitute must fit existing length and character validation, think token format preservation, because tokens can retain those attributes.
- If the question says keep original identifiers out of a lake, think tokenization at the source, because consumers can receive substitutes.

### Remember

- DataBrew `CRYPTOGRAPHIC_HASH`: `HMAC_SHA256` by default, key in AWS Secrets Manager.
- Dynamic masking preserves stored originals.
- DataBrew redaction, replacement and hashing are irreversible. Encryption is reversible with the key.
- Deterministic encryption retains equality; probabilistic encryption changes ciphertext between applications.
- Glue Detect PII can replace a detected value with SHA-256 output.
- Substitution creates plausible replacements; shuffling redistributes existing column values.

> **Trap:** A masked Redshift query result does not prove that the stored original was removed.

> **Trap:** Tokens do not have to be random on every request. A tokenization design can retain consistent mappings for analytics.
