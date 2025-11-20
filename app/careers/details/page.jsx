import dynamic from "next/dynamic";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import PageLoader from "@components/global/PageLoder";
import { jobsData } from "../../../data/jobsData";

const CareerDetails = dynamic(
  () => import("../../../components/CareersPage/CareerDetails"),
  { ssr: false }
);

const siteUrl = "https://tsecondtest.thedigitaldrift.in"; // change if different

function getJobById(id) {
  const idx = Number.isFinite(id) ? id : NaN;
  if (Number.isNaN(idx) || idx < 0 || idx >= jobsData.length) return null;
  return jobsData[idx];
}

function buildJsonLd(job, url) {
  return {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: String(job.description || job.title || job.summary || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
    datePosted: job.datePosted || new Date().toISOString(),
    employmentType: job.jobType || "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: "TSecond",
      sameAs: siteUrl,
      logo: `${siteUrl}/contactOPT/tsecond-office-1.webp`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location || "",
        addressCountry: job.country || "",
      },
    },
    url,
  };
}

export async function generateMetadata({ searchParams }) {
  const id = parseInt(searchParams?.id);
  const job = getJobById(id);

  if (!job) {
    return {
      title: "Career Details | TSecond",
      description: "Job not found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const url = `${siteUrl}/careers/details?id=${id}`;
  const title = `${job.title} | Careers at TSecond`;
  const description = job.description || job.summary || job.title;
  const ogImage = `${siteUrl}/contactOPT/tsecond-office-1.webp`;

  return {
    title,
    description,

    openGraph: {
      title,
      description,
      url,
      siteName: "TSecond",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type: "article",
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },

    robots: {
      index: true,
      follow: true,
    },
  }
};

export default function Page({ searchParams }) {
  const id = parseInt(searchParams?.id);
  const job = getJobById(id);

  if (!job) return notFound();

  const url = `${siteUrl}/careers/details?id=${id}`;
  const jsonLd = buildJsonLd(job, url);

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Suspense fallback={<PageLoader />}>
        <CareerDetails initialJob={job} />
      </Suspense>
    </main>
  );
}
