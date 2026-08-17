import type { Metadata } from "next";
import "./globals.css";
import "./brand-v2.css";
import "./brand-v3.css";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://sfengenharia.netlify.app").replace(/\/$/, "");
const title = "SF Engenharia em Salgueiro | Construção, Crédito e Locações";
const description = "Construa sua casa com a SF Engenharia em Salgueiro, Serrita e Cedro. Conheça modelos residenciais, plantas baixas, crédito habitacional e equipamentos para locação.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title, description, applicationName: "SF Engenharia",
  authors: [{ name: "SF Engenharia", url: siteUrl }], creator: "SF Engenharia", publisher: "SF Engenharia",
  category: "Engenharia e construção civil",
  keywords: ["SF Engenharia", "engenharia em Salgueiro", "construção de casas em Salgueiro", "crédito habitacional", "plantas de casas", "locação de equipamentos", "construção civil em Serrita", "construção civil em Cedro"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", locale: "pt_BR", url: "/", siteName: "SF Engenharia", title, description, images: [{ url: "/assets/casa3.png", alt: "Projeto residencial da SF Engenharia" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/casa3.png"] },
  icons: { icon: "/assets/logo.png", shortcut: "/assets/logo.png", apple: "/assets/logo.png" },
  manifest: "/manifest.webmanifest",
};

const businessSchema = {
  "@context": "https://schema.org", "@type": "LocalBusiness", "@id": `${siteUrl}/#empresa`,
  name: "SF Engenharia", url: siteUrl, logo: `${siteUrl}/assets/logo.png`, image: `${siteUrl}/assets/casa3.png`, description,
  telephone: "+55 87 99164-7346",
  address: { "@type": "PostalAddress", streetAddress: "Rua Carlos Soares de Brito, 226, Sala 07, Centro", addressLocality: "Salgueiro", addressRegion: "PE", postalCode: "56000-000", addressCountry: "BR" },
  areaServed: ["Salgueiro", "Serrita", "Cedro"].map((name) => ({ "@type": "City", name })),
  sameAs: ["https://instagram.com/sfengenharia12"],
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+55 87 99164-7346", contactType: "atendimento comercial", availableLanguage: "Portuguese" },
    { "@type": "ContactPoint", telephone: "+55 87 99102-5221", contactType: "locação de equipamentos", availableLanguage: "Portuguese" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body className="antialiased">{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c") }} /></body></html>;
}
