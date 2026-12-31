# Security policy

## Reporting a vulnerability

Report it privately, through GitHub's
[private vulnerability reporting](https://github.com/therealm-tech/websiste/security/advisories/new).
Only you and the maintainers see the report.

Never open a public issue, pull request or discussion for it: a vulnerability
described in public is disclosed before it is fixed.

A useful report holds:

- the affected version, or the page's address if you found it on the live site;
- the steps to reproduce it;
- the impact as you see it.

## Supported versions

Fixes ship in a new release. Only the latest release of the application and the
latest release of the chart are supported.

## Scope

In scope:

- the site's own code, such as a script injection in a page;
- the container image: its nginx configuration, its contents, the privileges it
  runs with;
- the Helm chart's defaults;
- the workflows that build and publish them.

Out of scope:

- a vulnerability in a dependency that is already public upstream: report it
  there, Renovate brings the fix in;
- a finding that needs an already compromised host or account;
- scanner output with no path to exploitation.

## What happens next

1. The maintainers acknowledge the report.
2. They assess it with you, in the draft advisory.
3. The fix is prepared in the advisory's private fork.
4. A release ships the fix.
5. The advisory is published, with a CVE when the impact warrants one, and
   credits you unless you prefer otherwise.

Reports are handled on a best-effort basis.
