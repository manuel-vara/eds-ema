/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero variant.
 * Base block: hero
 * Source: https://www.almacgroup.com/
 * Selector: .c-map-parallax section
 * Generated: 2026-05-06
 *
 * Extracts a parallax background image and overlay content (heading + CTA)
 * from the Almac locations map section into a Hero block table.
 *
 * Target structure (from library example):
 *   Row 1: Background image
 *   Row 2: Heading + CTA link
 */
export default function parse(element, { document }) {
  // The element is the <section> inside .c-map-parallax
  // Navigate up to the parent .c-map-parallax to find the background image if needed
  const container = element.closest('.c-map-parallax') || element;

  // Extract background image - try multiple strategies:
  // On the live site, the image is NOT an <img> tag but a lazy-loaded CSS background
  // via data-bg-image attribute on .parallax-container div
  let bgImage = element.querySelector('.parallax-container img, .c-home__parallax-bg img, img');
  if (!bgImage) {
    bgImage = container.querySelector('img');
  }
  if (!bgImage) {
    // Check for data-bg-image attribute (Almac lazy-load pattern)
    const parallaxDiv = element.querySelector('.parallax-container, [class*="parallax"], [data-bg-image]')
      || container.querySelector('.parallax-container, [class*="parallax"], [data-bg-image]');
    if (parallaxDiv) {
      // Try data-bg-image attribute first (primary pattern on live site)
      const dataBgImage = parallaxDiv.getAttribute('data-bg-image');
      if (dataBgImage) {
        const urlMatch = dataBgImage.match(/url\(['"]?([^'")\s]+)['"]?\)/i);
        if (urlMatch) {
          bgImage = document.createElement('img');
          bgImage.src = urlMatch[1];
          bgImage.alt = 'Hero background';
        }
      }
      // Fallback: check inline style background-image
      if (!bgImage) {
        const style = parallaxDiv.getAttribute('style') || '';
        const bgMatch = style.match(/background-image:\s*url\(['"]?([^'")\s]+)['"]?\)/i);
        if (bgMatch && bgMatch[1] !== 'inherit') {
          bgImage = document.createElement('img');
          bgImage.src = bgMatch[1];
          bgImage.alt = 'Hero background';
        }
      }
    }
  }
  if (!bgImage) {
    // Final fallback: check data-src, data-bg, data-lazy on any element
    const lazyImg = element.querySelector('[data-src], [data-bg], [data-lazy]')
      || container.querySelector('[data-src], [data-bg], [data-lazy]');
    if (lazyImg) {
      const src = lazyImg.getAttribute('data-src') || lazyImg.getAttribute('data-bg') || lazyImg.getAttribute('data-lazy');
      if (src) {
        bgImage = document.createElement('img');
        bgImage.src = src;
        bgImage.alt = 'Hero background';
      }
    }
  }

  // Extract heading from the inner overlay panel
  const heading = element.querySelector('.inner h2, .inner h1, .inner h3, h2, h1');

  // Extract CTA link
  const ctaLink = element.querySelector('.inner a.c-btn, .inner a.button, .inner a[href], a.c-btn, a.button');

  // Build cells array matching library example structure
  // Each entry in cells is a row; each row is an array of cell contents
  const cells = [];

  // Row 1: Background image (single cell)
  if (bgImage) {
    cells.push([[bgImage]]);
  }

  // Row 2: Heading + CTA combined in a single cell
  const contentCell = [];
  if (heading) {
    contentCell.push(heading);
  }
  if (ctaLink) {
    contentCell.push(ctaLink);
  }
  if (contentCell.length > 0) {
    cells.push([contentCell]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero', cells });
  element.replaceWith(block);
}
