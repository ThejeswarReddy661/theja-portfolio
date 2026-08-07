export type SkillGroup = {
  number: string;
  title: string;
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    number: "01",
    title: "Programming & Querying",
    description:
      "Languages used across ingestion, transformation, warehouse development, analytics, and automation workflows.",
    skills: [
      "Python",
      "SQL",
    ],
  },
  {
    number: "02",
    title: "Data Processing",
    description:
      "Tools used to transform structured and semi-structured datasets into analytics-ready data.",
    skills: [
      "PySpark",
      "Apache Spark",
      "Pandas",
      "JSON Processing",
      "Apache Parquet",
    ],
  },
  {
    number: "03",
    title: "Data Engineering",
    description:
      "Core engineering concepts demonstrated across the NYC Taxi and IPL platforms.",
    skills: [
      "ETL Pipelines",
      "Data Ingestion",
      "Data Transformation",
      "Data Validation",
      "Data Quality",
      "Data Lineage",
      "Pipeline Orchestration",
    ],
  },
  {
    number: "04",
    title: "Data Warehousing",
    description:
      "Warehouse design and modeling patterns used to create scalable analytical systems.",
    skills: [
      "Snowflake",
      "PostgreSQL",
      "Dimensional Modeling",
      "Star Schema",
      "Fact Tables",
      "Dimension Tables",
      "Analytical Marts",
    ],
  },
  {
    number: "05",
    title: "Cloud Data Engineering",
    description:
      "Cloud technologies used to move processed datasets from local pipelines into secure cloud storage and warehouses.",
    skills: [
      "AWS",
      "Amazon S3",
      "AWS IAM",
      "Boto3",
      "Snowflake Storage Integration",
    ],
  },
  {
    number: "06",
    title: "Snowflake Engineering",
    description:
      "Snowflake features implemented in the NYC Taxi enterprise warehouse.",
    skills: [
      "External Stages",
      "COPY INTO",
      "INFER_SCHEMA",
      "Storage Integration",
      "Metadata Tracking",
      "Audit Logging",
    ],
  },
  {
    number: "07",
    title: "Databases & Access",
    description:
      "Database technologies and application access layers used throughout the projects.",
    skills: [
      "PostgreSQL",
      "SQLAlchemy",
      "psycopg2",
    ],
  },
  {
    number: "08",
    title: "Testing & Quality",
    description:
      "Automated validation practices used to make data pipelines and warehouse outputs more reliable.",
    skills: [
      "PyTest",
      "Unit Testing",
      "Integration Testing",
      "Pipeline Testing",
      "Row Count Validation",
      "Referential Integrity",
    ],
  },
  {
    number: "09",
    title: "Analytics & Visualization",
    description:
      "Technologies used to turn engineered datasets into reusable reporting and interactive analysis.",
    skills: [
      "PostgreSQL Analytics",
      "Business KPI Design",
      "Streamlit",
      "Plotly",
      "Reporting Views",
    ],
  },
  {
    number: "10",
    title: "Engineering Workflow",
    description:
      "Development practices used to keep projects maintainable, reproducible, and testable.",
    skills: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "CI/CD",
      "Bash",
      "Black",
      "Ruff",
      "VS Code",
    ],
  },
];