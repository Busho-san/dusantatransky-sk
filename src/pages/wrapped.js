import React from "react"
import Helmet from "react-helmet"

import Wrapped from "../components/wrapped/Wrapped"
import content from "../data/wrapped.content.json"
import { SITE_URL } from "../data/links"

import "../styles/global.css"

// /wrapped: samostatná stránka mimo menu a sitemapy, neindexuje sa.
const WrappedPage = () => {
  const { meta } = content
  const image = SITE_URL + meta.ogImage
  return (
    <>
      <Helmet
        htmlAttributes={{ lang: "sk" }}
        title={meta.title}
        meta={[
          { name: "description", content: meta.description },
          { name: "robots", content: "noindex, nofollow" },
          { name: "theme-color", content: "#030303" },
          { property: "og:title", content: meta.title },
          { property: "og:description", content: meta.description },
          { property: "og:type", content: "website" },
          { property: "og:url", content: meta.shareUrl },
          { property: "og:image", content: image },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
          { property: "og:locale", content: "sk_SK" },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:title", content: meta.title },
          { name: "twitter:description", content: meta.description },
          { name: "twitter:image", content: image },
        ]}
        link={[
          { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16.png" },
          { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
        ]}
      />
      <Wrapped />
    </>
  )
}

export default WrappedPage
