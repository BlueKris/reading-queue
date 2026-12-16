# Reading Queue · Client walkthrough

## The problem

Imagine a design studio with a “Further reading” section on its homepage. Each time the team publishes an article, someone opens the homepage, adds a link, checks the date and removes an older item. If they skip that step, the list gets stale.

Reading Queue gives the editor a rule to set once. For example, show the three newest posts filed under Design. Publishing a new Design post updates the list the next time WordPress renders the page. A site with full-page caching may need a cache refresh.

![Three design posts in the Ink color scheme](queue.png)

## A one-minute demonstration

| Time | Show | Explain |
| --- | --- | --- |
| 0–10 seconds | Add Reading Queue to a test page. | “The team can insert this feature anywhere the block editor is available.” |
| 10–25 seconds | Set the heading to Further reading, select Design and choose three posts. | “The category sets the topic. The newest article comes first.” |
| 25–40 seconds | Hide the dates and switch from Ink to Paper. | “Editors can adjust the presentation without editing a template.” |
| 40–60 seconds | Save the page, publish a prepared Design draft in a second tab and refresh the page. | “The new story takes the first spot and the oldest one drops off the list. The older article is still on the site.” |

Prepare the demonstration on a test site with three published posts in one category and one draft ready to publish. The sample names in the screenshots are fictional.

## Questions clients ask

**Why use a custom block when WordPress has a Query Loop?**

The built-in Query Loop is a good choice when a team needs to design many different post layouts. This block is useful when a team wants one consistent reading list with five controls. It keeps the numbered layout, spacing and mobile behavior the same across pages. For a single standard list, the built-in blocks may already meet the need.

**What happens on a phone?**

Dates move below the title when the block has less space. Long titles can wrap, and the link remains usable in a narrow sidebar or on a phone.

![Front-end queue at a 360-pixel viewport width](mobile.png)

**Can it show private posts or drafts?**

The query requests published posts and excludes password-protected posts. When there are no matches, editors see a message and visitors see no empty panel.

**Can we choose three particular articles or personalize the list for each reader?**

This version uses publication date and an optional category. Hand-picked posts, exclusions and reader-specific recommendations would require separate features.

**What should we check before deploying it?**

Test with the actual theme, a keyboard, long titles, the site's cache and real category data. Confirm the heading level fits the page and decide whether to exclude the current article if the block appears on single posts.

## Technical explanation

1. **Registration.** The plugin registers the block on WordPress initialization. The metadata file defines its name, attributes, editor script, stylesheet and PHP render template.
2. **Editing.** The JavaScript component uses Gutenberg's sidebar controls. Category choices come from WordPress core data. Each control updates the block's attributes.
3. **Saving.** The JavaScript save function returns null. WordPress stores the settings in a block comment. For example, this instance uses a category ID local to the sample site.

   ```html
   <!-- wp:bluekris/reading-queue {"heading":"Further reading","categoryId":2,"count":3,"tone":"ink"} /-->
   ```

4. **Rendering.** Both the editor preview and the public page use the PHP template. It runs a limited query, escapes the output and creates an ordered list of links. The theme can still influence the final appearance.
5. **Maintenance.** A template change can affect existing instances without resaving their pages. The trade-off is a query per instance on an uncached render. The plugin needs to stay active for WordPress to generate the list.

This is an independent, AI-assisted demonstration. It uses no proprietary client code and makes no claims about production results.
