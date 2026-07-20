---
draft: false
title: Gatsby + GitHub Pages = Blog miễn phí trọn đời, nghe như lừa đảo nhưng thật 100%
date: 2026-07-20
category: Frontend
tags:
- gatsby
- react
- github
- blog
---
Hồi mới code, mình cũng từng xài WordPress. Mất 2 tiếng cài đặt, 1 tiếng chọn theme, 3 tiếng custom CSS cho cái theme nó vừa ý, và cuối cùng nhận ra: "ủa, mình muốn viết blog chứ có muốn làm web designer đéo đâu?".

Rồi mình chuyển qua Medium. Xài được 1 thời gian cũng ổn, cho đến khi thấy bài viết của mình bị chèn quảng cáo của Medium và khách vào đọc bị đòi đăng ký tài khoản. Cảm giác như dẫn bạn về nhà chơi mà bạn bị bảo vệ chung cư chặn lại đòi xem CCCD vậy. Đéo ổn.

Thế là mình quyết định tự build blog. Tiêu chí đặt ra:
- **Nhanh** (cả cho người viết lẫn người đọc)
- **Rẻ** (càng rẻ càng tốt, free thì càng tốt)
- **Không phải maintain server** (ai rảnh đâu mà suốt ngày SSH với update bảo mật)
- **Code được** (vì dân IT mà, không code tay ngứa)

Sau 1 hồi research, combo **Gatsby + GitHub Pages** sáng lên như vầng thái dương giữa đêm tối.

## Tại sao lại là Gatsby mà không phải thứ khác?

Thị trường static site generator giờ nhiều như quân Nguyên: Jekyll (Ruby), Hugo (Go), Next.js (React), 11ty (JS), Hexo (JS), Docusaurus (React)... Tại sao mình chọn Gatsby?

| Tiêu chí | Jekyll | Hugo | Next.js | Gatsby |
|---|---|---|---|---|
| Ngôn ngữ | Ruby | Go | React | React |
| Hot reload | Chậm | Nhanh | Nhanh | Hơi chậm |
| Plugin ecosystem | Tạm | Ít | Nhiều | Rất nhiều |
| Data layer | File-based | File-based | Tự bơi | GraphQL |
| Học curve | Dễ | Dễ | Trung bình | Trung bình |

Lý do chính: **mình là dân React**. Viết blog bằng React component — có gì mà không thích? Thay vì ngồi học syntax template của Hugo hay Liquid của Jekyll, mình cứ JSX + TypeScript mà quất. Cái gì quen tay thì làm nhanh hơn, đúng không?

Thêm nữa, Gatsby có **GraphQL data layer** rất hay. Bạn có thể lấy data từ markdown, CMS, API, file system... tất cả thông qua GraphQL, và Gatsby tự động tạo ra static HTML từ những data đó. Hiểu nôm na: bạn viết GraphQL query, Gatsby lo phần còn lại.

Cuối cùng là **plugin ecosystem**. Cần SEO? `gatsby-plugin-react-helmet`. Cần syntax highlighting? `gatsby-remark-prismjs`. Cần sitemap? `gatsby-plugin-sitemap`. Cần responsive image? Cả tá plugin liên quan tới sharp. Gần như mọi thứ bạn cần cho 1 cái blog đều đã có người viết plugin, bạn chỉ việc `npm install` và thêm vào config là xong.

## Kiến trúc Gatsby — hiểu trong 1 phút

Gatsby hoạt động theo flow thế này:

```
Markdown files → Source plugin → GraphQL Data Layer → Templates → Static HTML
```

1. **Source plugins** kéo data từ đâu đó vào (filesystem, CMS, API...)
2. Data được chuẩn hóa thành **GraphQL nodes**
3. **Transformer plugins** xử lý data (markdown → HTML, ảnh → responsive variants)
4. Ở build time, Gatsby query GraphQL để lấy data và render thành **trang HTML tĩnh**
5. Sau build, bạn có 1 folder `public/` chứa toàn bộ website — chỉ cần upload lên bất kỳ static host nào

