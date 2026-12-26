import React from 'react'
import { Link, graphql } from 'gatsby'
import _ from "lodash";
import Layout from '../components/Layout'
import Seo from '../components/Seo'

type CategoryTemplateProps = {
  data: {
    allMarkdownRemark: {
      edges: [{
        node: {
          excerpt: string,
          fields: {
            slug: string
          },
          frontmatter: {
            date: string,
            title: string,
            category: string,
          },
        }
      }],
    },
  },
  pageContext: {
    category: string,
  },
}

class CategoryTemplate extends React.Component<CategoryTemplateProps> {
  render() {
    const { category } = this.props.pageContext
    const { data } = this.props
    const posts = data.allMarkdownRemark.edges

    return (
      <Layout>
        <h2>Category: {category}</h2>
        {posts.map(({ node }) => {
          const title = node.frontmatter.title || node.fields.slug
          return (
            <div key={node.fields.slug}>
              <h3 className="post-title">
                <Link style={{ boxShadow: `none` }} to={node.fields.slug}>
                  {title}
                </Link>
              </h3>
              <small>Date: {node.frontmatter.date} | Category: <Link
              style={{ textDecoration: "none" }}
              to={`/categories/${_.kebabCase(node.frontmatter.category)}`}
              >
              {node.frontmatter.category}
            </Link></small>
              <p dangerouslySetInnerHTML={{ __html: node.excerpt }} />
              <hr/>
            </div>
          )
        })}
      </Layout>
    )
  }
}

export default CategoryTemplate

export const Head = ({ pageContext }: Pick<CategoryTemplateProps, 'pageContext'>) => (
  <Seo title={`Posts in category "${pageContext.category}"`} />
)

export const pageQuery = graphql`
  query CategoryPage($category: String) {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(
        sort: { frontmatter: { date: DESC } }
        filter: { fields: { draft: { eq: false } }, frontmatter: { category: { eq: $category } } }
        ) {
      edges {
        node {
          excerpt
          fields {
            slug
          }
          frontmatter {
            date(formatString: "YYYY-MM-DD")
            title
            category
          }
        }
      }
    }
  }
`
