import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function manifest(): MetadataRoute.Manifest { return { name: "SF Engenharia", short_name: "SF Engenharia", description: "Construção, crédito habitacional e locação de equipamentos em Salgueiro e região.", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#2D4683", lang: "pt-BR", icons: [{ src: "/assets/logo.png", sizes: "any", type: "image/png", purpose: "any" }] }; }
