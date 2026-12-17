---
title: Storage Gateway operations and troubleshooting
level: associate
order: 900
facts:
  - id: filesystem-fsck
    text: "For a corrupted gateway file system, fsck can check for errors and attempt a repair."
    source: https://docs.aws.amazon.com/storagegateway/latest/vgw/best-practices.html
cards:
  - id: storage-gateway-024
    q: "A Storage Gateway file system reports corruption. What recovery action should the operator attempt?"
    a: "Check the file system for errors and attempt a repair."
    facts: ["filesystem-fsck"]
---
Storage Gateway file system troubleshooting includes checking corruption and attempting repairs.

### How it works

1. Use `fsck` to check a corrupted gateway file system for errors.
2. Attempt a repair with `fsck`.

### Exam cues

- If the question says a Storage Gateway file system is corrupted, think `fsck`, because it can check errors and attempt repair.

### Remember

- `fsck` can check gateway file system errors and attempt a repair.

> **Trap:** A repair attempt does not guarantee that file system corruption is repaired.
