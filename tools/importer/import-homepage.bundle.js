/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/carousel.js
  function parse(element, { document }) {
    const slides = element.querySelectorAll("article.slick-slide");
    const cells = [];
    slides.forEach((slide) => {
      var _a;
      const link = slide.querySelector("a.c-banner__wrap, a.c-banner__blank:not(.u-hidden)");
      const slideLink = link || slide.querySelector("a[href]");
      if (!slideLink) return;
      const href = slideLink.getAttribute("href") || "";
      const slideContent = [];
      const gradientImg = slideLink.querySelector(".c-banner__gradient img, .c-banner__gradient__wrapper img");
      if (gradientImg) {
        const img = document.createElement("img");
        img.src = gradientImg.src || gradientImg.getAttribute("data-src") || "";
        img.alt = gradientImg.alt || "";
        if (img.src) {
          slideContent.push(img);
        }
      } else {
        const bgUrl = slideLink.getAttribute("data-bg-image") || slideLink.getAttribute("data-bg") || ((_a = slideLink.style.backgroundImage) == null ? void 0 : _a.replace(/url\(['"]?([^'"]+)['"]?\)/, "$1"));
        if (bgUrl) {
          const img = document.createElement("img");
          img.src = bgUrl;
          img.alt = "";
          slideContent.push(img);
        }
      }
      const heading = slideLink.querySelector("h1");
      if (heading) {
        const h = document.createElement("h2");
        h.textContent = heading.textContent.trim();
        slideContent.push(h);
      }
      const subheading = slideLink.querySelector("h2");
      if (subheading) {
        const p = document.createElement("p");
        p.textContent = subheading.textContent.trim();
        slideContent.push(p);
      }
      const ctaBtn = slideLink.querySelector(".c-btn");
      if (href) {
        const a = document.createElement("a");
        a.href = href;
        a.textContent = ctaBtn ? ctaBtn.textContent.trim() : "Learn more";
        slideContent.push(a);
      }
      if (slideContent.length > 0) {
        cells.push(slideContent);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns.js
  function parse2(element, { document }) {
    const statItems = element.querySelectorAll(".c-stats__stat, .o-grid__item");
    const cells = [];
    statItems.forEach((stat) => {
      const numberEl = stat.querySelector(".c-stats__number");
      const textEl = stat.querySelector(".c-stats__text");
      if (!numberEl && !textEl) return;
      const cellContent = [];
      if (numberEl) {
        const spanEl = numberEl.querySelector("span");
        const spanValue = spanEl ? spanEl.textContent.trim() : "";
        let suffix = "";
        if (spanEl && spanEl.nextSibling) {
          suffix = spanEl.nextSibling.textContent.trim();
        } else {
          const fullText = numberEl.textContent.trim();
          suffix = fullText.replace(spanValue, "").trim();
        }
        const numberText = spanValue + suffix;
        const heading = document.createElement("h3");
        heading.textContent = numberText;
        cellContent.push(heading);
      }
      if (textEl) {
        const paragraph = document.createElement("p");
        paragraph.textContent = textEl.textContent.trim();
        cellContent.push(paragraph);
      }
      if (cellContent.length > 0) {
        cells.push(cellContent);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "columns", cells: [cells] });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards.js
  function parse3(element, { document }) {
    const cells = [];
    const isNewsPanel = element.classList.contains("js-news-panels") || element.querySelector(".c-news-panels__img");
    const isEventPanel = element.classList.contains("c-event-panels__background") || element.querySelector(".c-event-panels");
    const isBusinessUnit = element.querySelector(".c-link-box__content") || element.querySelector(".c-link-box__image");
    if (isNewsPanel) {
      const articles = element.querySelectorAll("article");
      articles.forEach((article) => {
        const link = article.querySelector("a");
        const img = article.querySelector(".c-news-panels__img img, img");
        const contentDiv = article.querySelector(".c-news-panels__content");
        const paragraphs = contentDiv ? contentDiv.querySelectorAll("p") : [];
        const dateText = paragraphs.length > 0 ? paragraphs[0].textContent.trim() : "";
        const titleText = paragraphs.length > 1 ? paragraphs[1].textContent.trim() : "";
        const href = link ? link.getAttribute("href") : "";
        if (img) {
          const imgEl = document.createElement("img");
          imgEl.setAttribute("src", img.getAttribute("src"));
          cells.push([imgEl]);
        } else {
          cells.push([""]);
        }
        const titleEl = document.createElement("strong");
        titleEl.textContent = titleText;
        cells.push([titleEl]);
        const descCell = [];
        if (dateText) {
          const datePara = document.createElement("p");
          datePara.textContent = dateText;
          descCell.push(datePara);
        }
        if (href) {
          const linkEl = document.createElement("a");
          linkEl.setAttribute("href", href);
          linkEl.textContent = titleText || "Read more";
          descCell.push(linkEl);
        }
        cells.push([descCell]);
      });
    } else if (isBusinessUnit) {
      const articles = element.querySelectorAll("article.o-grid__item, article");
      articles.forEach((article) => {
        const link = article.querySelector("a");
        const img = article.querySelector(".c-link-box__image img, header img, img");
        const heading = article.querySelector("h4, h3, h2");
        const descDiv = article.querySelector(".c-link-box__content div > div.u-m-b2");
        const descText = descDiv ? descDiv.textContent.trim() : (() => {
          const contentDiv = article.querySelector(".c-link-box__content > div");
          if (!contentDiv) return "";
          const allDivs = contentDiv.querySelectorAll(":scope > div");
          for (const div of allDivs) {
            if (!div.querySelector("h4, h3, h2") && !div.classList.contains("c-btn") && !div.querySelector(".c-btn")) {
              return div.textContent.trim();
            }
          }
          return "";
        })();
        const ctaBtn = article.querySelector(".c-btn");
        const href = link ? link.getAttribute("href") : "";
        if (img) {
          const imgEl = document.createElement("img");
          imgEl.setAttribute("src", img.getAttribute("src"));
          cells.push([imgEl]);
        } else {
          cells.push([""]);
        }
        const titleEl = document.createElement("strong");
        titleEl.textContent = heading ? heading.textContent.trim() : "";
        cells.push([titleEl]);
        const descCell = [];
        if (descText) {
          const descPara = document.createElement("p");
          descPara.textContent = descText;
          descCell.push(descPara);
        }
        if (href) {
          const linkEl = document.createElement("a");
          linkEl.setAttribute("href", href);
          linkEl.textContent = ctaBtn ? ctaBtn.textContent.trim() : "Find out more";
          descCell.push(linkEl);
        }
        cells.push([descCell]);
      });
    } else if (isEventPanel) {
      const eventCards = element.querySelectorAll(".c-event-panels");
      eventCards.forEach((card) => {
        const heading = card.querySelector("h3, h4, h2");
        const datePara = card.querySelector("p");
        const ctaLink = card.querySelector("a.c-btn, a.c-btn-secondary");
        cells.push([""]);
        const titleEl = document.createElement("strong");
        titleEl.textContent = heading ? heading.textContent.trim() : "";
        cells.push([titleEl]);
        const descCell = [];
        if (datePara) {
          const dateEl = document.createElement("p");
          dateEl.textContent = datePara.textContent.trim();
          descCell.push(dateEl);
        }
        if (ctaLink) {
          const linkEl = document.createElement("a");
          linkEl.setAttribute("href", ctaLink.getAttribute("href"));
          linkEl.textContent = ctaLink.textContent.trim();
          descCell.push(linkEl);
        }
        cells.push([descCell]);
      });
    }
    if (cells.length === 0) {
      element.remove();
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero.js
  function parse4(element, { document }) {
    const container = element.closest(".c-map-parallax") || element;
    let bgImage = element.querySelector(".parallax-container img, .c-home__parallax-bg img, img");
    if (!bgImage) {
      bgImage = container.querySelector("img");
    }
    if (!bgImage) {
      const parallaxDiv = element.querySelector('.parallax-container, [class*="parallax"], [data-bg-image]') || container.querySelector('.parallax-container, [class*="parallax"], [data-bg-image]');
      if (parallaxDiv) {
        const dataBgImage = parallaxDiv.getAttribute("data-bg-image");
        if (dataBgImage) {
          const urlMatch = dataBgImage.match(/url\(['"]?([^'")\s]+)['"]?\)/i);
          if (urlMatch) {
            bgImage = document.createElement("img");
            bgImage.src = urlMatch[1];
            bgImage.alt = "Hero background";
          }
        }
        if (!bgImage) {
          const style = parallaxDiv.getAttribute("style") || "";
          const bgMatch = style.match(/background-image:\s*url\(['"]?([^'")\s]+)['"]?\)/i);
          if (bgMatch && bgMatch[1] !== "inherit") {
            bgImage = document.createElement("img");
            bgImage.src = bgMatch[1];
            bgImage.alt = "Hero background";
          }
        }
      }
    }
    if (!bgImage) {
      const lazyImg = element.querySelector("[data-src], [data-bg], [data-lazy]") || container.querySelector("[data-src], [data-bg], [data-lazy]");
      if (lazyImg) {
        const src = lazyImg.getAttribute("data-src") || lazyImg.getAttribute("data-bg") || lazyImg.getAttribute("data-lazy");
        if (src) {
          bgImage = document.createElement("img");
          bgImage.src = src;
          bgImage.alt = "Hero background";
        }
      }
    }
    const heading = element.querySelector(".inner h2, .inner h1, .inner h3, h2, h1");
    const ctaLink = element.querySelector(".inner a.c-btn, .inner a.button, .inner a[href], a.c-btn, a.button");
    const cells = [];
    if (bgImage) {
      cells.push([[bgImage]]);
    }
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
    const block = WebImporter.Blocks.createBlock(document, { name: "hero", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/almacgroup-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [
        "#termsfeed-com---nb",
        '[class*="termsfeed-com"]'
      ]);
      WebImporter.DOMUtils.remove(element, [
        ".slick-prev",
        ".slick-next",
        ".slick-dots"
      ]);
      WebImporter.DOMUtils.remove(element, [
        ".wp-block-spacer"
      ]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header#masthead"
      ]);
      WebImporter.DOMUtils.remove(element, [
        "footer#cFoot"
      ]);
      WebImporter.DOMUtils.remove(element, [
        ".almac-hubspot-form-footer"
      ]);
      WebImporter.DOMUtils.remove(element, [
        "iframe",
        "link",
        "noscript"
      ]);
    }
  }

  // tools/importer/transformers/almacgroup-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const { template } = payload;
      if (!template || !template.sections || template.sections.length < 2) {
        return;
      }
      const { document } = element.ownerDocument ? { document: element.ownerDocument } : { document };
      const sections = template.sections;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const sectionEl = element.querySelector(section.selector);
        if (!sectionEl) {
          continue;
        }
        if (section.style) {
          const sectionMetadata = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(sectionMetadata);
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          sectionEl.before(hr);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "carousel": parse,
    "columns": parse2,
    "cards": parse3,
    "hero": parse4
  };
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Corporate homepage with hero carousel, key metrics, business unit cards, news feed, events listing, and newsletter signup CTA",
    urls: ["https://www.almacgroup.com/"],
    blocks: [
      {
        name: "carousel",
        instances: [".c-banner.js-banner"]
      },
      {
        name: "columns",
        instances: [".c-stats.js-stats"]
      },
      {
        name: "cards",
        instances: [".c-news-panels__slider.js-news-panels", ".c-box-link-title-image .o-grid.u-flex-align-stretch", ".c-event-panels__background"]
      },
      {
        name: "hero",
        instances: [".c-map-parallax section"]
      }
    ],
    sections: [
      {
        id: "section-1-hero",
        name: "Hero Carousel",
        selector: ".c-banner.js-banner",
        style: null,
        blocks: ["carousel"],
        defaultContent: []
      },
      {
        id: "section-2-intro",
        name: "Company Introduction",
        selector: ".c-home__intro",
        style: null,
        blocks: [],
        defaultContent: [".c-home__intro .o-wrapper p"]
      },
      {
        id: "section-3-stats",
        name: "Key Metrics",
        selector: ".c-stats.js-stats",
        style: "light-grey",
        blocks: ["columns"],
        defaultContent: []
      },
      {
        id: "section-4-news",
        name: "Latest News",
        selector: "article.o-grid.o-grid--full",
        style: null,
        blocks: ["cards"],
        defaultContent: ["article.o-grid h2"]
      },
      {
        id: "section-5-locations",
        name: "Locations Map",
        selector: ".c-map-parallax",
        style: "grey",
        blocks: ["hero"],
        defaultContent: []
      },
      {
        id: "section-6-business-units",
        name: "Business Unit Cards",
        selector: ".c-box-link-title-image",
        style: null,
        blocks: ["cards"],
        defaultContent: []
      },
      {
        id: "section-7-events",
        name: "Upcoming Events",
        selector: ".c-event-panels__background",
        style: "dark",
        blocks: ["cards"],
        defaultContent: []
      },
      {
        id: "section-8-newsletter",
        name: "Newsletter Signup",
        selector: ".c-page-footer__updates",
        style: null,
        blocks: [],
        defaultContent: [".c-page-footer__updates h3", ".c-page-footer__updates a.c-btn2"]
      }
    ]
  };
  var transformers = [
    transform,
    transform2
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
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
            element
          });
        });
      });
    });
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
