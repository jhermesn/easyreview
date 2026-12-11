---
title: "FSx for Windows File Server basics"
level: foundational
order: 5
facts:
  - id: windows-files
    text: "Amazon FSx for Windows File Server offers Microsoft Windows file servers that are fully managed and use a native Windows file system."
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html#what-is
  - id: smb
    text: FSx for Windows File Server provides managed Windows file servers and supports SMB versions 2.0 through 3.1.1.
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html#fsx-access-shares
  - id: active-directory
    text: For authentication and access control, FSx for Windows File Server joins a Microsoft Active Directory domain, either AWS Managed Microsoft AD or one the customer runs.
    source: https://docs.aws.amazon.com/fsx/latest/WindowsGuide/aws-ad-integration-fsxW.html#aws-ad-integration-fsxW
cards:
  - id: fsx-for-windows-010
    q: "Windows applications need a shared SMB file system on AWS that works with Windows features. Which service fits?"
    a: "Amazon FSx for Windows File Server."
    facts: [windows-files]
  - id: fsx-for-windows-001
    q: Which types of Active Directory can FSx for Windows File Server join for authentication?
    a: Either AWS Managed Microsoft AD or a Microsoft Active Directory domain the customer runs.
    facts: [active-directory]
  - id: fsx-for-windows-004
    q: "Does a team need to manage Windows file server hardware or OS patching when using Amazon FSx for Windows File Server?"
    a: "No. Amazon FSx for Windows File Server is a fully managed service that runs Microsoft Windows file servers with a native Windows file system."
    trap: true
    facts: [windows-files]
revised:
  - date: 2026-11-23
    note: The directory card now tests the supported Active Directory types.
    cards: [fsx-for-windows-001]
  - date: 2026-11-23
    note: The SMB card now tests the supported protocol versions.
    cards: [fsx-for-windows-004]
  - date: 2026-12-11
    note: "Flashcards were rewritten to ask what the mapped exam guide items cover at this section's depth."
    cards: [fsx-for-windows-004]
---
Amazon FSx for Windows File Server gives Windows workloads managed file shares.

### How it works

1. Create the file system.
2. Windows clients connect to the shares.
3. AWS manages the Windows file servers.

### Exam cues

- If the question says Windows file shares on AWS, think FSx for Windows File Server.

### Remember

- Native Windows file system.
- SMB versions 2.0 through 3.1.1 are supported.

> **Trap:** Linux shared files use Amazon EFS; Windows shares use FSx for Windows File Server.