Điểm mấu chốt: **không có server, không có database, không có backend**. Mỗi lần bạn viết bài mới, build lại là có ngay.

## Setup cơ bản — bắt đầu từ đâu?

### 1. Tạo project

```bash
npm install -g gatsby-cli
gatsby new my-blog
cd my-blog
```

Gatsby CLI sẽ tạo ra cấu trúc thư mục như sau:

```
my-blog/
├── src/
│   ├── pages/          # Các trang tĩnh (index, 404)
│   ├── templates/      # Template cho dynamic pages (blog post, category)
│   ├── components/     # React components dùng chung
│   └── blog/           # Chỗ để file markdown bài viết
├── gatsby-config.js    # Config chính của site
├── gatsby-node.js      # Logic tạo page động
└── package.json
```

### 2. Cấu hình path prefix

Vì blog mình deploy lên GitHub Pages dạng `username.github.io/blog/` nên cần path prefix:

```js
// gatsby-config.js
module.exports = {
  pathPrefix: '/blog',
  siteMetadata: {
    title: 'Blog của tao',
    description: 'Lôm côm, ba lăng nhăng',
    author: '@taolaai',
  },
  // ...
}
```

Khi build: `gatsby build --prefix-paths` — tất cả link sẽ tự động thêm `/blog` vào trước.

### 3. Source data từ Markdown

Đây là phần quan trọng nhất — làm sao để Gatsby biết bài viết của bạn ở đâu?

```js
// gatsby-config.js
plugins: [
  {
    resolve: 'gatsby-source-filesystem',
    options: {
      path: `${__dirname}/src/blog`,
      name: 'blog',
    },
  },
  {
    resolve: 'gatsby-transformer-remark',
    options: {
      plugins: [
        'gatsby-remark-prismjs',          // syntax highlight code
        'gatsby-remark-images',           // responsive ảnh trong bài
        'gatsby-remark-external-links',   // target="_blank" cho link ngoài
        'gatsby-remark-emojis',           // :smile: → emoji
        'gatsby-remark-copy-linked-files', // copy file đính kèm qua public/
      ],
    },
  },
]
```

`gatsby-source-filesystem` quét folder `src/blog/` và tạo ra các node cho mỗi file. Sau đó `gatsby-transformer-remark` parse markdown thành HTML, xử lý frontmatter, và các remark plugin con xử lý tiếp (highlight code, tối ưu ảnh, v.v.).

Kết quả: mỗi file `src/blog/ten-bai/index.md` trở thành 1 GraphQL node kiểu `markdownRemark` với đầy đủ `html`, `excerpt`, `frontmatter` (title, date, category, tags...).

## GraphQL Data Layer — trái tim của Gatsby

Một khi data đã vào GraphQL layer, bạn có thể query nó ở bất kỳ đâu. Ví dụ, query tất cả bài viết để hiển thị trên homepage:

```graphql
query {
  allMarkdownRemark(
    filter: { fields: { draft: { eq: false } } }
    sort: { fields: [frontmatter___date], order: DESC }
  ) {
    edges {
      node {
        fields { slug }
        frontmatter {
          title
          date
          category
          tags
        }
        excerpt
      }
    }
  }
}
```

Để ý: `filter: { fields: { draft: { eq: false } } }` — đây là cách mình lọc bài nháp. `gatsby-plugin-draft` tự động thêm field `draft` dựa trên frontmatter, và mình chỉ việc filter nó trong GraphQL query.

**Tại sao GraphQL mà không phải gì khác?** Vì với GraphQL bạn chỉ query đúng data mình cần, không thừa không thiếu. Và Gatsby tối ưu hóa việc này ở build time — nó chạy tất cả GraphQL query, lấy data, và nhồi vào static HTML. Đến runtime thì không còn GraphQL nữa, chỉ có HTML + CSS + JS, load nhanh như chớp.

