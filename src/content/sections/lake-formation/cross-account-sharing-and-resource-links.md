---
title: Cross-account sharing and resource links
level: associate
order: 60
facts:
  - id: ram
    text: "Lake Formation shares catalog databases and tables through AWS RAM with accounts, principals, organizations and organizational units, by named resources or LF-Tags; AWS recommends the LF-Tag method."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-permissions.html
  - id: invite
    text: Shares outside the grantor organization require the receiving account to accept an AWS RAM invitation.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-permissions.html
  - id: local
    text: For an account-level share, the receiving data lake administrator grants local principals access before those principals can use the shared resources.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-prereqs.html
  - id: direct
    text: A direct grant targets an IAM principal in another account; only that recipient sees the direct grant and the recipient cannot share it onward.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-permissions.html
  - id: links
    text: "Resource links are catalog references to local or shared databases and tables, required by Athena and Redshift Spectrum for shared resources; they can point to another Region without copying data or metadata."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/resource-links-about.html
  - id: permissions
    text: Other local readers need DESCRIBE on a resource link, and permissions on the linked target must be granted separately.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/resource-links-about.html
  - id: compatibility
    text: In Lake Formation mode, cross-account sharing requires revoking IAMAllowedPrincipals permissions on the resource; hybrid mode permits those permissions to remain.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-prereqs.html
  - id: metadata-key
    text: Cross-account shares of encrypted Data Catalog resources require a customer managed key and recipient permission to decrypt catalog objects; a Glue service managed key cannot be used.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-prereqs.html
  - id: delete
    text: Deleting a resource link does not drop its target, and link creation does not verify that the target exists or is accessible.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/resource-links-about.html
  - id: glue
    text: Glue resource policies are an alternative IAM-based method for sharing catalog resources; the recipient identity needs permission from both the owner and its own account.
    source: https://docs.aws.amazon.com/glue/latest/dg/cross-account-access.html
  - id: organization
    text: Sharing with organizations or organizational units requires enabling organization sharing in AWS RAM.
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/cross-account-prereqs.html
  - id: location-key
    text: "A central account registers an encrypted location of another account with a user-defined role; the bucket policy and KMS key policy must allow that role, so principals querying the data need no key permission."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/register-cross-encrypted.html
cards:
  - id: lake-formation-036
    q: A Lake Formation table share targets an account outside the owner's organization. What must the recipient do before using it?
    a: Accept the AWS RAM resource share invitation.
    facts:
      - invite
  - id: lake-formation-037
    q: A Lake Formation share was accepted, but Athena cannot query a shared table by a local name. What catalog object is needed?
    a: A resource link pointing to the shared table.
    facts:
      - links
  - id: lake-formation-038
    q: Does DESCRIBE on a Lake Formation resource link grant SELECT on its target table?
    a: No. Grant target SELECT separately from link DESCRIBE.
    facts:
      - permissions
    trap: true
  - id: lake-formation-039
    q: What happens to a shared Lake Formation table if a consumer deletes its resource link?
    a: The shared table remains. Deleting the link does not drop its target.
    facts:
      - delete
    trap: true
  - id: lake-formation-040
    q: Can IAMAllowedPrincipals remain on a Lake Formation cross-account resource in hybrid access mode?
    a: Yes. The revocation requirement applies to Lake Formation mode; hybrid mode permits coexistence.
    facts:
      - compatibility
    trap: true
  - id: lake-formation-041
    q: Which Lake Formation sharing choice targets one external role without a local administrator redistributing an account-level grant?
    a: A direct cross-account grant to the IAM principal. That recipient cannot share the direct grant onward.
    facts:
      - direct
      - local
  - id: lake-formation-042
    q: A Lake Formation shared catalog is encrypted with a Glue service managed key. What must change?
    a: Use a customer managed key and allow the recipient to decrypt the catalog objects.
    facts:
      - metadata-key
  - id: lake-formation-043
    q: Must a Lake Formation consumer copy catalog metadata to query a table in another Region?
    a: No. A resource link can reference the remote catalog table for supported engines.
    facts: [links]
    trap: true
  - id: lake-formation-062
    q: "A central Lake Formation account must serve encrypted S3 data owned by another account. What must the owner of the bucket and key allow?"
    a: "The user-defined registration role, in the bucket policy and the KMS key policy.\nThe service-linked role cannot register another account location."
    facts: [location-key]
  - id: lake-formation-063
    q: "A growing Lake Formation catalog must be shared with another account, with new tables following the same rules. Which sharing method fits?"
    a: "LF-Tag-based sharing, which AWS recommends.\nNamed resources share explicit databases and tables."
    facts: [ram]
diagrams:
  - id: consumer-link
    title: Local reference and separate target permission
    width: 780
    height: 200
    groups:
      - label: Consumer account
        x: 10
        y: 10
        w: 340
        h: 170
        tone: user
        icon: group-aws-account
      - label: Owner account
        x: 430
        y: 10
        w: 340
        h: 170
        tone: database
        icon: group-aws-account
    nodes:
      - id: link
        label: Resource link
        x: 75
        y: 65
        w: 210
        h: 72
        info: Readers need DESCRIBE on this local reference.
        icon: glue
      - id: target
        label: Shared table
        x: 495
        y: 65
        w: 210
        h: 72
        info: Readers need separate SELECT on this target.
        icon: glue
    edges:
      - from: link
        to: target
        step: 1
    steps:
      - Athena and Redshift Spectrum use the local resource link to reference the shared target.
    facts:
      - links
      - permissions
---
AWS Lake Formation shares access to catalog resources through AWS RAM. A consumer uses a resource link as a local reference and receives permissions on the shared target separately.

### How it works

1. Select named resources or LF-Tag-based sharing and grant cross-account permissions.
2. Enable organization sharing in RAM where required. Accept the invitation for a share outside the organization.
3. For an account-level share, have the receiving administrator grant access to local readers.
4. Create a resource link for Athena or Redshift Spectrum. Give readers DESCRIBE on the link and SELECT on the target table.

| Choice | Use |
| --- | --- |
| Named resources | Explicit databases or tables |
| LF-TBAC | Catalog resources selected by attributes |
| Glue resource policy | Catalog sharing through IAM-based permissions |

### Exam cues

- If the question says the link is visible but the query is denied, think target permissions, because link DESCRIBE does not grant table access.
- If the question says an external account cannot see a new share, think the RAM invitation, because shares outside the organization need acceptance.
- If the question says only one external role should receive access, think a direct principal grant, because the recipient cannot redistribute that direct grant.
- If the question says encrypted data in another account, think the registration role in both the bucket policy and the key policy, because engines read through that role.

### Remember

- Lake Formation mode requires revoking `IAMAllowedPrincipals`; hybrid mode allows it to remain.
- Cross-account encrypted catalog shares require a customer managed key.
- Resource links can cross Regions without copying source data or catalog metadata.

> **Trap:** Successfully creating a resource link does not prove that the target exists or that its data is accessible.
