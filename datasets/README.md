# Project Datasets

The original project uses the following Databricks schemas:

- workspace.art_bronze
- workspace.art_silver
- workspace.art_gold

## Verified inventory

| Layer | Delta tables | Reported storage MiB |
|---|---:|---:|
| Bronze | 32 | 57.838 |
| Silver | 47 | 73.190 |
| Gold | 55 | 47.440 |
| Total | 134 | 178.468 |

The raw volume contains 30 top-level objects.
The application data directory contains 43 objects.

## Repository data structure

- inventory/: Actual dataset and catalog inventories.
- schemas/: All 134 table schema definitions and data dictionary.
- raw_samples/: Approved original source data samples.
- bronze/: Approved Bronze dataset exports.
- silver/: Approved Silver dataset exports.
- gold/: Approved Gold dataset exports.
- delta_samples/: Independent Delta Lake sample tables.

Actual data exports are subject to source licensing,
privacy review and file-size constraints.

The complete original datasets and managed Delta tables
remain in Databricks.

An exported Delta sample is a new independent table,
not a copy of the original managed table transaction history.

## Reproduction

The notebooks directory contains the original implementation
sequence, including data collection and Bronze, Silver
and Gold processing.

Environment-specific paths and credentials may need adaptation.

Third-party data remains subject to its original licensing terms.