## Tạo dynamic pages với gatsby-node.js

Có data rồi, giờ làm sao tạo ra từng trang riêng cho mỗi bài viết? Đây là việc của `gatsby-node.js`:

```js
exports.createPages = ({ graphql, actions }) => {
  const { createPage } = actions
  const blogPostTemplate = require.resolve('./src/templates/blog-post.tsx')

  return graphql(`
    {
      allMarkdownRemark(
        filter: { fields: { draft: { eq: false } } }
        limit: 1000
      ) {
        edges {
          node {
            fields { slug }
            frontmatter { title, category, tags }
          }
        }
      }
    }
  `).then(result => {
    const posts = result.data.allMarkdownRemark.edges

    posts.forEach((post, index) => {
      createPage({
        path: post.node.fields.slug,
        component: blogPostTemplate,
        context: {
          slug: post.node.fields.slug,
          previous: index === posts.length - 1 ? null : posts[index + 1].node,
          next: index === 0 ? null : posts[index - 1].node,
        },
      })
    })
  })
}
```

Flow hoạt động:
1. Query tất cả markdown đã publish
2. Với mỗi bài, gọi `createPage()` — truyền slug làm path, và truyền `previous`/`next` để tạo nút điều hướng bài trước/sau
3. Gatsby sẽ render template `blog-post.tsx` với data từ `context` cho mỗi page

Template blog-post nhận `pageContext.slug` rồi tự query data của bài đó:

```js
export const pageQuery = graphql`
  query BlogPostBySlug($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      html
      excerpt
      frontmatter { title, date, category, tags }
    }
  }
`
```

Và phần render thì đơn giản:

```jsx
<div dangerouslySetInnerHTML={{ __html: post.html }} />
```

Nghe "dangerously" nhưng thực ra an toàn vì HTML này được generate từ markdown của chính bạn, không phải từ user input.

Tương tự cho category và tag pages — mình dùng `createPage()` để tạo `/categories/ten-category/` và `/tags/ten-tag/` từ danh sách unique category/tag lấy được từ frontmatter.

## Plugin ecosystem — những viên gạch làm nên blog

Đây là danh sách plugin mình đang dùng, kèm lý do tại sao nên hoặc không nên cài:

| Plugin | Mục đích | Nên dùng? |
|---|---|---|
| `gatsby-plugin-typescript` | Viết component bằng TypeScript | Nếu bạn xài TS |
| `gatsby-plugin-react-helmet` | Quản lý thẻ `<head>`, SEO, OG tags | Luôn luôn |
| `gatsby-plugin-image` + `sharp` | Ảnh responsive, lazy load, blur-up placeholder | Luôn luôn |
| `gatsby-plugin-manifest` | PWA manifest, icon cho mobile | Nên |
| `gatsby-plugin-sitemap` | Tự sinh sitemap.xml cho SEO | Nên |
| `gatsby-plugin-robots-txt` | Tự sinh robots.txt | Nên |
| `gatsby-plugin-draft` | Lọc bài nháp, không publish nhầm | Có viết draft thì nên |
| `gatsby-plugin-offline` | Service worker, offline mode | **Mình bỏ rồi** vì service worker cache quá aggressive, code cũ không tự update |
| `gatsby-remark-prismjs` | Highlight syntax code trong markdown | Có viết code thì phải có |
| `@weknow/gatsby-remark-twitter` | Nhúng tweet vào bài viết | Nếu hay dẫn tweet |

Tip: đừng cài plugin chỉ vì nó có vẻ ngầu. Mỗi plugin là 1 dependency, thêm vào là thêm maintenance burden. Mình từng cài `gatsby-plugin-offline` vì nghĩ "ồ offline mode, ngầu vãi" — xong rồi phải cài thêm `gatsby-plugin-remove-serviceworker` để gỡ nó ra vì nó cache lỗi và người đọc không thấy bài mới.

