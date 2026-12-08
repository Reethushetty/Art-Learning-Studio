# Art Learning Studio

## Big Data–Driven Personalized Art Learning and Discovery Platform

COMP-SCI 5540 – Principles of Big Data Management

Group 6

Authors:
- Reethu Gopavarapu
- Ganesh Srija Reddy Mandapati

## Project Overview

Art Learning Studio integrates heterogeneous artwork metadata,
image datasets and educational resources into an organized
art-learning and discovery platform.

The project uses Databricks, Apache Spark, PySpark, Delta Lake,
Python, FastAPI, HTML, CSS and JavaScript.

## Architecture

External Data Sources
-> Bronze Layer
-> Silver Layer
-> Gold Layer
-> FastAPI Application
-> Art Learning Studio Website

## Repository Structure

- notebooks/: Data collection, processing and application notebooks.
- application/: Backend and frontend source code.
- evaluation/: Actual project evaluation and validation reports.
- documentation/: Supporting academic project documentation.

## Verified Project Results

- Registered ingestion datasets: 26
- Standardized museum metadata records: 184,297
- Gold artwork catalog records: 19,570
- Bronze objects: 32
- Silver objects: 47
- Gold objects: 55
- Original categories: 30
- Refined subcategories: 78
- Featured collections: 12
- Total artwork cover assignments: 120
- Real artwork cover assignments: 110
- Existing illustration assignments: 10
- Remaining empty cover assignments: 0
- Selected gallery records: 112
- Educational practice guides: 32

## Evaluation

Historical category association evaluation:
- Micro precision: 80.71%
- Micro recall: 63.13%
- Micro F1-score: 70.85%

Historical safety screening produced a high false-positive rate.
Human visual review was used to improve artwork selection.

The separate CLIP medium classification evaluation was not
completed because the previously loaded model was unavailable.

Recommendation accuracy was not quantitatively evaluated.

## Reproduction Notes

This repository is an academic source-code submission.

The complete raw datasets, Databricks Delta tables, downloaded
artwork assets, private recovery archives and application data
exports are not included.

Running the complete application requires the corresponding
Databricks data dependencies and properly configured credentials.

Notebook paths and environment-specific settings may require
adaptation. Historical correction notebooks should not be
executed blindly or against production data.

Third-party artworks and datasets retain their original licenses.

## AI-Assisted Development

ChatGPT assisted with research, programming, debugging,
classification strategies, validation and documentation.

The project team executed the implementation in Databricks
and reviewed the resulting outputs.

## Application

Art Learning Studio is deployed using Databricks Apps.
Access may require authorization and an active deployment.
