import { FullPage } from "@/components/FullPage";
import { postBodies } from "@/lib/postBodies";
import { posts } from "@/lib/posts";

export function BlogPost({ post }) {
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <FullPage grid={false}>
      <main>
        <section className="post-hero">
          <span className="crumb">( HOME <i>/</i> <a href="/blog">BLOG</a> <i>/</i> {post.tag} )</span>
          <span className="eyebrow">{post.tag}</span>
          <h1>{post.title}</h1>
          <div className="post-meta">
            <span>{post.date}</span>
            <span>{post.read}</span>
            <span>ACCESS SOLAR ENERGY TEAM</span>
          </div>
          <img className="post-cover" src={post.image} alt={post.title} />
        </section>

        <article className="post-body">
          {postBodies[post.slug]}
          <div className="post-cta">
            <div>
              <h4>Ready to talk about your project?</h4>
              <p>Get a free assessment and a clear recommendation — no pressure, no jargon.</p>
            </div>
            <a className="pill" href="/contact#quote">Get A Free Quote</a>
          </div>
        </article>

        <section className="related-posts">
          <h5>More from the blog</h5>
          <div className="blog-grid" style={{ padding: "0" }}>
            {related.map((p) => (
              <a className="blog-card" href={`/${p.slug}`} key={p.slug}>
                <div className="bc-img">
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <div className="bc-body">
                  <span className="bc-tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <div className="bc-meta">
                    <span>{p.date}</span>
                    <span>{p.read}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
    </FullPage>
  );
}