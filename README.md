This is Jong-Hoon Kim's Quarto research homepage and modeling notebook, served at https://www.jonghoonk.com from `docs/`.

Run `quarto preview` to explore the site locally. The original Cosmo/steelblue theme, light/dark toggle, Jolla profile layout, and native blog listing are retained. Shared utilities improve navigation and accessibility without replacing the site's visual design.

Build with `quarto render`. The explicit render list in `_quarto.yml` covers the homepage, blog, posts, publications, and profile; the separate surveillance toolkit project keeps its own build. Existing research computations remain frozen unless a post explicitly overrides that setting. An individual post render may execute its code; use `--use-freezer` when checking presentation against existing cached results. Do not combine that flag with `--no-execute` when you need cached figures: Quarto skips thawing when execution is disabled.

Post defaults live in `blog/posts/_metadata.yml`. New and older posts inherit right-margin contents, section anchors, code copy and show/hide tools, author/date formatting, and a conversation footer. On smaller screens, shared JavaScript adds expandable contents. Existing article-specific computation, comments, numbering, and folding settings retain their intended overrides. Quarto documents [shared blog metadata](https://quarto.org/docs/websites/website-blog.html) and [native listings](https://quarto.org/docs/websites/website-listings.html).

For a new post, create `blog/posts/<short-slug>/index.qmd`:

```yaml
---
title: "A specific question, clearly stated"
description: "One sentence explaining what the reader will learn."
date: "YYYY-MM-DD"
categories: [epidemic modeling, R]
---
```

Use meaningful section headings (usually `##` with `###` subsections). Where appropriate, lead with the question and takeaway, explain the model and assumptions, show the worked example, discuss limitations, and end with references. Keep tutorials distinct from published findings and deployed software. Add citations only when they support the article; preserve the post's own bibliography.

The homepage separates published research from worked examples. Update its selected-work links when stronger evidence becomes available; recent writing updates automatically. The blog's reading paths are curated links, while its archive, categories, filtering, pagination, RSS, and site search remain native Quarto features. The email footer automatically includes the article title and URL. The profile is a research overview, not a verified chronological CV.

Recommended editorial follow-up:

- Write two or three concise research case studies: question, your contribution, evidence, limitations, and the next question. Link both the paper and code, and state your individual role in collaborative work.
- Add one-sentence `description` fields to the remaining archive posts. The featured reading-path posts now have them; most of the archive still uses automatic excerpts.
- Review `infectious_disease_names` (unfinished introduction and unrelated climate-book material) and `pubmed-chatgpt-summary-python` (its entire example is hidden). Complete them or explicitly mark them as drafts.
- Verify employment, education, and dates before adding a formal downloadable CV. The former CV template has been replaced with a factual research profile.
- Keep category names to a small, reusable vocabulary going forward. The current archive has 225 distinct labels, so the question-led paths and search provide useful alternatives to browsing the category sidebar.
