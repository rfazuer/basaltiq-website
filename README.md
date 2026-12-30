# basaltiq.com

The Basaltiq website and blog, built with [Eleventy](https://www.11ty.dev/).

## Write a post

1. Add a file to `src/blog/`, for example `src/blog/my-new-post.md`. The file name becomes the address: `/blog/my-new-post/`.
2. Start it like this, then write the post in Markdown:

   ```
   ---
   title: "My new post"
   date: 2027-01-15T09:00:00-05:00
   description: "One or two sentences for the blog list and search results."
   image: /assets/img/my-new-post.webp
   imageAlt: "What the picture shows"
   ---
   ```

3. Put the picture in `src/assets/img/`, plus a JPEG copy named `my-new-post-share.jpg` for link previews.
4. Commit to `main`. The site publishes itself.

## Preview on your computer

`npm install`, then `npm start`, then open http://localhost:8080.

## Turn booking back on

Put your Acuity scheduling link in `bookingUrl` in `src/_data/site.js`. The consultation buttons then open it.
