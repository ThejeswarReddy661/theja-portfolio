import {
  getProjectBySlug,
  projectDetails,
} from "@/data/projectDetails";
import type { Metadata } from "next";

type ProjectLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projectDetails.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: Omit<ProjectLayoutProps, "children">): Promise<Metadata> {
  const { slug } = await params;

  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project",
    };
  }

  return {
    title: project.title,

    description: project.subtitle,

    keywords: [
      project.category,
      ...project.technologies,
      "Thejeswar Reddy Mallu",
      "Data Engineering",
      "Portfolio Project",
    ],

    openGraph: {
      type: "article",
      title: project.title,
      description: project.subtitle,
      siteName: "Thejeswar Reddy Mallu",
    },

    twitter: {
      card: "summary",
      title: project.title,
      description: project.subtitle,
    },
  };
}

export default function ProjectLayout({
  children,
}: ProjectLayoutProps) {
  return children;
}