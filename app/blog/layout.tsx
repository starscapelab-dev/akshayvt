import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Blog",
    template: "%s | Blog | Akshay V T",
  },
  description:
    "Web dev tips, SEO guides & freelancing insights. Practical advice from 6+ years building websites for businesses.",
  openGraph: {
    title: "Blog | Akshay V T | Web Development Insights",
    description:
      "Web dev tips, SEO guides & freelancing insights from 6+ years of experience.",
    url: "https://www.akshayvt.com/blog",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Blog - Akshay V T Web Development Insights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Akshay V T | Web Development Insights",
    description: "Web dev tips, SEO guides & freelancing insights from 6+ years of experience.",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