## Deploy lên GitHub Pages — đỉnh cao của sự lười biếng

Đây là phần khiến mình sướng nhất: **deploy hoàn toàn miễn phí, tự động 100%, không cần server**.

Ý tưởng:
1. Source code để ở branch `develop`
2. Mỗi lần push lên `develop`, CI tự chạy `gatsby build`
3. Output (thư mục `public/`) được deploy lên branch `master`
4. GitHub Pages phục vụ từ branch `master` với path prefix `/blog`

Trước đây mình xài Travis CI, nhưng giờ chuyển qua GitHub Actions cho gọn — đỡ phải maintain 2 nơi. Workflow đơn giản như sau:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [develop]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '16'
      - run: yarn install --frozen-lockfile
      - run: yarn build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./public
          publish_branch: master
```

Thế là xong. Mỗi lần viết bài mới, chỉ cần:

```bash
git add src/blog/bai-moi/index.md
git commit -m "new post: bài mới"
git push origin develop
```

Vài phút sau bài viết đã xuất hiện trên `chungtran4078.github.io/blog/`. Không cần SSH, không cần FTP, không cần mở mắt dậy sớm. Chỉ cần `git push` và cầu nguyện cho CI đừng fail.

Tổng chi phí vận hành blog: **0 đồng**. Không tiền server, không tiền domain (xài `username.github.io`), không tiền CDN (GitHub Pages chạy trên Fastly), không tiền CI (GitHub Actions free cho public repo). Giá mà mọi thứ trong đời đều free như này nhỉ.

## Vài thứ bạn nên biết trước khi lao vào

**1. Build time tăng dần theo số lượng bài viết.** Hiện tại blog mình 14 bài, build mất ~2 phút. Nếu bạn có 500 bài, có thể mất 10-15 phút. Gatsby có `gatsby develop` để dev cực nhanh (chỉ build page đang xem), nhưng production build thì phải chịu. Nên nếu blog nhiều bài, cân nhắc Hugo hoặc 11ty.

**2. Gatsby 3 → 4 → 5**, version nhảy như châu chấu. Blog này đang ở Gatsby 3, lên 4 hay 5 cũng được nhưng mà lười. Breaking changes giữa các major version là có thật, nên nếu đang chạy ổn thì đừng vội upgrade chỉ vì FOMO.

**3. Hosting trên `username.github.io` chỉ được 1 site.** Nếu muốn nhiều project site, bạn phải dùng custom domain hoặc repo riêng kiểu `username.github.io/project-name/`. Cái này GitHub Pages hỗ trợ tốt.

**4. Không có backend**, nghĩa là không có comment, không có form, không có search server-side. Muốn có comment thì nhúng Disqus hay Giscus. Muốn search thì dùng `gatsby-plugin-local-search` hoặc Algolia. Nhưng thú thật, mình thấy để blog không có comment cũng hay — đỡ phải trả lời mấy ông vào hỏi "sao code t copy từ bài của bạn không chạy?".

## Tổng kết

Gatsby + GitHub Pages là combo hoàn hảo cho dân IT xài React, muốn viết blog nhanh, đẹp, free, và quan trọng nhất: **toàn quyền kiểm soát**. Không ai chèn quảng cáo vào bài viết của bạn, không ai bắt khách đọc phải đăng ký tài khoản, không ai giới hạn bandwidth.

Nhược điểm thì cũng có: build hơi chậm, config hơi nhiều, version Gatsby update nhanh vl. Nhưng đổi lại, bạn có 1 cái blog mà bạn hiểu từng dòng code, toàn bộ source nằm trong tầm tay, và chi phí là 0 đồng trọn đời. Quá hời.

Nếu bạn đang đọc bài này và cũng đang chán Medium/WordPress, thì: `npm install -g gatsby-cli` và bắt đầu thôi. Nhớ quay lại đây khoe blog mới nhé, để mình còn vô comment dạo.
