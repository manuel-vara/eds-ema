/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: almacgroup sections.
 * Splits the page into EDS sections based on template section selectors.
 * Inserts <hr> section breaks and Section Metadata blocks for styled sections.
 * All selectors validated against captured DOM (migration-work/cleaned.html).
 *
 * Section selectors from page-templates.json:
 *   1. .c-banner.js-banner (Hero Carousel) - style: null
 *   2. .c-home__intro (Company Introduction) - style: null
 *   3. .c-stats.js-stats (Key Metrics) - style: light-grey
 *   4. article.o-grid.o-grid--full (Latest News) - style: null
 *   5. .c-map-parallax (Locations Map) - style: grey
 *   6. .c-box-link-title-image (Business Unit Cards) - style: null
 *   7. .c-event-panels__background (Upcoming Events) - style: dark
 *   8. .c-page-footer__updates (Newsletter Signup) - style: null
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const { template } = payload;
    if (!template || !template.sections || template.sections.length < 2) {
      return;
    }

    const { document } = element.ownerDocument ? { document: element.ownerDocument } : { document };
    const sections = template.sections;

    // Process sections in reverse order to avoid offset issues when inserting elements
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const sectionEl = element.querySelector(section.selector);

      if (!sectionEl) {
        continue;
      }

      // Add Section Metadata block if the section has a style
      if (section.style) {
        const sectionMetadata = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(sectionMetadata);
      }

      // Insert <hr> before each section except the first
      if (i > 0) {
        const hr = document.createElement('hr');
        sectionEl.before(hr);
      }
    }
  }
}
