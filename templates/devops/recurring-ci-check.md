---
name: 'Recurring CI check'
about: 'Compare CI scores against acceptance rules and preserve failed runs.'
title: '[CI audit] '
labels: 'ci'
assignees: ''
---

## Decision to reproduce

<!-- Name the candidate revision, versioned inputs and decision to make. -->

## Score comparison

<!-- Before running, set the expected score, unit, operator and cutoff for each required case.
Compare unrounded measurements in the same units. Equality passes for ≥ and ≤.
Mark a missing result Not run. Accept only if every required case passes in one evaluation of the same revision. -->

| Test case | Metric and scale | Expected score | Acceptance rule | Actual score | Result and run |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## If a check fails

<!-- Hold acceptance. Record the failed run, inputs, revision, owner and next action.
Retest every required case after the fix on the same inputs and rules. Append the new results.
Keep unexplained failures open after a green retry. Document a rule change before a separate run. -->

## Implementation choice

<!-- Compare a maintained scorer before writing new code. Cite the revision evaluated
or record the specific gap that prevents reuse. -->
