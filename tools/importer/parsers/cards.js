/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards variant.
 * Base block: cards
 * Source: https://www.almacgroup.com/
 * Generated: 2026-05-06
 *
 * Handles three card instance patterns:
 * 1. News cards (.c-news-panels__slider.js-news-panels) - image, date, title, link
 * 2. Business unit cards (.o-grid.u-flex-align-stretch) - image, title, description, CTA
 * 3. Event cards (.c-event-panels__background) - title, date/location, CTA link (no image)
 */
export default function parse(element, { document }) {
  const cells = [];

  // Determine which card pattern we're dealing with
  const isNewsPanel = element.classList.contains('js-news-panels') || element.querySelector('.c-news-panels__img');
  const isEventPanel = element.classList.contains('c-event-panels__background') || element.querySelector('.c-event-panels');
  const isBusinessUnit = element.querySelector('.c-link-box__content') || element.querySelector('.c-link-box__image');

  if (isNewsPanel) {
    // Pattern 1: News cards - articles inside slick slider
    const articles = element.querySelectorAll('article');
    articles.forEach((article) => {
      const link = article.querySelector('a');
      const img = article.querySelector('.c-news-panels__img img, img');
      const contentDiv = article.querySelector('.c-news-panels__content');
      const paragraphs = contentDiv ? contentDiv.querySelectorAll('p') : [];

      // First p is date, second p is title
      const dateText = paragraphs.length > 0 ? paragraphs[0].textContent.trim() : '';
      const titleText = paragraphs.length > 1 ? paragraphs[1].textContent.trim() : '';
      const href = link ? link.getAttribute('href') : '';

      // Image cell
      if (img) {
        const imgEl = document.createElement('img');
        imgEl.setAttribute('src', img.getAttribute('src'));
        cells.push([imgEl]);
      } else {
        cells.push(['']);
      }

      // Title cell (bold)
      const titleEl = document.createElement('strong');
      titleEl.textContent = titleText;
      cells.push([titleEl]);

      // Description + link cell (date as description, title as link text)
      const descCell = [];
      if (dateText) {
        const datePara = document.createElement('p');
        datePara.textContent = dateText;
        descCell.push(datePara);
      }
      if (href) {
        const linkEl = document.createElement('a');
        linkEl.setAttribute('href', href);
        linkEl.textContent = titleText || 'Read more';
        descCell.push(linkEl);
      }
      cells.push([descCell]);
    });
  } else if (isBusinessUnit) {
    // Pattern 2: Business unit cards - articles with image, h4, description, CTA
    const articles = element.querySelectorAll('article.o-grid__item, article');
    articles.forEach((article) => {
      const link = article.querySelector('a');
      const img = article.querySelector('.c-link-box__image img, header img, img');
      const heading = article.querySelector('h4, h3, h2');
      // Target the description div (div.u-m-b2) that is NOT the heading
      const descDiv = article.querySelector('.c-link-box__content div > div.u-m-b2');
      // Fallback: get text content from within .c-link-box__content that is not the heading or CTA
      const descText = descDiv ? descDiv.textContent.trim()
        : (() => {
          const contentDiv = article.querySelector('.c-link-box__content > div');
          if (!contentDiv) return '';
          const allDivs = contentDiv.querySelectorAll(':scope > div');
          for (const div of allDivs) {
            if (!div.querySelector('h4, h3, h2') && !div.classList.contains('c-btn') && !div.querySelector('.c-btn')) {
              return div.textContent.trim();
            }
          }
          return '';
        })();
      const ctaBtn = article.querySelector('.c-btn');
      const href = link ? link.getAttribute('href') : '';

      // Image cell
      if (img) {
        const imgEl = document.createElement('img');
        imgEl.setAttribute('src', img.getAttribute('src'));
        cells.push([imgEl]);
      } else {
        cells.push(['']);
      }

      // Title cell (bold)
      const titleEl = document.createElement('strong');
      titleEl.textContent = heading ? heading.textContent.trim() : '';
      cells.push([titleEl]);

      // Description + link cell
      const descCell = [];
      if (descText) {
        const descPara = document.createElement('p');
        descPara.textContent = descText;
        descCell.push(descPara);
      }
      if (href) {
        const linkEl = document.createElement('a');
        linkEl.setAttribute('href', href);
        linkEl.textContent = ctaBtn ? ctaBtn.textContent.trim() : 'Find out more';
        descCell.push(linkEl);
      }
      cells.push([descCell]);
    });
  } else if (isEventPanel) {
    // Pattern 3: Event cards - no image, title + date/location + CTA
    const eventCards = element.querySelectorAll('.c-event-panels');
    eventCards.forEach((card) => {
      const heading = card.querySelector('h3, h4, h2');
      const datePara = card.querySelector('p');
      const ctaLink = card.querySelector('a.c-btn, a.c-btn-secondary');

      // No image for events - empty image cell
      cells.push(['']);

      // Title cell (bold)
      const titleEl = document.createElement('strong');
      titleEl.textContent = heading ? heading.textContent.trim() : '';
      cells.push([titleEl]);

      // Description (date/location) + CTA link cell
      const descCell = [];
      if (datePara) {
        const dateEl = document.createElement('p');
        dateEl.textContent = datePara.textContent.trim();
        descCell.push(dateEl);
      }
      if (ctaLink) {
        const linkEl = document.createElement('a');
        linkEl.setAttribute('href', ctaLink.getAttribute('href'));
        linkEl.textContent = ctaLink.textContent.trim();
        descCell.push(linkEl);
      }
      cells.push([descCell]);
    });
  }

  // If no cards were found (e.g. element matched but contains no card items), skip
  if (cells.length === 0) {
    element.remove();
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards', cells });
  element.replaceWith(block);
}
