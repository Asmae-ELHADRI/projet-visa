// sanity/schemas/post.ts
import { defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [
        { type: "block" },                      // paragraphs, headings, lists
        { type: "image", options: { hotspot: true } }, // allow full/image blocks
        // optional: an inline image object type (for inline placement)
        {
          type: "object",
          name: "inlineImage",
          title: "Inline image",
          fields: [
            { name: "image", type: "image", options: { hotspot: true } },
            { name: "alt", type: "string" },
            { name: "caption", type: "string" }
          ]
        }
      ]
    }),
  ],
});
