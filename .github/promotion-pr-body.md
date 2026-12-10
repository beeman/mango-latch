## Summary

Promotes `main` to `production`. Merging this PR publishes the version in `package.json` to the `latest` dist-tag on npm.

## Checklist for reviewers

- The `CHANGELOG.md` entry for this version describes what ships.
- The canary build for these changes has been tried where it matters.
- Merge with a merge commit, never squash, so `production` stays a fast-forward of `main`.
