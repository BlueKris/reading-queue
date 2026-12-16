# Reading Queue

A dynamic WordPress block for the question “What should I read next?” Pick a category once and the list follows the publishing schedule. Editors control the heading, number of links, publication dates and color scheme from the Gutenberg sidebar.

![Reading Queue in the WordPress editor with Design selected and the Ink color scheme](editor.png)

[Read the one-minute client walkthrough](WALKTHROUGH.md) for a sample scenario, demo steps and implementation notes.

## Try it

1. Download the repository as a ZIP. In a test site, open **Plugins → Add Plugin → Upload Plugin**, install the ZIP and activate **Reading Queue**. The plugin targets WordPress 6.5+ and PHP 7.4+. No build step is required.
2. Publish three sample posts in the same category, then open a page and insert **Reading Queue**.
3. Choose that category under **Block → Queue settings**. Try changing the count, switching between Paper and Ink, and hiding dates.
4. Save the page. Publish another post in the same category and refresh the page. The new post should lead the list without another page edit. Clear any full-page cache before comparing.

![Reading Queue on the front end](queue.png)

## Design decisions

- **Native editor controls.** [editor.js](editor.js) uses WordPress components and the core data store to fetch categories. [editor.asset.php](editor.asset.php) declares script dependencies. WordPress supplies React and the editor packages.
- **One rendering path.** [block.json](block.json) declares the attributes, scripts and render file. Gutenberg stores block settings in the post. The editor requests a server preview and [render.php](render.php) builds the list on each uncached page render.
- **Bounded queries.** The query requests 1–6 published, non-password-protected posts and skips pagination counts. A category filter matches direct assignments. The block does not change the global post.
- **Readable at narrow widths.** [style.css](style.css) uses a container query to move dates under titles. An ordered list, real links, time elements and keyboard focus outlines work without front-end JavaScript.

## Manual checks

| Test | Expected result |
| --- | --- |
| Save and reopen a page | The category, count, heading, dates and scheme persist. |
| Select an empty category | The editor gives guidance. Visitors see no empty panel. |
| Use a blank heading | The list remains visible without a heading. |
| Toggle dates off | No time elements appear in the rendered list. |
| Test a narrow column | Dates move below titles and text wraps. |
| Tab through the page | Focus remains visible on each link. |

## Scope

This sample lists recent posts. It does not track reading history or compute personalized recommendations. An individual post can appear in its own queue. On a site with many categories, a searchable selector would be a useful next step.

An independent, AI-assisted demonstration using fictional content. No client or employer code is included.

Licensed under [GPL-2.0-or-later](https://www.gnu.org/licenses/old-licenses/gpl-2.0.html).
