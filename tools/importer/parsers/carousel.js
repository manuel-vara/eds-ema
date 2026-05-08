/* eslint-disable */
/* global WebImporter */

/**
 * Parser for carousel variant.
 * Base block: carousel
 * Source: https://www.almacgroup.com/
 * Selector: .c-banner.js-banner
 * Generated: 2026-05-06
 *
 * Source structure: Slick slider with 7 slides (article.slick-slide).
 * Two slide types:
 *   1. "Blank" slides (a.c-banner__blank) - background image via CSS, h1 heading, CTA
 *   2. "Wrap" slides (a.c-banner__wrap) - img in .c-banner__gradient, h1, optional h2, CTA
 *
 * Target: Carousel block table where each row = one slide with image + text/link content.
 */
export default function parse(element, { document }) {
  const slides = element.querySelectorAll('article.slick-slide');
  const cells = [];

  slides.forEach((slide) => {
    // Find the primary link anchor (desktop version for blank, or wrap version)
    // For blank slides: use the desktop version (u-hidden@s means hidden on small = shown on desktop)
    const link = slide.querySelector('a.c-banner__wrap, a.c-banner__blank:not(.u-hidden)');
    // Fallback: get any anchor if the above doesn't match
    const slideLink = link || slide.querySelector('a[href]');

    if (!slideLink) return;

    const href = slideLink.getAttribute('href') || '';
    const slideContent = [];

    // Extract image: from .c-banner__gradient img (wrap slides) or background (blank slides)
    const gradientImg = slideLink.querySelector('.c-banner__gradient img, .c-banner__gradient__wrapper img');
    if (gradientImg) {
      // Clone the image to use in the cell
      const img = document.createElement('img');
      img.src = gradientImg.src || gradientImg.getAttribute('data-src') || '';
      img.alt = gradientImg.alt || '';
      if (img.src) {
        slideContent.push(img);
      }
    } else {
      // For blank slides without a gradient image, try to get background image from data attributes
      const bgUrl = slideLink.getAttribute('data-bg-image')
        || slideLink.getAttribute('data-bg')
        || slideLink.style.backgroundImage?.replace(/url\(['"]?([^'"]+)['"]?\)/, '$1');
      if (bgUrl) {
        const img = document.createElement('img');
        img.src = bgUrl;
        img.alt = '';
        slideContent.push(img);
      }
    }

    // Extract heading (h1)
    const heading = slideLink.querySelector('h1');
    if (heading) {
      const h = document.createElement('h2');
      h.textContent = heading.textContent.trim();
      slideContent.push(h);
    }

    // Extract subheading (h2) if present
    const subheading = slideLink.querySelector('h2');
    if (subheading) {
      const p = document.createElement('p');
      p.textContent = subheading.textContent.trim();
      slideContent.push(p);
    }

    // Create a link element for the CTA
    const ctaBtn = slideLink.querySelector('.c-btn');
    if (href) {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = ctaBtn ? ctaBtn.textContent.trim() : 'Learn more';
      slideContent.push(a);
    }

    if (slideContent.length > 0) {
      cells.push(slideContent);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel', cells });
  element.replaceWith(block);
}
