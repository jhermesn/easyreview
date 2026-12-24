---
title: SQL joins, keys and text filters
level: associate
order: 55
facts:
  - id: inner
    text: "An inner join, which is what a plain JOIN means, returns only the rows that satisfy the join condition in both tables."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_FROM_clause30.html
  - id: outer
    text: "A LEFT JOIN also keeps unmatched rows of the first table, a RIGHT JOIN those of the second and a FULL JOIN those of both; null fills the columns that have no match."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_FROM_clause30.html
  - id: unmatched-only
    text: "A FULL JOIN filtered to rows where the key of either side IS NULL returns only the keys that have no partner in the other table."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_Join_examples.html
  - id: cross
    text: "A cross join returns every combination of rows from two tables; Redshift also runs one when a query lists tables without join criteria."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_FROM_clause30.html
  - id: composite-key
    text: "A primary key or UNIQUE table constraint can cover several columns, so the combination must be unique while each column may repeat; a primary key also excludes nulls."
    source: https://docs.aws.amazon.com/dms/latest/oracle-to-aurora-postgresql-migration-playbook/chap-oracle-aurora-pg.tables.constraints.html
  - id: foreign-key
    text: "PostgreSQL foreign keys enforce referential integrity: a column accepts only values that exist in the referenced table, one table can hold several foreign keys, and by default deleting a referenced parent row raises an error unless ON DELETE CASCADE is set."
    source: https://docs.aws.amazon.com/dms/latest/oracle-to-aurora-postgresql-migration-playbook/chap-oracle-aurora-pg.tables.constraints.html
  - id: not-enforced
    text: "Redshift enforces NOT NULL but not unique, primary key or foreign key constraints; it uses the keys for planning, so invalid ones can make queries return wrong results."
    source: https://docs.aws.amazon.com/redshift/latest/dg/t_Defining_constraints.html
  - id: null-test
    text: "In Redshift a null is neither equal nor unequal to any value or to another null, so missing values are tested with IS NULL and IS NOT NULL."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_Nulls.html
  - id: like
    text: "Redshift LIKE matches the whole string with % for any sequence and _ for one character; LIKE is case-sensitive and ILIKE is not."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_patternmatching_condition_like.html
  - id: posix
    text: "The Redshift ~ operator does a case-sensitive POSIX regular expression match on any part of a string and !~ negates it; it is costly, so AWS recommends LIKE whenever possible."
    source: https://docs.aws.amazon.com/redshift/latest/dg/pattern-matching-conditions-posix.html
  - id: posix-symbols
    text: "In a Redshift POSIX pattern, ^ marks the start and $ the end, | separates alternatives, [ ] lists allowed characters, and {m} repeats the previous item m times."
    source: https://docs.aws.amazon.com/redshift/latest/dg/pattern-matching-conditions-posix.html
  - id: exclude
    text: "Redshift SELECT * EXCLUDE col1, col2 returns every column except the listed ones."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_EXCLUDE_list.html
  - id: except
    text: "EXCEPT, or its synonym MINUS, returns the rows of the first query that are not in the second."
    source: https://docs.aws.amazon.com/redshift/latest/dg/r_UNION.html
