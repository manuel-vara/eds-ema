/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: almacgroup cleanup.
 * Removes non-authorable content from the DOM for AEM Edge Delivery import.
 * All selectors validated against captured DOM (migration-work/cleaned.html).
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Cookie consent banner (line 4: div.termsfeed-com---nb#termsfeed-com---nb)
    WebImporter.DOMUtils.remove(element, [
      '#termsfeed-com---nb',
      '[class*="termsfeed-com"]',
    ]);

    // Slick slider navigation elements (lines 3548, 3739, 3740)
    WebImporter.DOMUtils.remove(element, [
      '.slick-prev',
      '.slick-next',
      '.slick-dots',
    ]);

    // WordPress spacer blocks (lines 3541, 3969, 3986, 4077)
    WebImporter.DOMUtils.remove(element, [
      '.wp-block-spacer',
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Header/navigation (line 22: header#masthead)
    WebImporter.DOMUtils.remove(element, [
      'header#masthead',
    ]);

    // Footer (line 4147: footer#cFoot)
    WebImporter.DOMUtils.remove(element, [
      'footer#cFoot',
    ]);

    // HubSpot forms and tracking (lines 4152, 4337-4338)
    WebImporter.DOMUtils.remove(element, [
      '.almac-hubspot-form-footer',
    ]);

    // iframes, link elements, noscript tags
    WebImporter.DOMUtils.remove(element, [
      'iframe',
      'link',
      'noscript',
    ]);
  }
}
