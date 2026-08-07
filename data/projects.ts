export type Project = {
  number: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  architecture: string[];
  highlights: string[];
  metrics: string[];
  technologies: string[];
  github: string;
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "nyc-taxi-data-platform",
    title: "NYC Taxi Data Platform",
    category: "Cloud Data Engineering",
    description:
      "A production-inspired end-to-end data engineering platform that processes NYC Yellow Taxi data from raw Parquet files through PySpark transformations, AWS S3 cloud storage, and a layered Snowflake analytical warehouse.",
    architecture: [
      "NYC Taxi Parquet Data",
      "Python / PySpark ETL",
      "Validated & Rejected Datasets",
      "Amazon S3 Data Lake",
      "Snowflake External Stage",
      "RAW → STAGING → ANALYTICS",
      "Audit & Business Views",
    ],
    highlights: [
      "Built PySpark processing pipelines for large Parquet datasets.",
      "Applied business-rule validation and separated valid and rejected records.",
      "Stored optimized partitioned Parquet datasets.",
      "Extended the pipeline into Amazon S3 using Boto3 and secure IAM authentication.",
      "Implemented checksums, duplicate-upload prevention, audit manifests, versioning, and encryption.",
      "Integrated Amazon S3 with Snowflake through Storage Integration and External Stages.",
      "Implemented automatic Parquet schema discovery using INFER_SCHEMA.",
      "Built RAW, STAGING, ANALYTICS, and AUDIT warehouse layers.",
      "Added warehouse-level row-count, duplicate, metadata, and reconciliation validation.",
    ],
    metrics: [
      "4 Snowflake layers",
      "PySpark ETL",
      "AWS S3 data lake",
      "Automated validation",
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
    ],
    github:
      "https://github.com/ThejeswarReddy661/nyc-taxi-data-platform",
  },
  {
    number: "02",
    slug: "ipl-business-analytics",
    title: "IPL Business Analytics & Data Warehouse",
    category: "Data Engineering & Analytics",
    description:
      "An end-to-end IPL data engineering and analytics platform that transforms historical cricket data into a validated PostgreSQL warehouse, dimensional models, business marts, reusable reporting views, and interactive dashboards.",
    architecture: [
      "Cricsheet IPL JSON",
      "Python Ingestion",
      "Bronze Flattening",
      "PostgreSQL Bronze",
      "Silver Standardization",
      "Gold Dimensional Warehouse",
      "Business Marts",
      "Reporting Views",
      "Streamlit Dashboard",
    ],
    highlights: [
      "Built ingestion and profiling workflows for nested IPL JSON datasets.",
      "Implemented Raw, Bronze, Silver, and Gold medallion layers.",
      "Designed a dimensional PostgreSQL warehouse using fact and dimension tables.",
      "Created business marts for team, player, venue, toss, match-phase, and executive analytics.",
      "Built reusable Gold reporting views for analytics and dashboards.",
      "Implemented automated unit, integration, database, and pipeline testing.",
      "Added GitHub Actions continuous integration for warehouse validation.",
      "Developed a multi-page Streamlit dashboard backed by PostgreSQL Gold views.",
    ],
    metrics: [
      "1,243 matches",
      "295,732 deliveries",
      "6 dimensions",
      "6 fact tables",
      "7 marts",
      "25 reporting views",
    ],
    technologies: [
      "Python",
      "Pandas",
      "PostgreSQL",
      "SQL",
      "SQLAlchemy",
      "psycopg2",
      "PyTest",
      "GitHub Actions",
      "Streamlit",
      "Plotly",
      "Bash",
      "Ruff",
      "Black",
    ],
    github:
      "https://github.com/ThejeswarReddy661/ipl-business-analytics",
  },
];