cards:
  - id: data-engineering-082
    q: "An Amazon Redshift report must list every customer, including those without orders. Which join from customers to orders fits, and what do the order columns show?"
    a: "LEFT JOIN with customers first. Order columns are null for customers with no match; an inner join would drop them."
    facts: [outer, inner]
  - id: data-engineering-083
    q: "Two Amazon Redshift tables should hold the same IDs. Which join finds the IDs missing from either one?"
    a: "A FULL JOIN on the ID, filtered to rows where either side's ID IS NULL.\nA left join would find only the IDs missing from the second table."
    facts: [unmatched-only, outer]
  - id: data-engineering-084
    q: "An Amazon Redshift query lists two tables in FROM without a join condition. What result comes back?"
    a: "A cross join: every row of one table paired with every row of the other. Add the join condition."
    trap: true
    facts: [cross]
  - id: data-engineering-085
    q: "A table in Amazon RDS for PostgreSQL records which parts each warehouse stocks. Warehouses and parts repeat across rows, but the same pair must not. Which constraint fits?"
    a: "One primary key or UNIQUE constraint over both columns. A separate unique constraint on each column would allow each warehouse only one row."
    facts: [composite-key]
  - id: data-engineering-086
    q: "A many-to-many link table in Aurora PostgreSQL must accept only existing product and tag IDs. What enforces that?"
    a: "Two foreign keys, one to each parent table. A unique constraint stops repeats but does not check that the parent exists."
    facts: [foreign-key, composite-key]
  - id: data-engineering-087
    q: "An Amazon Redshift query filters with `WHERE region = NULL` and misses the rows with no region. What is wrong?"
    a: "Use `region IS NULL`. Null is not equal to any value, not even another null."
    trap: true
    facts: [null-test]
  - id: data-engineering-088
    q: "An Amazon Redshift filter must find names that begin with a prefix in any letter case. Which operator is the simplest?"
    a: "ILIKE with the prefix and `%`. LIKE and the `~` operator are case-sensitive."
    facts: [like, posix]
  - id: data-engineering-089
    q: "In Amazon Redshift, which condition keeps references that start with INV or REF followed by six digits?"
    a: "A regular expression: `reference ~ '^(INV|REF)[0-9]{6}'`.\n`^` anchors the start, `|` gives the alternatives and `{6}` repeats the digit. LIKE has no digit class."
    facts: [posix, posix-symbols, like]
  - id: data-engineering-090
    q: "An Amazon Redshift query over billions of rows uses `~` only to find a fixed word inside a column. What change makes it cheaper?"
    a: "LIKE with `%` on both sides. Regular expression matching is computationally expensive, and AWS recommends LIKE whenever possible."
    facts: [posix, like]
  - id: data-engineering-091
    q: "In Amazon Redshift, which keyword drops two columns from `SELECT *` on a wide table: EXCLUDE or EXCEPT?"
    a: "EXCLUDE. EXCEPT compares two queries and returns rows found only in the first."
    trap: true
    facts: [exclude, except]
---
A join combines rows of two tables on related columns. Keys describe which rows are unique and how tables relate, and filters on nulls and text patterns decide which rows stay.

### How it works

1. Decide what must happen to rows without a match. That choice picks the join type.
2. State the join condition with ON or USING. Tables listed without a condition produce every pair of rows.
3. Test missing values with IS NULL. A comparison with null does not match, not even null against null.
4. Filter text with LIKE when wildcards are enough. Move to a regular expression for alternatives, character sets or repeat counts.
5. Remove unwanted columns with EXCLUDE, or compare the rows of two queries with EXCEPT.

| Join | Rows returned |
|---|---|
| INNER JOIN, or plain JOIN | Matches only |
| LEFT JOIN | Every row of the first table, plus matches |
| RIGHT JOIN | Every row of the second table, plus matches |
| FULL JOIN | Matches and the unmatched rows of both tables |
| CROSS JOIN | Every pair of rows |

| Pattern symbol in Redshift | Meaning |
|---|---|
| `%` and `_` in LIKE | Any sequence, any one character |
| `^` and `$` in a regular expression | Start, end |
| `\|` | Either alternative |
| `[0-9]` | One character from the list |
| `{3}` | Previous item exactly 3 times |

### Exam cues

- If the question says keep every row of one table even without a match, think LEFT JOIN with that table first, because an inner join drops unmatched rows.
- If the question says find keys present in only one of two tables, think FULL JOIN with an IS NULL filter, because unmatched rows carry nulls on the other side.
- If the question says the result has far more rows than either table, think missing join condition, because the engine then pairs every row with every row.
- If the question says a combination must not repeat but each value can, think one key over both columns, because a key per column would block the single values.
- If the question says match text in any letter case, think ILIKE or LOWER, because LIKE and `~` are case-sensitive.
- If the question says values must start with a fixed pattern of characters, think `^` in a regular expression, because it anchors the match to the start.

### Remember

- JOIN alone means INNER JOIN.
- Null is not equal to anything, including another null.
- LIKE covers the whole string; `~` matches any part of it.
- EXCLUDE removes columns; EXCEPT removes rows.

> **Trap:** Declared keys are enforced in PostgreSQL but not in Amazon Redshift, where duplicate keys can load and lead to wrong results.
