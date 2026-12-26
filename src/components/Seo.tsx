import React from 'react'
import { useStaticQuery, graphql } from 'gatsby'

type StaticQueryData = {
  site: {
    siteMetadata: {
      description: string,
      image: string,
      title: string,
      author: string,
    },
  },
}

type SeoProps = {
  description?: string,
  lang?: string,
  title: string,
  image?: string | null,
}

// Render this from a page's `Head` export, not inside the page body.
export default function Seo ({ description, lang = 'en', title, image } : SeoProps) {
  const { site }: StaticQueryData = useStaticQuery(graphql`
    query DefaultSeoQuery {
      site {
        siteMetadata {
          title
          description
          author
          image
        }
      }
    }
  `)
  const metaDescription = description || site.siteMetadata.description
  const metaImage = image || site.siteMetadata.image

  return (
    <>
      <html lang={lang} />
      <title>{`${title} | ${site.siteMetadata.title}`}</title>
      <meta name="description" content={metaDescription} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={metaImage} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:creator" content={site.siteMetadata.author} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="google-site-verification" content="OXO63UNlYgp3J5znjIDm1AWeHj7MCcoSLxJV3ucTSUo" />
    </>
  )
}
