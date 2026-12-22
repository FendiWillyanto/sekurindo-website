# AUD-07 — Test Plan and Verification

## Scope
Header CTA navigation to `#contact-form` without resetting contact-form fields on the contact page.

## Implementation
- `pages/kontak.html`: header CTA targets `#contact-form` and has `data-contact-form-trigger`.
- `assets/js/site.js`: uses a capture-phase delegated click handler to intercept marked contact-form CTA links when they point to the same document; uses `history.pushState`, scrolls to the form, and focuses the form without a document navigation.
- `index.html`: homepage CTA continues to navigate to `pages/kontak.html#contact-form`, because the homepage does not contain the contact form. This is a normal page transition, not a same-page reload.
- Script cache version updated to `v=141`.

## Required manual/browser tests
1. Homepage: click header CTA; confirm navigation lands at `/pages/kontak.html#contact-form` and the form is visible/focused.
2. `/pages/kontak.html`: populate all fields, click header CTA; confirm URL hash is present, values are unchanged, and `document.activeElement.id === 'contact-form'`. Confirm no new `document` navigation request in DevTools Network.
3. Direct `/pages/kontak.html#contact-form`: confirm page lands at the form and focus is set.

## Static verification performed
- JavaScript syntax check: `node --check assets/js/site.js` passed.
- Confirmed contact form has `id="contact-form"` and `tabindex="-1"`.
- Confirmed contact-page header CTA uses `href="#contact-form"` and `data-contact-form-trigger`.
- Confirmed homepage header CTA points to `pages/kontak.html#contact-form`.

## Not yet verified
Real browser interaction and Network-panel evidence could not be executed in this environment. Do not mark AUD-07 Complete until the three browser scenarios above are run and screenshot/video evidence is attached.


## Mobile menu CTA regression fix (v144)
- Home mobile CTA points to `pages/kontak.html#contact-form`.
- Other `/pages/` mobile CTAs point to `kontak.html#contact-form`.
- On `kontak.html`, CTA remains same-document `#contact-form` and should not reload.
- Verify from Home, Blog, service pages, and Kontak Kami on mobile.
