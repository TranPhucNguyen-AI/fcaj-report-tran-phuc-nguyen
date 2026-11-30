# Regions, AZs and AWS identities

Prepared on 27 November 2026 by the assistant using AWS documentation. The student confirmed the topic they want clarified in the conversation on the same date.

## Region and Availability Zone

A Region is an AWS geographic area. EC2 Console displayed Singapore, ap-southeast-1, during this check. Each Region contains multiple isolated Availability Zones. Selecting a Region is different from selecting an AZ. No resources were deployed and individual AZs were not inspected.

Source: [Regions and AZs](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html).

## Root, IAM user and IAM role

Root is the account owner identity with broad authority; protect it and avoid everyday use. An IAM user is an identity created in the account, with permissions determining its allowed actions. A user can have long-term credentials if configured. A role has permissions and is assumed by a user or service when needed; it provides temporary session credentials rather than a role password or long-term access keys.

For a flash-sale example, if Lambda is later used for part of the backend, its execution role can grant the permissions needed to call other services. Root credentials should not be embedded in website code. This is a teaching example, not a deployed project architecture.

Sources: [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html), [Roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html), [Root security](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html).

## Topic still to clarify

The student said they want a clearer distinction between root, IAM users and roles. Next, provide one example of each and explain why a backend should use appropriate permissions instead of root authority. Independent understanding and role creation/assumption have not been verified.

## Repeat local tool checks

From the project folder, run `python tools/check-week1-local.py --operator student`. It checks only Git, CLI version and isolated Region/output settings, without sign-in or account API calls. Outputs are stored by actual execution date; a run on the same date updates that day's local-check files.
