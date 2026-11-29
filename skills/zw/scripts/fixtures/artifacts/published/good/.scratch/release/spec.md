# Release spec

## Problem Statement

Releases are cut by hand.

## Solution

A release job cuts the tag and writes the notes.

## User Stories

- A maintainer runs one command and gets a tag.

## Implementation Decisions

- The job reads the changelog from git.

## Testing Decisions

- One test covers a cut with no commits.

## Out of Scope

- Publishing to a package registry.

## Further Notes

Tickets:

- #12 cut the tag
- #13 write the notes

