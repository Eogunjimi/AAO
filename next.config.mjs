/** @type {import('next').NextConfig} */
const nextConfig = {
  // The previous static site exposed every page at /<name>.html.
  // Keep those URLs working (and indexed) while the app uses clean routes.
  async rewrites() {
    return [
      { source: "/index.html", destination: "/" },
      { source: "/:slug.html", destination: "/:slug" },
    ];
  },
};

export default nextConfig;