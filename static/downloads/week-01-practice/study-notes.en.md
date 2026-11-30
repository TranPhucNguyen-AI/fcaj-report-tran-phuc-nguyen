# Week 1 study notes

Prepared by the assistant on 27 November 2026. These notes are learning material, not evidence of student understanding.

- EC2 provides virtual servers; AMIs package operating systems/software, and instance types select compute capacity.
- S3 stores objects in buckets. EBS provides block storage used with EC2.
- VPC organizes networking; RDS is an example of a managed relational database. Neither was deployed in this session.
- A Region is a geographic area with multiple isolated Availability Zones. Singapore is ap-southeast-1.
- IAM controls authentication and authorization. Protect root, use suitable identities/permissions and MFA.
- AWS protects underlying infrastructure; EC2 customers manage guest OS patches, applications and security groups. S3 customers still manage data and access.
- SSH access, EC2 deployment, EBS attachment and Elastic IP allocation have not been performed. Check applicable costs/credits before provisioning. Stopping an instance alone does not establish that all related costs stop.
- AWS CLI was extracted locally from an officially signed package. Version, isolated Region/output settings and offline JSON input skeleton generation were verified. Authentication and authenticated API calls were not performed.

Student reflection is pending. See the source links in study-notes.vi.md and the report reference table.
