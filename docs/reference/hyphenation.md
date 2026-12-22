---
myst:
  html_meta:
    "description": "Soft hyphen and automatic hyphenation support in Volto Light Theme"
    "property=og:description": "Soft hyphen and automatic hyphenation support in Volto Light Theme"
    "property=og:title": "Hyphenation and soft hyphens"
    "keywords": "Volto Light Theme, hyphenation, soft hyphen, shy, syllable division, hyphens"
---

# Hyphenation and soft hyphens

Volto Light Theme supports two ways of dividing long words at syllables when they do not fit on one line:

soft hyphens
:   Editors put the invisible character U+00AD (soft hyphen, `&shy;` in HTML) inside a word.
    The browser breaks the word there only when needed, and shows a hyphen at the end of the line.

automatic hyphenation
:   The theme sets the CSS property `hyphens: auto` on headings, paragraphs, and lists.
    The browser then divides words itself, using the hyphenation rules for the page language.

Soft hyphens work across the site.
Automatic hyphenation works only when the language set on the page matches the language of its text.


## Soft hyphen support

Soft hyphens are stored as part of the text, kept by every editor, and rendered by every location listed below.
In view mode, "breaks at soft hyphens" means the line breaks there and shows a hyphen.

| Location | Edit mode | View mode |
| --- | --- | --- |
| Title block | Kept. Typed, pasted text, and pasted HTML (`&shy;`) are saved as U+00AD. | Breaks at soft hyphens. |
| Description block | Kept. Typed soft hyphens are saved. | Breaks at soft hyphens. |
| Text block: paragraphs, headings, lists | Kept. Typed, pasted text, and pasted HTML (`&shy;`) are saved as U+00AD. | Breaks at soft hyphens. |
| Heading block | Kept. Typed soft hyphens are saved. | Breaks at soft hyphens. |
| Teaser block: head title, title, description | Kept. Edited in the sidebar. | Breaks at soft hyphens. |
| Grid block teasers | Kept. | Breaks at soft hyphens. |
| Listing block: headline, item title, description | Kept. | Breaks at soft hyphens. |
| Main navigation | Not editable. | Breaks at soft hyphens. |
| Breadcrumbs | Not editable. | Breaks at soft hyphens. |
| Sidebar fields, such as title, summary, and teaser title | Kept, but invisible in the input. | Not applicable. |
| Browser tab title (`<title>`) | Not applicable. | Volto removes soft hyphens. |

Typing the text `&shy;` into an editor does not create a soft hyphen.
It is saved as the literal text `&shy;`.


### Entering soft hyphens

Volto has no button or keyboard shortcut to insert a soft hyphen.
Editors can paste one from another application, such as a word processor, or paste HTML that contains `&shy;`.
Soft hyphens are invisible in edit mode unless the line breaks at one.


## Automatic hyphenation

The theme's `word-break` mixin in {file}`src/theme/_typo-custom.scss` sets `hyphens: auto` together with `overflow-wrap: break-word`.
It applies to `h1` to `h4`, paragraphs (including teaser descriptions), lists, the teaser head title, the sitemap, and navigation entries.

The browser hyphenates according to the `lang` attribute of the page.
Volto sets this attribute from the language of the content item.
If the item has no language, Volto uses the current interface language.

- When the page language matches the text, the browser divides long words at correct syllables and shows a hyphen.
- When it does not match, for example German text on a page set to English, the browser cannot divide the words.
  `overflow-wrap: break-word` then cuts them at an arbitrary letter, without a hyphen.

Set the language of each content item to the language of its text.
The default language in {menuselection}`Site Setup --> Language` doesn't change the language already stored on existing content.

Teaser titles and breadcrumbs use `hyphens: manual`.
They never hyphenate automatically, so long words without soft hyphens break without a hyphen there, regardless of the page language.


## Browser differences

Inside words that contain soft hyphens, browsers handle `hyphens: auto` differently.

| Browser | Behavior |
| --- | --- |
| Chromium | Breaks at soft hyphens and also at its own hyphenation points for the page language. |
| Firefox | Same as Chromium, when it has hyphenation rules for the page language. |
| Safari (WebKit) | Breaks only at soft hyphens. |

For example, with the page language set to German, Chromium and Firefox may break `Rind­fleisch…` as `Rindflei-sche…` instead of at the soft hyphen.
To make the browser use only the soft hyphens in a location, give it `hyphens: manual`.


## Known limitations

- Plone's search index splits words at soft hyphens.
  Searching for a whole word does not find content where that word contains soft hyphens.
  Searching for one of its syllables does.
- Volto removes soft hyphens from the `<title>` tag, but not from the `description`, `og:title`, and `og:description` meta tags.
- Soft hyphens are invisible in sidebar inputs, so editors cannot see where they are.


## Tests

The acceptance tests in {file}`frontend/acceptance/tests/main/soft-hyphens.test.ts` check that soft hyphens are rendered, break lines, survive editing and saving, and can be typed and pasted.
The support described on this page was tested with Volto Light Theme 8.3.1, Volto 19.6.1, and Plone 6.2.2, in Chromium 159, Firefox 159, and WebKit 27.2.
