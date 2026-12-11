import { site, siteUrl } from "@/lib/site"

const personId = `${siteUrl}/#person`
const websiteId = `${siteUrl}/#website`

// WebSite.name is what Google uses for the site name shown above the result instead of the bare domain.
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: site.name,
      alternateName: [site.fullName, "edgaropech.dev"],
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: `${siteUrl}/`,
      name: site.title,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: site.fullName,
      alternateName: [site.name, "Edgar O. Pech"],
      givenName: "Edgar",
      familyName: "Pech García",
      url: `${siteUrl}/`,
      image: `${siteUrl}${site.image}`,
      jobTitle: site.jobTitle,
      description: site.description,
      email: `mailto:${site.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Cancún", addressRegion: "Quintana Roo", addressCountry: "MX" },
      worksFor: { "@type": "Organization", name: "Eleva Capital Group", url: "https://elevacap.com" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Politécnica de Quintana Roo" },
      knowsLanguage: ["es", "en"],
      knowsAbout: [
        "Software Engineering",
        "Next.js",
        "React",
        "TypeScript",
        "React Native",
        "PostgreSQL",
        "Supabase",
        "AI agents",
        "Claude API",
        "LangChain",
        "Model Context Protocol",
        "Generative UI",
        "AWS",
        "Elixir",
      ],
      sameAs: site.sameAs,
    },
  ],
}

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  )
}
