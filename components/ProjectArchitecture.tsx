"use client";

import { motion } from "framer-motion";

type ProjectArchitectureProps = {
  projectSlug: string;
};

type ArchitectureNodeProps = {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  delay?: number;
};

function ArchitectureNode({
  number,
  eyebrow,
  title,
  description,
  delay = 0,
}: ArchitectureNodeProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-6 transition duration-300 hover:border-white/25 hover:bg-zinc-900"
    >
      <div className="flex items-start justify-between gap-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-600">
          {eyebrow}
        </p>

        <span className="font-mono text-xs text-zinc-700">
          {number}
        </span>
      </div>

      <h3 className="mt-8 text-xl font-medium tracking-[-0.02em] text-white">
        {title}
      </h3>

      {description && (
        <p className="mt-3 text-sm leading-6 text-zinc-500">
          {description}
        </p>
      )}

      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
}

function Connector() {
  return (
    <div
      aria-hidden="true"
      className="flex h-12 items-center justify-center"
    >
      <div className="relative h-full w-px bg-white/10">
        <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-zinc-700" />
      </div>
    </div>
  );
}

function NYCArchitecture() {
  return (
    <div>
      <div className="mx-auto max-w-xl">
        <ArchitectureNode
          number="01"
          eyebrow="Source"
          title="NYC Yellow Taxi Parquet Data"
          description="Monthly NYC Yellow Taxi trip datasets stored in Parquet format."
        />

        <Connector />

        <ArchitectureNode
          number="02"
          eyebrow="Ingestion"
          title="Local Raw Data"
          description="Source datasets are downloaded and preserved before transformation."
          delay={0.03}
        />

        <Connector />

        <ArchitectureNode
          number="03"
          eyebrow="Processing"
          title="PySpark Transformation Pipeline"
          description="Distributed transformations, business rules, derived columns, and record validation."
          delay={0.06}
        />
      </div>

      <Connector />

      <div className="relative grid gap-4 md:grid-cols-2">
        <ArchitectureNode
          number="04A"
          eyebrow="Quality"
          title="Valid Processed Data"
          description="Records that satisfy pipeline validation rules."
          delay={0.08}
        />

        <ArchitectureNode
          number="04B"
          eyebrow="Quality"
          title="Rejected Records"
          description="Invalid records remain visible for audit and troubleshooting."
          delay={0.1}
        />
      </div>

      <div className="mx-auto max-w-xl">
        <Connector />

        <ArchitectureNode
          number="05"
          eyebrow="Validation"
          title="Data Quality Validation"
          description="Automated checks validate processed output, rejected data, and reconciliation."
          delay={0.12}
        />

        <Connector />

        <ArchitectureNode
          number="06"
          eyebrow="Storage"
          title="Partitioned Parquet"
          description="Processed output is stored efficiently for downstream cloud workflows."
          delay={0.14}
        />

        <Connector />

        <ArchitectureNode
          number="07"
          eyebrow="Cloud Data Lake"
          title="Amazon S3"
          description="Raw, processed, rejected, and audit datasets are uploaded through secure AWS workflows."
          delay={0.16}
        />

        <Connector />

        <ArchitectureNode
          number="08"
          eyebrow="Warehouse Integration"
          title="Snowflake External Stage"
          description="Snowflake accesses the S3 data lake through secure storage integration."
          delay={0.18}
        />
      </div>

      <Connector />

      <div className="grid gap-4 md:grid-cols-4">
        <ArchitectureNode
          number="09"
          eyebrow="Snowflake"
          title="RAW"
          delay={0.18}
        />

        <ArchitectureNode
          number="10"
          eyebrow="Snowflake"
          title="STAGING"
          delay={0.2}
        />

        <ArchitectureNode
          number="11"
          eyebrow="Snowflake"
          title="ANALYTICS"
          delay={0.22}
        />

        <ArchitectureNode
          number="12"
          eyebrow="Snowflake"
          title="AUDIT"
          delay={0.24}
        />
      </div>

      <div className="mx-auto max-w-xl">
        <Connector />

        <ArchitectureNode
          number="13"
          eyebrow="Consumption"
          title="Business & Analytical Views"
          description="Validated warehouse data is exposed for downstream analytics and reporting."
          delay={0.25}
        />
      </div>
    </div>
  );
}

function IPLArchitecture() {
  return (
    <div className="mx-auto max-w-3xl">
      <ArchitectureNode
        number="01"
        eyebrow="Source"
        title="Cricsheet IPL JSON"
        description="Historical IPL match and ball-by-ball source data."
      />

      <Connector />

      <ArchitectureNode
        number="02"
        eyebrow="Ingestion"
        title="Python Ingestion & Profiling"
        description="Source files are inspected, profiled, and prepared for structured processing."
        delay={0.03}
      />

      <Connector />

      <ArchitectureNode
        number="03"
        eyebrow="Bronze"
        title="Raw JSON Flattening"
        description="Nested match data is converted into traceable structured datasets."
        delay={0.06}
      />

      <Connector />

      <ArchitectureNode
        number="04"
        eyebrow="Database"
        title="PostgreSQL Bronze Layer"
        description="Flattened source-aligned records are loaded into PostgreSQL."
        delay={0.08}
      />

      <Connector />

      <ArchitectureNode
        number="05"
        eyebrow="Silver"
        title="Cleaning & Standardization"
        description="Teams, players, venues, match results, deliveries, and phases are standardized."
        delay={0.1}
      />

      <Connector />

      <ArchitectureNode
        number="06"
        eyebrow="Gold"
        title="Dimensional Warehouse"
        description="Analytics-ready star-schema structures organize facts and dimensions."
        delay={0.12}
      />

      <Connector />

      <div className="grid gap-4 md:grid-cols-3">
        <ArchitectureNode
          number="07A"
          eyebrow="Gold"
          title="Dimensions"
          description="Reusable descriptive entities."
          delay={0.14}
        />

        <ArchitectureNode
          number="07B"
          eyebrow="Gold"
          title="Fact Tables"
          description="Measurable match and delivery events."
          delay={0.16}
        />

        <ArchitectureNode
          number="07C"
          eyebrow="Analytics"
          title="Business Marts"
          description="Domain-specific analytics datasets."
          delay={0.18}
        />
      </div>

      <Connector />

      <ArchitectureNode
        number="08"
        eyebrow="Semantic Layer"
        title="Reporting Views"
        description="Reusable SQL views expose consistent analytics logic to reporting applications."
        delay={0.2}
      />

      <Connector />

      <ArchitectureNode
        number="09"
        eyebrow="Consumption"
        title="Streamlit Analytics Dashboard"
        description="Interactive analytical pages consume Gold-layer reporting views."
        delay={0.22}
      />

      <Connector />

      <div className="grid gap-4 md:grid-cols-2">
        <ArchitectureNode
          number="10A"
          eyebrow="Quality"
          title="PyTest Validation"
          description="Pipeline, database, and transformation checks help protect data quality."
          delay={0.24}
        />

        <ArchitectureNode
          number="10B"
          eyebrow="CI"
          title="GitHub Actions"
          description="Automated validation runs as part of the development workflow."
          delay={0.26}
        />
      </div>
    </div>
  );
}

export default function ProjectArchitecture({
  projectSlug,
}: ProjectArchitectureProps) {
  if (projectSlug === "nyc-taxi-data-platform") {
    return <NYCArchitecture />;
  }

  if (projectSlug === "ipl-business-analytics") {
    return <IPLArchitecture />;
  }

  return null;
}