---
title: Security and private access
level: associate
order: 20
facts:
  - id: user-rules
    text: "Quick Sight Enterprise row-level security uses a permissions dataset mapping users or groups to allowed field values."
    source: https://docs.aws.amazon.com/quick/latest/userguide/restrict-access-to-a-data-set-using-row-level-security.html
  - id: no-rule
    text: "A restricted Quick Sight reader with no matching user or group rule sees no rows."
    source: https://docs.aws.amazon.com/quick/latest/userguide/restrict-access-to-a-data-set-using-row-level-security.html
  - id: owner-access
    text: "Quick Sight dataset owners can still see all data when the dataset has user-based row-level security."
    source: https://docs.aws.amazon.com/quick/latest/userguide/restrict-access-to-a-data-set-using-row-level-security.html
  - id: unrestricted-user
    text: "A named user or group with all restricted fields blank or NULL sees all rows, while a rule with every column empty is skipped, so if all rules are empty nothing is granted."
    source: https://docs.aws.amazon.com/quick/latest/userguide/restrict-access-to-a-data-set-using-row-level-security.html
  - id: text-fields
    text: "Quick Sight user-based row-level security filters text fields, not date or numeric fields."
    source: https://docs.aws.amazon.com/quick/latest/userguide/restrict-access-to-a-data-set-using-row-level-security.html
  - id: anomaly-limit
    text: "Quick Sight anomaly detection is not supported on datasets protected by row-level security."
    source: https://docs.aws.amazon.com/quick/latest/userguide/restrict-access-to-a-data-set-using-row-level-security.html
  - id: vpc-path
    text: "A VPC connection places elastic network interfaces in your VPC to reach private data without the public internet, subject to its routes, network ACLs, subnets and security groups."
    source: https://docs.aws.amazon.com/quick/latest/userguide/configuring-vpc-connections.html
  - id: regional-ranges
    text: "Quick publishes Region-specific outbound IP ranges for database connectivity; these are different from the addresses clients use for its website or API."
    source: https://docs.aws.amazon.com/quick/latest/userguide/regions-and-ip-ranges.html
  - id: security-groups
    text: "The VPC connection's security group must allow inbound TCP from the data destination's security group, and the database's security group must allow inbound traffic on its port from the connection's group."
    source: https://docs.aws.amazon.com/quick/latest/userguide/vpc-security-groups.html
  - id: tag-rls
    text: "Tag-based row-level security filters rows by session tags for embedded dashboards used by anonymous, unregistered users, with values assigned through GenerateEmbedUrlForAnonymousUser."
    source: https://docs.aws.amazon.com/quick/latest/userguide/quicksight-dev-rls-tags.html
  - id: lake-formation-grant
    text: "With Lake Formation and Athena, Enterprise edition grants fine-grained permissions to individual Quick users and groups, and Standard edition grants them to IAM roles."
    source: https://docs.aws.amazon.com/lake-formation/latest/dg/qs-integ-lf.html
  - id: vpc-on-premises
    text: "A VPC connection also reaches data on premises when the VPC is linked to that network by Direct Connect, a VPN or a proxy."
    source: https://docs.aws.amazon.com/quick/latest/userguide/working-with-aws-vpc.html
  - id: vpc-same-region
    text: "A VPC connection works only with a VPC in the Region where you use Quick."
    source: https://docs.aws.amazon.com/quick/latest/userguide/vpc-finding-setup-information.html
  - id: vpc-peering
    text: "VPC peering between the VPC of the connection and the VPC of the data source reaches a private database in another account or Region; the VPC connection needs Enterprise edition."
    source: https://aws.amazon.com/blogs/big-data/amazon-quicksight-deployment-models-for-cross-account-and-cross-region-access-to-amazon-redshift-and-amazon-rds/
  - id: redshift-rule
    text: "To reach a Redshift cluster by its public address, its security group needs an inbound rule for the Quick IP range of the Region where Quick runs."
    source: https://docs.aws.amazon.com/quick/latest/userguide/enabling-access-redshift.html
