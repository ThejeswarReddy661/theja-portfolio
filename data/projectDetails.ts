export type ProjectDetail = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  overview: string;
  problem: string;
  architecture: string[];
  engineeringDecisions: string[];
  outcomes: string[];
  repositoryStructure: string[];
  technologies: string[];
  github: string;
};

export const projectDetails: ProjectDetail[] = [
  {
    slug: "nyc-taxi-data-platform",
    number: "01",
    title: "NYC Taxi Data Platform",
    subtitle:
      "A production-inspired cloud data engineering platform built with PySpark, Amazon S3, and Snowflake.",
    category: "Cloud Data Engineering",
    overview:
      "This project processes NYC Yellow Taxi data through a layered data engineering workflow. Raw Parquet files are validated and transformed with PySpark, separated into processed and rejected datasets, uploaded into Amazon S3, and then loaded into a Snowflake enterprise warehouse.",
    problem:
      "Large taxi datasets cannot be used reliably for analytics until records are validated, standardized, transformed, stored efficiently, and made available through business-ready warehouse structures.",
    architecture: [
      "NYC Yellow Taxi Parquet Data",
      "Raw Local Storage",
      "PySpark Transformation Pipeline",
      "Valid / Rejected Data Separation",
      "Data Quality Validation",
      "Partitioned Parquet Storage",
      "Amazon S3 Data Lake",
      "Snowflake Storage Integration",
      "External Stages",
      "INFER_SCHEMA / COPY INTO",
      "RAW Layer",
      "STAGING Layer",
      "ANALYTICS Layer",
      "AUDIT Layer",
      "Business Reporting Views",
    ],
    engineeringDecisions: [
      "Used PySpark for distributed processing of Parquet-based taxi data.",
      "Separated accepted records from rejected records to make data-quality failures visible instead of silently dropping them.",
      "Used partitioned Parquet output to support efficient downstream storage and processing.",
      "Added Amazon S3 as a cloud data-lake layer with Boto3-based uploads.",
      "Used checksums and duplicate-upload prevention to reduce unnecessary repeated uploads.",
      "Used Snowflake Storage Integration and External Stages to access S3 securely.",
      "Used automatic Parquet schema discovery through INFER_SCHEMA.",
      "Organized Snowflake into RAW, STAGING, ANALYTICS, and AUDIT layers.",
      "Added validation for row counts, duplicates, metadata, file loading, and processed-versus-rejected reconciliation.",
    ],
    outcomes: [
      "End-to-end local-to-cloud data pipeline.",
      "Automated data-quality validation.",
      "Secure S3 and Snowflake integration.",
      "Layered analytical warehouse.",
      "Business-ready analytical views.",
      "Production-style audit and monitoring design.",
    ],
    repositoryStructure: [
      "src/ingestion",
      "src/processing",
      "src/quality",
      "src/cloud",
      "tests",
      "data/raw",
      "data/processed",
      "data/rejected",
      "snowflake/setup",
      "snowflake/integrations",
      "snowflake/stages",
      "snowflake/loading",
      "snowflake/transformations",
      "snowflake/analytics",
      "snowflake/validation",
    ],
    technologies: [
      "Python",
      "PySpark",
      "Apache Spark",
      "Apache Parquet",
      "AWS S3",
      "AWS IAM",
      "Boto3",
      "Snowflake",
      "SQL",
      "PyTest",
      "Git",
      "GitHub",
    ],
    github:
      "https://github.com/ThejeswarReddy661/nyc-taxi-data-platform",
  },
  {
    slug: "ipl-business-analytics",
    number: "02",
    title: "IPL Business Analytics & Data Warehouse",
    subtitle:
      "An end-to-end PostgreSQL analytics platform using medallion architecture, dimensional modeling, testing, and interactive dashboards.",
    category: "Data Engineering & Analytics",
    overview:
      "This project transforms historical IPL match and ball-by-ball data into a validated PostgreSQL analytical warehouse using Raw, Bronze, Silver, and Gold layers. The Gold layer provides dimensional models, business marts, reporting views, and Streamlit dashboards.",
    problem:
      "Basic cricket dashboards usually show isolated statistics. This project treats IPL data as a structured analytics platform capable of supporting team, player, venue, toss, match-phase, and executive-level analysis.",
    architecture: [
      "Cricsheet IPL JSON",
      "Player Register",
      "Raw Data Layer",
      "Python Ingestion & Profiling",
      "Bronze JSON Flattening",
      "PostgreSQL Bronze",
      "Silver Cleaning & Standardization",
      "PostgreSQL Silver",
      "Gold Dimensional Transformation",
      "6 Dimension Tables",
      "6 Fact Tables",
      "7 Business Marts",
      "25 Reporting Views",
      "PostgreSQL Analytics",
      "Streamlit Dashboard",
      "PyTest Validation",
      "GitHub Actions CI",
    ],
    engineeringDecisions: [
      "Preserved source data in a Raw layer before applying transformations.",
      "Flattened nested JSON into traceable Bronze datasets.",
      "Added audit fields such as source record keys, payload hashes, timestamps, and pipeline run identifiers.",
      "Applied controlled standardization in the Silver layer for teams, venues, players, match results, deliveries, and match phases.",
      "Created dimensional Gold models with separate fact and dimension grains.",
      "Built business marts for team, batting, bowling, venue, toss, match-phase, and executive analytics.",
      "Created reusable reporting views for dashboards and BI tools.",
      "Added unit, integration, database, and pipeline validation tests.",
      "Used GitHub Actions to validate the warehouse through CI.",
      "Built a multi-page Streamlit dashboard on top of Gold reporting views.",
    ],
    outcomes: [
      "1,243 IPL matches processed.",
      "295,732 ball-by-ball delivery records processed.",
      "14,705 wicket events processed.",
      "6 dimensions and 6 fact tables.",
      "7 business marts.",
      "25 reusable reporting views.",
      "4 dashboard pages.",
      "One-command end-to-end pipeline execution.",
    ],
    repositoryStructure: [
      ".github/workflows",
      "config",
      "dashboard",
      "data/raw",
      "data/bronze",
      "data/processed",
      "data/reference",
      "docs/architecture",
      "docs/data_model",
      "metadata",
      "notebooks",
      "reports",
      "scripts",
      "sql/analysis",
      "sql/ddl",
      "sql/views",
      "src/bronze",
      "src/ingestion",
      "src/loading",
      "src/profiling",
      "src/transformation",
      "src/validation",
      "tests",
    ],
    technologies: [
      "Python",
      "Pandas",
      "PostgreSQL",
      "SQL",
      "SQLAlchemy",
      "psycopg2",
      "Dimensional Modeling",
      "Star Schema",
      "PyTest",
      "GitHub Actions",
      "Streamlit",
      "Plotly",
      "Bash",
      "Black",
      "Ruff",
    ],
    github:
      "https://github.com/ThejeswarReddy661/ipl-business-analytics",
  },
];

export function getProjectBySlug(slug: string) {
  return projectDetails.find((project) => project.slug === slug);
}