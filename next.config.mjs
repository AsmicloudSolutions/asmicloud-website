/** Static export for GitHub Pages. Custom domain serves from root, so no basePath. */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
