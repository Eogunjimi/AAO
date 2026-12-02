import { notFound } from "next/navigation";
import { BlogPost } from "@/components/BlogPost";
import { LocationPage } from "@/components/LocationPage";
import { getLocation, locations } from "@/lib/locations";
import { getPost, posts } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...locations.map((location) => ({ slug: `${location.slug}-solar-installation` })),
    ...posts.map((post) => ({ slug: post.slug })),
  ];
}

function locationDescription(name) {
  return `Professional solar, inverter and battery installation in ${name}. Access Solar Energy designs and installs systems sized for your home or business, backed by local support and a 200+ installation track record.`;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const location = getLocation(slug.replace(/-solar-installation$/, ""));

  if (location) {
    const title = `${location.name} Solar Installation | Access Solar Energy`;
    const description = locationDescription(location.name);
    const area = location.name.toLowerCase();
    return {
      title,
      description,
      keywords: `${area} solar installation, solar panels ${area}, inverter installation ${area}, battery backup ${area}, Access Solar Energy`,
      robots: "index, follow, max-image-preview:large",
      openGraph: {
        type: "website",
        siteName: "Access Solar Energy",
        locale: "en_NG",
        title,
        description,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  const post = getPost(slug);
  if (post) {
    const title = `${post.title} | Access Solar Energy Blog`;
    return {
      title,
      description: post.excerpt,
      robots: "index, follow, max-image-preview:large",
      openGraph: {
        type: "article",
        siteName: "Access Solar Energy",
        locale: "en_NG",
        title,
        description: post.excerpt,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description: post.excerpt,
      },
    };
  }

  return {};
}

export default async function DynamicPage({ params }) {
  const { slug } = await params;
  const location = getLocation(slug.replace(/-solar-installation$/, ""));

  if (location) {
    const description = locationDescription(location.name);
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${location.name} Solar Installation`,
      description,
      serviceType: "Solar Installation",
      areaServed: [
        { "@type": "City", name: location.name },
        { "@type": "Country", name: "Nigeria" },
      ],
      provider: {
        "@type": "LocalBusiness",
        name: "Access Solar Energy",
        email: "accesssolarenergy@gmail.com",
        telephone: "+234 905 697 7454",
        address: {
          "@type": "PostalAddress",
          streetAddress: "56 Casco Street, Agboju, Amuwo",
          addressLocality: "Festac",
          addressRegion: "Lagos",
          postalCode: "102314",
          addressCountry: "NG",
        },
      },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        areaServed: `${location.name}, Nigeria`,
      },
    };

    return <LocationPage location={location} jsonLd={jsonLd} />;
  }

  const post = getPost(slug);
  if (post) return <BlogPost post={post} />;

  notFound();
}