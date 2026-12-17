import { site, links, education, experience, certifications, projects, skills } from "@/data/site";

// JSON-LD: tells Google (and AI search) who this page is about, in a format machines read.
// Built from site.js, so it stays correct when you edit your content there.
export default function StructuredData() {
  const job = experience[0];
  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.fullName,
    alternateName: site.alternateNames,
    jobTitle: site.role,
    description: site.description,
    url: site.url,
    image: `${site.url}/images/hero-portrait.webp`,
    sameAs: [links.linkedin, links.github],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    ...(job && { worksFor: { "@type": "Organization", name: job.company.name, url: job.company.url } }),
    knowsAbout: skills.flatMap((group) => group.items.map((item) => (typeof item === "string" ? item : item.name))),
    hasCredential: certifications.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.name,
      recognizedBy: { "@type": "Organization", name: cert.issuer },
      url: cert.url,
    })),
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.fullName, inLanguage: "en-IN" },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: site.seoTitle,
        isPartOf: { "@id": `${site.url}/#website` },
        mainEntity: person,
      },
      ...projects.map((project) => ({
        "@type": "SoftwareApplication",
        name: project.name,
        url: project.url,
        description: project.description,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        author: { "@id": `${site.url}/#person` },
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so text in site.js can never break out of the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
