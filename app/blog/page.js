import { FullPage } from "@/components/FullPage";
import { posts } from "@/lib/posts";

export const metadata = {
  title: "Blog | Access Solar Energy",
  description: "Practical guides on solar, inverter and battery systems for Nigerian homes and businesses, from the Access Solar Energy engineering desk.",
  robots: "index, follow, max-image-preview:large",
  openGraph: {
    type: "article",
    siteName: "Access Solar Energy",
    locale: "en_NG",
    title: "Blog | Access Solar Energy",
    description: "Practical guides on solar, inverter and battery systems for Nigerian homes and businesses, from the Access Solar Energy engineering desk.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Access Solar Energy",
    description: "Practical guides on solar, inverter and battery systems for Nigerian homes and businesses, from the Access Solar Energy engineering desk.",
  },
};

export default function BlogPage() {
  return (
    <FullPage grid={false}>
      <main>
        <section className="page-hero">
          <span className="crumb">( HOME <i>/</i> BLOG )</span>
          <h1>Blog<span className="dot">.</span></h1>
          <p className="intro">Practical guides on solar, inverter and battery systems — written by the Access Solar Energy engineering desk for Nigerian homes and businesses.</p>
          <div className="ph-row">
            <span>WRITTEN BY THE <b>ENGINEERING DESK</b></span>
            <span>UPDATED <b>MONTHLY</b></span>
          </div>
        </section>

        <div className="blog-grid">
          {posts.map((post) => (
            <a className="blog-card" href={`/${post.slug}`} key={post.slug}>
              <div className="bc-img">
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>
              <div className="bc-body">
                <span className="bc-tag">{post.tag}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="bc-meta">
                  <span>{post.date}</span>
                  <span>{post.read}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </main>
    </FullPage>
  );
}