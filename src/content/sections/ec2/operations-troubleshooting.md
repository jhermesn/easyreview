---
title: EC2 operations and troubleshooting
level: associate
order: 180
facts:
  - id: image-reboot
    text: "For EC2 CreateImage, NoReboot defaults to false, so EC2 reboots a running instance before taking snapshots."
    source: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html
  - id: image-no-reboot
    text: "When EC2 CreateImage uses NoReboot=true, the instance is not rebooted and file system integrity is not guaranteed."
    source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html#how-to-create-ebs-ami
cards:
  - id: ec2-177
    q: "How does NoReboot affect EC2 AMI creation from a running instance?"
    a: "False is the default and reboots the instance. True skips the reboot, so file system integrity is not guaranteed."
    facts: [image-reboot, image-no-reboot]
---
Creating an EC2 AMI from a running instance involves a choice between rebooting before snapshots and skipping the reboot without a file system integrity guarantee.

### How it works

1. Leave CreateImage NoReboot at its default false value to reboot the running instance before taking snapshots.
2. Set NoReboot to true only with the understanding that EC2 skips the reboot and does not guarantee file system integrity.

### Exam cues

- If the question says a running instance rebooted during AMI creation, think NoReboot=false, because that is the default behavior.
- If the question says an AMI must be created without rebooting, think NoReboot=true, because it skips the reboot but gives no file system integrity guarantee.

### Remember

- NoReboot defaults to false.
- NoReboot=true skips the reboot.

> **Trap:** Skipping the reboot does not guarantee file system integrity in the resulting image.
