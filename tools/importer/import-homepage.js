/* eslint-disable */
/* global WebImporter */

import carouselParser from './parsers/carousel.js';
import columnsParser from './parsers/columns.js';
import cardsParser from './parsers/cards.js';
import heroParser from './parsers/hero.js';

import cleanupTransformer from './transformers/almacgroup-cleanup.js';
import sectionsTransformer from './transformers/almacgroup-sections.js';

const parsers = {
  'carousel': carouselParser,
  'columns': columnsParser,
  'cards': cardsParser,
  'hero': heroParser,
};

const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'Corporate homepage with hero carousel, key metrics, business unit cards, news feed, events listing, and newsletter signup CTA',
  urls: ['https://www.almacgroup.com/'],
  blocks: [
    {
      name: 'carousel',
      instances: ['.c-banner.js-banner'],
    },
    {
      name: 'columns',
      instances: ['.c-stats.js-stats'],
    },
    {
      name: 'cards',
      instances: ['.c-news-panels__slider.js-news-panels', '.c-box-link-title-image .o-grid.u-flex-align-stretch', '.c-event-panels__background'],
    },
    {
      name: 'hero',
      instances: ['.c-map-parallax section'],
    },
  ],
  sections: [
    {
      id: 'section-1-hero',
      name: 'Hero Carousel',
      selector: '.c-banner.js-banner',
      style: null,
      blocks: ['carousel'],
      defaultContent: [],
    },
    {
      id: 'section-2-intro',
      name: 'Company Introduction',
      selector: '.c-home__intro',
      style: null,
      blocks: [],
      defaultContent: ['.c-home__intro .o-wrapper p'],
    },
    {
      id: 'section-3-stats',
      name: 'Key Metrics',
      selector: '.c-stats.js-stats',
      style: 'light-grey',
      blocks: ['columns'],
      defaultContent: [],
    },
    {
      id: 'section-4-news',
      name: 'Latest News',
      selector: 'article.o-grid.o-grid--full',
      style: null,
      blocks: ['cards'],
      defaultContent: ['article.o-grid h2'],
    },
    {
      id: 'section-5-locations',
      name: 'Locations Map',
      selector: '.c-map-parallax',
      style: 'grey',
      blocks: ['hero'],
      defaultContent: [],
    },
    {
      id: 'section-6-business-units',
      name: 'Business Unit Cards',
      selector: '.c-box-link-title-image',
      style: null,
      blocks: ['cards'],
      defaultContent: [],
    },
    {
      id: 'section-7-events',
      name: 'Upcoming Events',
      selector: '.c-event-panels__background',
      style: 'dark',
      blocks: ['cards'],
      defaultContent: [],
    },
    {
      id: 'section-8-newsletter',
      name: 'Newsletter Signup',
      selector: '.c-page-footer__updates',
      style: null,
      blocks: [],
      defaultContent: ['.c-page-footer__updates h3', '.c-page-footer__updates a.c-btn2'],
    },
  ],
};

const transformers = [
  cleanupTransformer,
  sectionsTransformer,
];

function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
        });
      });
    });
  });

  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;

    executeTransformers('beforeTransform', main, payload);

    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    pageBlocks.forEach((block) => {
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      }
    });

    executeTransformers('afterTransform', main, payload);

    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/index'
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