cards:
  - id: quicksight-019
    q: "A shared AWS Quick Sight dashboard must show each reader only their assigned sales region. What dataset control fits?"
    a: "User-based row-level security. Map users or groups to allowed region values in a permissions dataset."
    facts: [user-rules]
  - id: quicksight-020
    q: "An AWS Quick Sight reader has no matching user or group entry in the dataset's RLS rules. What rows are visible?"
    a: "None. A restricted reader needs a matching permission rule."
    facts: [no-rule]
  - id: quicksight-021
    q: "A dataset owner tests AWS Quick Sight row-level security and still sees all regions. Does that prove the reader rules failed?"
    a: "No. Dataset owners can still see all data. Test the intended reader identity."
    trap: true
    facts: [owner-access]
  - id: quicksight-022
    q: "An AWS Quick Sight RLS permissions row names a user but leaves every restricted data field NULL. Does that deny the user all rows?"
    a: "No. A named user with unrestricted field values gets all rows."
    trap: true
    facts: [unrestricted-user]
  - id: quicksight-023
    q: "An AWS Quick Sight permissions dataset contains only rows with every column empty, including user and group identifiers. Does this grant everyone access?"
    a: "No. Quick Sight skips fully empty rules; if every rule is skipped, none grants access."
    trap: true
    facts: [unrestricted-user]
  - id: quicksight-024
    q: "An AWS Quick Sight author tries to restrict readers by a numeric account field using user-based RLS. What field-type limitation matters?"
    a: "RLS supports text fields, not numeric or date fields. Use a suitable text access field."
    facts: [text-fields]
  - id: quicksight-025
    q: "AWS Quick Sight must reach a private database, but a VPC connection still times out. Which network controls should be checked?"
    a: "Routes, subnets, security groups and network ACLs for the connection's VPC interfaces. Creating the connection does not bypass those controls."
    facts: [vpc-path]
  - id: quicksight-026
    q: "A database firewall must recognize traffic from AWS Quick Sight. Should it allow addresses used to browse the Quick website?"
    a: "No. Use the published regional outbound ranges for database connectivity. Website and API access addresses serve a different purpose."
    trap: true
    facts: [regional-ranges]
  - id: quicksight-035
    q: "An application embeds an AWS Quick Sight dashboard for visitors who have no Quick account, and each must see only their own tenant's rows. What fits?"
    a: "Tag-based row-level security. Pass session tag values with GenerateEmbedUrlForAnonymousUser."
    facts: [tag-rls]
  - id: quicksight-036
    q: "AWS Quick Sight Enterprise queries Lake Formation tables through Athena, and analysts need different fine-grained access. To which identities are permissions granted?"
    a: "To the individual Quick users and groups. Standard edition grants them to IAM roles instead."
    facts: [lake-formation-grant]
  - id: quicksight-059
    q: "AWS Quick Sight runs in one Region, and a private Amazon RDS database sits in another. Can a VPC connection point straight to that database VPC?"
    a: "No. The VPC connection must use a VPC in the **Quick Region**.\nLink that VPC to the database VPC, for example with **VPC peering**."
    trap: true
    facts: [vpc-same-region, vpc-peering]
  - id: quicksight-060
    q: "A publicly accessible Amazon Redshift cluster refuses connections from AWS Quick Sight. Which rule is missing?"
    a: "An **inbound security group rule** for the Quick IP range of the Region where Quick runs, on the cluster port.\nThe Region of the cluster does not decide the range."
    facts: [redshift-rule, regional-ranges]
---
Quick Sight dataset permissions determine which rows a reader sees. A VPC connection determines how Quick reaches private data. Network connectivity and row permissions need separate configuration.

### How it works

1. Create a permissions dataset with user or group identifiers and the allowed text values for restricted fields.
2. Apply it as user-based row-level security (RLS) to the target dataset. A reader without a matching rule sees no rows.
3. Test with reader identities. Dataset owners retain access to all rows.
4. Review empty values carefully. A named identity with blank restriction values gets all rows; a wholly empty rule is skipped.
5. For embedded dashboards with anonymous users, use tag-based RLS. With Lake Formation, grant permissions to Quick users and groups.
6. For a private source, create a VPC connection. Its elastic network interfaces, virtual network adapters, use the VPC's routes, subnets and traffic controls, and the security groups on both sides must allow the traffic.

| Requirement | Control |
| --- | --- |
| Different regional rows for readers | RLS permissions dataset |
| Private database network path | VPC connection |
| Database on premises | VPC connection plus Direct Connect or VPN |
| Private database in another Region or account | VPC connection plus VPC peering |
| Rows per tenant for anonymous embedded users | Tag-based RLS |
| Data lake permissions in Athena | Lake Formation grants |
| Identify outbound database traffic | Published regional IP ranges |

### Exam cues

- If the question says a shared dashboard needs different regional views, think RLS, because rules restrict rows for each user or group.
- If the question says an owner sees everything despite RLS, think owner behavior, because reader restrictions do not hide rows from dataset owners.
- If the question says a VPC connection exists but the source times out, think network controls, because the connection still obeys routes, ACLs and security groups.
- If the question says a private database in another Region, think a VPC connection plus VPC peering, because the connection itself stays in the Quick Region.

### Remember

- User-based RLS is an Enterprise feature and filters text fields.
- A missing reader rule denies rows; blank restrictions for a named identity grant all rows.
- RLS datasets do not support anomaly detection.
- VPC connections need Enterprise edition and a VPC in the Quick Region.

> **Trap:** A blank restriction value is different from a wholly empty permission row. Test the rules with the intended reader identity.
