/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns variant.
 * Base block: columns
 * Source: https://www.almacgroup.com/
 * Selector: .c-stats.js-stats
 * Generated: 2026-05-06
 *
 * Extracts stat items from the Almac stats strip (.c-stats.js-stats).
 * Each stat has a number (.c-stats__number with span + optional suffix)
 * and a description (.c-stats__text). Produces a single row with one cell
 * per stat, each cell containing the number as a heading and description as paragraph.
 */
export default function parse(element, { document }) {
  // Find all stat items within the grid
  const statItems = element.querySelectorAll('.c-stats__stat, .o-grid__item');

  const cells = [];

  statItems.forEach((stat) => {
    const numberEl = stat.querySelector('.c-stats__number');
    const textEl = stat.querySelector('.c-stats__text');

    if (!numberEl && !textEl) return;

    const cellContent = [];

    // Extract the full number string (span value + suffix text)
    if (numberEl) {
      const spanEl = numberEl.querySelector('span');
      const spanValue = spanEl ? spanEl.textContent.trim() : '';
      // Get suffix from text nodes after the span (e.g., +, %)
      let suffix = '';
      if (spanEl && spanEl.nextSibling) {
        suffix = spanEl.nextSibling.textContent.trim();
      } else {
        // Fallback: get full text and remove span content
        const fullText = numberEl.textContent.trim();
        suffix = fullText.replace(spanValue, '').trim();
      }
      const numberText = spanValue + suffix;
      const heading = document.createElement('h3');
      heading.textContent = numberText;
      cellContent.push(heading);
    }

    // Extract the description text
    if (textEl) {
      const paragraph = document.createElement('p');
      paragraph.textContent = textEl.textContent.trim();
      cellContent.push(paragraph);
    }

    if (cellContent.length > 0) {
      cells.push(cellContent);
    }
  });

  // Create the columns block with a single row containing all stat cells
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns', cells: [cells] });
  element.replaceWith(block);
}
