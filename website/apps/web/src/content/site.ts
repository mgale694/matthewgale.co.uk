/** Shared by the browser and sitemap generator. Keep this file environment-independent. */
export const site = {
  name: "Matthew Gale",
  title: "Quantitative developer",
  url: "https://matthewgale.co.uk",
  description:
    "Quantitative developer in London. Financial models, production software, and independent projects at the intersection of markets and technology.",
  email: "hello@matthewgale.co.uk",
  location: "London, UK",
  github: "https://github.com/mgale694",
  linkedin: "https://linkedin.com/in/M-Gale",
  photography: "https://mattgale-photography.pages.dev",
  blog: {
    enabled: false,
    externalUrl: "https://atlas-website-6cn.pages.dev/research/",
  },
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export function researchUrl(slug?: string) {
  if (!site.blog.externalUrl) return undefined;
  return `${site.blog.externalUrl.replace(/\/$/, "")}/${slug ? `${slug.replace(/^\/+|\/+$/g, "")}/` : ""}`;
}

export const experience = [
  {
    period: "2021 – Present",
    title: "Quantitative developer",
    description:
      "Lead technical design for credit risk software, support around 40 financial models and mentor junior engineers.",
    details: [
      "Moved legacy models to Python APIs on Azure, cutting infrastructure costs by about 75%.",
      "Co-developed Python libraries for backtesting and built a React portal for comparing portfolios and analysing expected credit losses.",
      "Built an asynchronous model engine so researchers could rerun credit loss calculations with different assumptions and compare the results.",
      "Built model monitoring pipelines with Databricks and PySpark. Helped cut data quality checks from about a day to 20 minutes.",
      "Automated thousands of model regression tests and tracked model and parameter versions so results could be reproduced for audit.",
      "Built a Model Context Protocol (MCP) server that gives AI assistants permission-controlled access to financial data and engineering tools.",
    ],
  },
  {
    period: "2020 – 2021",
    title: "Technology graduate",
    description: "Built checks and reporting pipelines for external data providers and analysed loan default and recovery data for credit risk research.",
  },
  {
    period: "2020",
    title: "Data science secondment",
    description: "Prototyped differential privacy and homomorphic encryption techniques in Python and presented their potential uses to senior leaders.",
  },
  {
    period: "2019",
    title: "Assurance summer internship",
    description: "Reviewed revenue and intercompany accounts for listed companies and worked directly with clients to verify sales and purchases.",
  },
];

export const skills = [
  {
    title: "Domain",
    items: [
      "Credit risk",
      "Portfolio analytics",
      "Macroeconomic scenarios",
      "Sensitivity analysis",
      "Model governance",
    ],
  },
  {
    title: "Skills",
    items: [
      "Python / SQL",
      "FastAPI / Pydantic",
      "Azure / CI/CD",
      "TypeScript / React",
      "C++ / Rust",
    ],
  },
  {
    title: "Interests",
    items: [
      "Financial markets",
      "Rates & credit",
      "Independent research",
      "Developer tooling",
      "Film photography",
    ],
  },
];

export const certifications = [
  {
    title: "Financial Risk Manager (FRM)",
    detail: "Part I",
  },
  {
    title: "Microsoft Azure Fundamentals",
    detail: "AZ-900",
  },
] as const;
