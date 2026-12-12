import type { NextConfig } from "next";

import { UNITS } from "./src/content/work";

const nextConfig: NextConfig = {
  // No `basePath` or `assetPrefix`. Either would pin assets and client
  // navigations to a single origin. This site is served from preview URLs,
  // `*.vercel.app`, and a custom production domain; `/story` must resolve
  // against whichever host the visitor is already on.
  headers() {
    /* Files Google fetches while it renders a page, and then lists in Search
       Console as "Crawled - currently not indexed": the 3D splats, fonts,
       icons and the manifest. They are not results. Saying so moves them out
       of the coverage report without blocking the fetch, which a robots.txt
       disallow would do and so break the render. */
    const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];

    return [
      {
        source: "/:file(.*\\.(?:spz|woff2?|ico|webmanifest))",
        headers: noindex,
      },
      /* The figures are whole pages framed inside a work page. Alone they have
         no title, nav or text worth landing on, so they stay out of results,
         but `indexifembedded` keeps them part of the page that frames them. */
      {
        source: "/figures/:file(.*\\.html)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, indexifembedded" }],
      },
    ];
  },
  redirects() {
    /* Old addresses with no page of their own. Each one lands on the
       indexable page that actually holds that thing, in one hop. */
    return [
      { source: "/nav-lab", destination: "/", permanent: true },
      { source: "/coming-soon", destination: "/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/cv", destination: "/resume", permanent: true },
      { source: "/cv.pdf", destination: "/meet-bhatt-resume.pdf", permanent: true },
      { source: "/resume.pdf", destination: "/meet-bhatt-resume.pdf", permanent: true },
      ...UNITS.map((unit) => ({
        source: `/${unit.id}`,
        destination: `/work/${unit.id}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
