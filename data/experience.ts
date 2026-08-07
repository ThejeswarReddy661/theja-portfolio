export type ExperienceItem = {
  number: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
};

export const experiences: ExperienceItem[] = [
  {
    number: "01",
    period: "Jan 2026 — Present",
    role: "Information Technology Specialist I",
    company: "California Department of Corrections and Rehabilitation",
    location: "California, United States",
    summary:
      "Supporting enterprise research, reporting, analytics, and data operations through SAS programming, Power BI, structured reporting datasets, data validation, governance, and secure data solutions.",
    responsibilities: [
      "Generate operational and ad-hoc reports supporting performance analytics, research reporting, and management decision-making.",
      "Design and develop Power BI dashboards and visualizations for trends, metrics, and operational performance.",
      "Develop SAS programs and complex algorithms used by the Office of Research for analytical reporting.",
      "Perform data extraction, assessment, validation, and specialized reporting for internal and external stakeholders.",
      "Develop and organize SAS datasets supporting departmental reports, dashboards, population analysis, and projection reporting.",
      "Design scalable reporting datasets and data models for operational analytics and business intelligence.",
      "Support data governance, data quality validation, reporting reliability, documentation, security, and privacy compliance.",
    ],
    technologies: [
      "SAS",
      "Power BI",
      "SQL",
      "Data Validation",
      "Data Modeling",
      "Data Quality",
      "Operational Reporting",
      "Analytics",
      "Data Governance",
    ],
  },
  {
    number: "02",
    period: "Oct 2024 — Jan 2026",
    role: "Information Technology Specialist I – DBA",
    company: "Department of Forestry and Fire Protection",
    location: "Sacramento, California",
    summary:
      "Managed enterprise Oracle and SQL Server environments across on-premise and Azure infrastructure while supporting migrations, performance optimization, reporting systems, database reliability, and production operations.",
    responsibilities: [
      "Managed Oracle and SQL Server database deployments across on-premise and Microsoft Azure environments.",
      "Performed database backup, recovery, patching, upgrades, maintenance, and environment monitoring.",
      "Optimized SQL performance through indexing strategies, query tuning, troubleshooting, and database monitoring.",
      "Supported large-scale database migration and modernization initiatives involving Oracle, SQL Server, and Azure.",
      "Implemented data migration and transformation tasks supporting modernization and operational reporting.",
      "Supported DEV, TEST, UAT, and PROD database environments while maintaining data integrity and security.",
      "Managed Power BI administration including users, gateways, reports, dashboards, and performance monitoring.",
      "Integrated Power BI reporting solutions with enterprise data sources and business applications.",
    ],
    technologies: [
      "Oracle",
      "SQL Server",
      "Microsoft Azure",
      "SQL",
      "Power BI",
      "Database Administration",
      "Data Migration",
      "Performance Tuning",
      "Backup & Recovery",
      "Query Optimization",
    ],
  },
  {
    number: "03",
    period: "Dec 2020 — Jul 2022",
    role: "Software QA Engineer",
    company: "Cognizant",
    location: "Bengaluru, India",
    summary:
      "Supported enterprise Snowflake data warehouse and ETL/ELT environments through SQL-based validation, data reconciliation, dimensional-model testing, AWS S3 workflow validation, and Agile quality engineering.",
    responsibilities: [
      "Supported Snowflake data warehouse environments and ETL/ELT pipelines used for enterprise analytics and reporting.",
      "Developed SQL queries to validate extraction logic, transformations, business rules, and reporting outputs.",
      "Performed end-to-end ETL testing, database testing, data reconciliation, and validation across TEST, UAT, and PROD.",
      "Validated AWS S3 and Snowflake data processing workflows including structured datasets and data movement.",
      "Validated dimensional models, fact tables, and reporting datasets for data quality and business-rule compliance.",
      "Supported Snowflake performance optimization by identifying data-processing issues.",
      "Used HP ALM, Jira, Confluence, Git, Jenkins, and CI/CD tools across Agile delivery workflows.",
      "Collaborated with developers, analysts, QA teams, and data teams to improve data reliability and reporting accuracy.",
    ],
    technologies: [
      "Snowflake",
      "SQL",
      "ETL",
      "ELT",
      "AWS S3",
      "Data Validation",
      "ETL Testing",
      "Data Reconciliation",
      "Jenkins",
      "Git",
      "Jira",
      "HP ALM",
    ],
  },
];