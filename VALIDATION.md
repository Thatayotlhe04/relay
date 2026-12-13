# Gate A validation evidence

Executed 12 December 2026 in `/workspace/scratch/66892d5b92aa/relay`.

## Executed model check

Command: `python3 model.py`

Exit status: 0.

Output:

```text
PASS: five scenario arithmetic checks and per-merchant reference checks. No application tests run.
Conversion sensitivity: net revenue / contribution per merchant before fixed costs
0.10 23.750000 -10.750000
0.20 47.500000 13.000000
0.30 71.250000 36.750000
Generated UNIT-ECONOMICS.csv: 5 scenarios; all operating costs are assumptions.
```

## Executed document checks

A local Python standard-library check parsed each CSV, checked for missing/extra columns and empty fields, resolved FEASIBILITY.md source identifiers, and checked the conditional verdict and zero-budget template.

```text
COST-REGISTER.csv 20 rows; complete columns
UNIT-ECONOMICS.csv 5 rows; complete columns
RELEASE-EVIDENCE.csv 41 rows; complete columns
PASS: source identifiers resolve; conditional verdict and zero-budget template present.
```

These checks validate structure and scenario arithmetic only. They do not validate provider prices, legal conclusions or account eligibility beyond the cited desk research.

## Browser evidence

The actual Sendblue desktop homepage was opened and screenshots viewed; Product navigation was opened and the page scrolled. Observations are recorded in DESIGN-REFERENCE.md. No screenshot was represented as a Relay deliverable. Mobile and full responsive reference testing were not performed.

## Not run

No app compilation, production build, unit/integration/contract/E2E suite, tenant-isolation test, payment test, webhook test, AI evaluation, accessibility audit, load test, backup restoration, CI or live provider test. There is no implementation to test. All four channels and payments remain unverified live.

No paid or external production operation occurred. No provider account was created and no external commercial agreement was accepted.
