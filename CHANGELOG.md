# kitconcept's volto-light-theme Release Notes

<!-- towncrier release notes start -->
## 8.3.2 (2026-12-22)

### Backend

No significant changes.




### Frontend


#### Bugfix

- Fixed the header, navigation, footer and logo briefly falling back to their default look when going from non-content routes to content routes. @iFlameing 
- Fixed the page shifting left and back when going from non-content routes to content routes while logged in. @iFlameing 


#### Internal

- Add playwright tests for hyphenation and soft hyphens. @jnptk 



### Project


#### Documentation

- Added documentation about hyphenation and soft hyphens in VLT. @jnptk 



## 8.3.1 (2026-12-10)

### Backend

No significant changes.




### Frontend


#### Internal

- Stopped copying the whole `frontend/packages` folder into the Storybook build, which made the Read the Docs output exceed 2 GB and the build fail. @sneridagh [#990](https://github.com/kitconcept/volto-light-theme/pull/990)
- Upgrade volto-heading-block to 2.6.1. @iRohitSingh 



### Project


#### Internal

- Upgrade volto-heading-block to 2.6.1. @iRohitSingh 



## 8.3.0 (2026-12-09)

### Backend


#### New features:

- Added an "Infobox Block" example page to the example content. @iFlameing 



### Frontend


#### Feature

- Added the `@kitconcept/volto-infobox-block` add-on with a background color picker. @iFlameing 


#### Internal

- Upgrade `@kitconcept/volto-highlight-block` to 5.4.0. @sneridagh [#989](https://github.com/kitconcept/volto-light-theme/pull/989)



### Project


#### Feature

- Added `@kitconcept/volto-infobox-block` to the recommended add-ons. @iFlameing 


#### Internal

- Upgrade `@kitconcept/volto-highlight-block` to 5.4.0. @sneridagh [#989](https://github.com/kitconcept/volto-light-theme/pull/989)


#### Documentation

- Explain in `AGENTS.md` where a new acceptance test goes: the shared `common/` folder that every VLT-based distribution runs, or `main/`. @sneridagh 



## 8.2.1 (2026-12-07)

### Backend

No significant changes.




### Frontend


#### Internal

- Upgrade `@eeacms/volto-accordion-block` to 14.1.0, so the accordion block is described by the `@blocks-schema` endpoint. @ericof [#984](https://github.com/kitconcept/volto-light-theme/pull/984)
- Renamed the `core/` acceptance tests to `common/`, the tests every VLT-based distribution runs against its own site, and made them independent of VLT's own markup and content model. @sneridagh 



### Project


#### Internal

- Upgrade `@eeacms/volto-accordion-block` to 14.1.0, so the accordion block is described by the `@blocks-schema` endpoint. @ericof [#984](https://github.com/kitconcept/volto-light-theme/pull/984)



## 8.2.0 (2026-11-27)

### Backend

No significant changes.




### Frontend


#### Feature

- Pasting a table into a Text block now creates a Table block, whether the Text block is empty or not. Tab-separated plain text is pasted as a table too. @jnptk 


#### Bugfix

- Fixes the breadcumbs to not overflow on small mobile screens. @TimoBroeskamp [#26](https://github.com/kitconcept/volto-light-theme/pull/26)
- Fix actions aria-labels not translated in Anontools component. @jnptk 
- Fixed the Table block being wider in view mode than in the edit form: it now uses the default container width (940px) in both. @jnptk 
- Fixed the footer logo fallback stretching when a separate footer logo is uploaded: it now uses its own width and height instead of the header logo's. @jnptk 
- Fixed the language selector links failing the "Label in Name" accessibility check: their accessible name now includes the visible two-letter language code, for example "Switch to Deutsch – de". @ericof 



### Project

No significant changes.




## 8.1.5 (2026-11-24)

### Backend


#### Internal:

- Lets the `PLONE_VERSION` environment variable override `version.txt` in the Makefile, so the CI test matrix runs against Plone 6.0, 6.1 and 6.2 instead of the pinned release only. Adds Python 3.14, tested with Plone 6.2. @ericof [#971](https://github.com/kitconcept/volto-light-theme/issues/971)



### Frontend


#### Bugfix

- Let the Grid block fall back to `config.blocks.themes` instead of keeping its own copy of them, so changes to the site-wide themes after startup, for example through the web, reach it. @sneridagh [#974](https://github.com/kitconcept/volto-light-theme/pull/974)


#### Internal

- Upgrade `@kitconcept/volto-highlight-block` to 5.3.0 and `@kitconcept/volto-slider-block` to 7.2.0, so their colors can be changed through the web with the blocks configuration of kitconcept-core. @sneridagh [#975](https://github.com/kitconcept/volto-light-theme/pull/975)
- Upgraded Playwright to 1.65.1 to fix CI on Ubuntu 26.04 runners. @iFlameing 



### Project


#### Internal

- Aligns the GitHub Actions workflows with cookieplone-templates: backend, frontend and docs checks run through the shared `plone/meta` workflows, the changelog check honours the `skip changelog` label and covers `devops/` and `docs/`, and Dependabot now reads its configuration from `.github/dependabot.yml` and labels its pull requests. The documentation link check runs again, and skips the virtual environment and npmjs.com. @ericof [#971](https://github.com/kitconcept/volto-light-theme/pull/971)
- Upgrade `@kitconcept/volto-highlight-block` to 5.3.0 and `@kitconcept/volto-slider-block` to 7.2.0, so their colors can be changed through the web with the blocks configuration of kitconcept-core. @sneridagh [#975](https://github.com/kitconcept/volto-light-theme/pull/975)



## 8.1.4 (2026-11-08)

### Backend


#### Internal:

- Upgrades the `plonegovbr.socialmedia` dependency to 3.1.0. Existing sites need its upgrade step to profile version 1001. @ericof [#966](https://github.com/kitconcept/volto-light-theme/issues/966)



### Frontend

#### Internal

- Upgrades `@plonegovbr/volto-social-media` to 3.1.0. Its Follow Us sidebar form now reads the schema from the block configuration. @ericof [#966](https://github.com/kitconcept/volto-light-theme/pull/966)
- Upgrade the block add-ons and Volto to 19.6.1, and test that the `@blocks-schema` endpoint answers for each of them. @ericof [#969](https://github.com/kitconcept/volto-light-theme/pull/969)



### Project


#### Internal

- Upgrades the social media add-on to 3.1.0 in the recommended add-ons list. @ericof [#966](https://github.com/kitconcept/volto-light-theme/pull/966)
- Upgrade the block add-ons and Volto to 19.6.1, and test that the `@blocks-schema` endpoint answers for each of them. @ericof [#969](https://github.com/kitconcept/volto-light-theme/pull/969)



## 8.1.3 (2026-11-04)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix mobile navigation overflowing the viewport. @TimoBroeskamp [#24](https://github.com/kitconcept/volto-light-theme/pull/24)



### Project

No significant changes.




## 8.1.2 (2026-10-22)

### Backend


#### Internal:

- The acceptance image keeps its test dependencies and adds the demo importer so Playwright can install the demo profile on demand. 



### Frontend

#### Bugfix

- Fix sharing page width to match the site layout @iRohitSingh [#sharing_layout](https://github.com/kitconcept/volto-light-theme/pull/sharing_layout)
- Separate configuration for eventCalendar block variations from listing block variations. @davisagli [#933](https://github.com/kitconcept/volto-light-theme/pull/933)
- Fix accordion width in edit @iRohitSingh 

#### Internal

- Port workflow, sharing, history, metadata and form undo/redo acceptance scenarios from Cypress to Playwright. [#952](https://github.com/kitconcept/volto-light-theme/pull/952)
- Migrate nine main text, navigation, site-action, listing-grid and grid scenarios to Playwright while retaining the Cypress originals. 
- Migrate the 21 active core image and video Cypress scenarios to Playwright. 
- Migrate the core block editor basics, chooser, autofocus, title and indexing acceptance scenarios from Cypress to Playwright. 
- Port all 12 core/basic actions and folder-contents acceptance scenarios to
  Playwright, retaining UI interactions, recursive workflow changes, persistent
  columns, and paginated and filtered reordering while keeping Cypress enabled. 
- Port nine core/basic login, logout, autologin, navigation, and search acceptance
  scenarios to Playwright while retaining Cypress coverage. 
- Port the 23 Cypress link-integrity view and deletion-warning scenarios to Playwright while retaining the Cypress originals and CI coverage. 
- Port the add-on acceptance scenarios for button, separator, and slider blocks to Playwright, preserving slider accessibility coverage and adding reusable block and object-browser helpers. Keep Cypress coverage during the migration pilot. 
- Port the core content-creation, editor, and deletion acceptance scenarios from
  Cypress to Playwright, preserving the original coverage. 
- Port the remaining 18 main-module calendar, map, table, teaser-type and slider-variant Cypress scenarios to Playwright, preserving UI operations and assertions. 
- Port the remaining 71 core block, listing, and search acceptance scenarios to Playwright, including clipboard operations, Enter-key behavior, teaser updates, pagination, facets, and server-rendered listing checks. Record the complete source-to-target coverage inventory. @sneridagh 
- Port the remaining basic Cypress acceptance specs to Playwright: file preview,
  aliases, locking, object browser, all recurrence modes and registry settings. 
- Remove the Cypress suite, configuration, CI matrix, focused-test workflow, dependencies, binary build permission, and hoisting after preserving all scenarios in Playwright. Route generic acceptance commands to Playwright and update contributor documentation. @sneridagh 
- Resolve Playwright fixture files relative to the acceptance suite so local runs from the repository root and editors work like CI. Pin the acceptance development asset host to IPv4 to avoid loading another local project through localhost IPv6. @sneridagh 
- Shard Playwright acceptance tests across four isolated CI jobs, bound their runtime, and collect merged reports and failure diagnostics. 
- The a11y checks now run with Playwright against the acceptance backend and load
  the VLT demo content once per worker instead of using a separate demo server. 
- Unify the Playwright acceptance, visual regression, and Storybook suites in one configuration with explicit project selection in scripts, Makefiles, and CI. @sneridagh
  Group all Playwright suites under `frontend/acceptance/`, keeping acceptance/a11y and visual regression tests in separate directories and projects. @sneridagh 



### Project


#### Internal

- Migrate browser acceptance and accessibility coverage to Playwright, remove Cypress infrastructure, and shard acceptance CI with merged reports and failure diagnostics. [#947](https://github.com/kitconcept/volto-light-theme/pull/947)



## 8.1.1 (2026-10-13)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix some minor issues with styles in solr results page. @danalvrz 

#### Internal

- Update volto-introduction-block to 1.4.2 @sneridagh 



### Project


#### Internal

- Update volto-introduction-block to 1.4.2 @sneridagh 



## 8.1.0 (2026-10-13)

### Backend

No significant changes.




### Frontend

#### Feature

- Display the preview image in File view @iRohitSingh 

#### Bugfix

- Fix alignment of wrapped item labels in the slash menu. @Tishasoumya-02 [#slashMenufix](https://github.com/kitconcept/volto-light-theme/pull/slashMenufix)



### Project

No significant changes.




## 8.0.2 (2026-10-08)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fixed the tags overlapping the last block of a page when that block has a background color. @sneridagh [#941](https://github.com/kitconcept/volto-light-theme/pull/941)



### Project

No significant changes.




## 8.0.1 (2026-10-06)

### Backend


#### Internal:

- Update to Plone 6.2.2 @sneridagh 



### Frontend

#### Internal

- Update volto-logos-block to 4.0.1 @iRohitSingh 



### Project


#### Internal

- Update volto-logos-block to 4.0.1 @iRohitSingh 


#### Documentation

- Use Python 3.13 to build the docs. @davisagli 



## 8.0.0 (2026-09-17)

This entry aggregates all the changes introduced during the 8.0.0 alpha series (8.0.0a0 → 8.0.0a33).
Please refer to the [upgrade guide](https://volto-light-theme.readthedocs.io/how-to-guides/upgrade-guide.html) for more information on how to migrate your site to this version.

### Backend

#### Breaking

- We renamed three fields in the `kitconcept.footer` behavior. @sneridagh
  `footer_main_logo_inversed` => `footer_logo`
  `footer_logo` => `post_footer_logo`
  `footer_logo_link` => `post_footer_logo_link`
  NOTE: This behavior is not used by default in VLT and it's only used and supported in kitconcept distributions.

#### Feature

- Add Heading block example to example page. @danalvrz
- Add default colophon text. @danalvrz
- Add a boolean field to enable or disable the mobile sticky menu. @iFlameing
- Move to native namespaces. @sneridagh

#### Bugfix

- Fix edge cases when adding site customization fields to error responses. @davisagli
- Include site customization fields in error responses. @davisagli
- Move `primary_foreground_color` value to `header_foreground`. @iFlameing
- Change footer colophon widget from Input to Richtext. @iFlameing

#### Internal

- Adjust the Blocks example content: add missing block descriptions (banner, carousel, event calendar, logos), add banner variations, add grey background variants (carousel, event calendar, maps), add an OpenStreetMap example to the maps block, and remove an orphaned block from the event calendar page.
- Fix Python version used in CI. @davisagli
- Upgrade Plone 6.2.0 final. @sneridagh
- Re-release of 8a20. @sneridagh
- Fix css of External link icon indicator for teaser and grid-teaser. @iRohitSingh [#797](https://github.com/kitconcept/volto-light-theme/issues/797)
- Add missing pt_br translations. [#804](https://github.com/kitconcept/volto-light-theme/issues/804)
- Updated to use Plone 6.1.4. @sneridagh
- Update Banner Block Example Content. @Tishasoumya-02
- gitignore mxdev control files. @sneridagh [#694](https://github.com/kitconcept/volto-light-theme/issues/694)
- Fixed example content for internal link because the exported data was incorrect. @sneridagh [#693](https://github.com/kitconcept/volto-light-theme/issues/693)



### Frontend

#### Breaking

- Use Volto 19a9. Use `@plone/components` 4.0.0 alpha. Recommended add-ons are not included by default as `peerDependencies`. Please, check the [upgrade guide](https://volto-light-theme.readthedocs.io/how-to-guides/upgrade-guide.html) for more information. @sneridagh [#693](https://github.com/kitconcept/volto-light-theme/pull/693)
- Transfer all custom code related to slider to the add-on. @sneridagh [#694](https://github.com/kitconcept/volto-light-theme/pull/694)
- Upgrade to Volto 19a31. Forces `react-aria-components` from the catalog in Volto so projects using it have to be updated to at least this Volto version. @sneridagh
- Improve Card component link handling by using a CSS stretched-link pattern & other minor style fixes for consistency. Breaking: custom `Summary` components must now accept and use the `LinkToItem` prop; category labels changed from heading tags to `<ul>` elements. See the upgrade guide for migration steps. @danalvrz
- Footer: Removed the "Follow us" literal above the social icons. @iRohitSingh [#838](https://github.com/kitconcept/volto-light-theme/pull/838)
- Slider flag color styling has moved from Volto Light Theme to the `@kitconcept/volto-slider-block` add-on. @Tishasoumya-02

#### Feature

- To reduce the size of the main VLT repository, snapshots for visual regression testing are now stored in a separate repository (kitconcept/vlt-visual-regression). @sneridagh [#690](https://github.com/kitconcept/volto-light-theme/pull/690)
- Refactor `volto-button-block`, transfer all the customizations to the block. @sneridagh [#697](https://github.com/kitconcept/volto-light-theme/pull/697)
- Refactor `volto-separator-block`, transfer all the customizations to the block. @sneridagh [#698](https://github.com/kitconcept/volto-light-theme/pull/698)
- Recoverable Block Error Boundaries. @sneridagh [#708](https://github.com/kitconcept/volto-light-theme/pull/708)
- Update `Buttons` widget to the one proposed for the Volto PR #7555. @sneridagh
- Registry color definitions support for ColorSwatch widget. @sneridagh [#723](https://github.com/kitconcept/volto-light-theme/pull/723)
- Add `volto-calendar-block`. @iRohitSingh
- Added cross language support for blocks chooser search. @Tishasoumya-02 [#7657](https://github.com/plone/volto/issues/7657)
- Added support for selecting Path and Depth in the Listing Block's Location criteria using the ObjectBrowserWidget and NumberWidget. @iFlameing @giuliaghisini [#7661](https://github.com/plone/volto/issues/7661)
- Added feature of drag and drop files in folder contents (Update to Volto 19a9). @Tishasoumya-02 @sneridagh
- Remove the black overlay when no caption for images in grid. @Tishasoumya-02 [#767](https://github.com/kitconcept/volto-light-theme/pull/767)
- Add mail-icon next to mailto links. @Tishasoumya-02 [#774](https://github.com/kitconcept/volto-light-theme/pull/774)
- Add slot for listing disclaimers in ListingBody component. @danalvrz
- Add soft_max_length warnings for text/textarea widget. @Tishasoumya-02
- Hide profile links based on intranet controlpanel settings. @iFlameing
- Create Introduction block on pressing Enter instead of default text block. @iRohitSingh [#780](https://github.com/kitconcept/volto-light-theme/pull/780)
- Add sticky menu in mobile view. @iFlameing
- Show only two letters of the native language name. @iRohitSingh [#785](https://github.com/kitconcept/volto-light-theme/pull/785), [#795](https://github.com/kitconcept/volto-light-theme/pull/795)
- Improve styles for search results page. @danalvrz
- Updated several add-ons: `volto-calendar-block` 1.0.0-alpha.7, `volto-button-block` 5.0.0-alpha.1, `volto-logos-block` 4.0.0-alpha.1, `volto-iframe-block` 2.4.0, `volto-introduction-block` 1.4.0, `volto-carousel-block` 3.0.0-alpha.1, `volto-slider-block` 7.0.0-alpha.1.
- Improve layout for full-width blocks when in Edit mode. @danalvrz
- Provide proper image sizes to the `Image` component. @davisagli @sneridagh [#664](https://github.com/kitconcept/volto-light-theme/pull/664)
- Translate the package to the languages provided by Polyglot project. @erral
- Unify css and alignment/width data handling for floating image, map and video blocks. @TimoBroeskamp @danalvrz
- Update Highlight block version to 5.x. @danalvrz
- Update de/es/eu translations from Polyglot. @erral
- Add basic VLT styles for Form Block. @danalvrz
- Add link icon to Card component. @Tishasoumya-02
- Let projects choose the structural components (header, navigation, mobile navigation, footer, breadcrumbs, language selector, logo, search widget, and tags) through the registry, selecting each one via `config.settings.vlt.components` instead of shadowing. @ericof [#904](https://github.com/kitconcept/volto-light-theme/pull/904)
- Migrate the Image block size to a `size:noprefix` style field, resolving sizes via a `--media-size` CSS variable. @danalvrz
- Update Highlight block to 5.0.0-alpha.2. @danalvrz
- Add missing placeholder image for person grid variation of a listing. @iRohitSingh [#897](https://github.com/kitconcept/volto-light-theme/pull/897)
- Remove description block. @iRohitSingh [#913](https://github.com/kitconcept/volto-light-theme/pull/913)
- Add Storybook stories for every VLT block, with variants and mock data. @sneridagh
- Add a Playwright-based acceptance test setup under `frontend/acceptance` (backend reset fixture, login/content/accessibility utilities and a basic test suite), with Makefile targets and a CI workflow to run them. @sneridagh
- Move tools & language selector into nav on mobile. @jnptk

#### Bugfix

- [#705](https://github.com/kitconcept/volto-light-theme/pull/705)
- Fix Teaser Blocks for Person type email spacing in 4 columns gridBlock. @Tishasoumya-02
- Fixed slider config, in case slider is not present. @sneridagh
- Fixes text in the sticky menu if the text was long enough to wrap. @jnptk [#691](https://github.com/kitconcept/volto-light-theme/pull/691)
- Identify intranet header with a className in `header header-intranet` div. @sneridagh
- Missing `@kitconcept/volto-bm3-compat` as dep. @sneridagh [#726](https://github.com/kitconcept/volto-light-theme/pull/726)
- Fix css of unauthorized Page. @iRohitSingh
- Fixed Accordion arrow/buttons no longer shrink when the title text becomes too long. @jnptk
- Improve block model 3 support across views. Fixed nasty BDandD console error. @sneridagh [#740](https://github.com/kitconcept/volto-light-theme/pull/740)
- Fixed problem with the description not showing in rendering if the description was undefined. @sneridagh
- Hide complementary logo in mobile devices. @Tishasoumya-02
- Fixed highlight block ENTER, create a new block consistently. Update highlight block to 4.5.1. @sneridagh
- Fixed introduction block error on pressing ENTER. Update add-on to 1.2.0. @sneridagh
- Fix sticky menu cut off at the bottom on smaller screens. @iRohitSingh
- Fixed double navigation in cards that contains inner links in its body. @sneridagh
- Fixed rearrangement of files in drag-and-drop of folderish content. @Tishasoumya-02
- Sync RAC VLT version to use the Volto 19a21 one (1.14.1). @sneridagh
- Fix bug where markdown inline links in descriptions are rendered as a separate paragraph. [#751](https://github.com/kitconcept/volto-light-theme/pull/751)
- Use the CSS prop `--breadcrumbs-foregound` for breadcrumbs links as default, with `--link-foreground-color` as fallback. @danalvrz
- Fix header_actions results into undefined when deleting the target. @Tishasoumya-02 [#775](https://github.com/kitconcept/volto-light-theme/pull/775)
- Change footer colophon widget from Input to Richtext. @iFlameing
- Fixed accordion does not work with the "Order" tab. Use `@eea/volto-accordion-block` 12.0.0. @sneridagh
- Fixed issue with navigation items custom color not changing without the fat menu enabled. @TimoBroeskamp
- Fix mail icon appearing near share icon in engagement-section. @Tishasoumya-02 [#777](https://github.com/kitconcept/volto-light-theme/pull/777)
- Fix actions menu going undefined on intranet header. @Tishasoumya-02 [#778](https://github.com/kitconcept/volto-light-theme/pull/778)
- Fixed defaults in `Button` widgets. @iFlameing
- Update `volto-calendar-block` to 1.0.6. @sneridagh
- Make button anchor (a) (from a button if it's a navigation element for a11y purposes) has the same styling as a button. @sneridagh [#786](https://github.com/kitconcept/volto-light-theme/pull/786)
- See Volto [19.0.0-alpha.24](https://github.com/plone/volto/releases/tag/19.0.0-alpha.24) and [19.0.0-alpha.25](https://github.com/plone/volto/releases/tag/19.0.0-alpha.25). @sneridagh
- Fix social icons color in post-footer. @danalvrz
- Move the head title after the date in NewsView and EventView, making it consistent with the listing view. @iFlameing
- Fix color in language selector, and remove extra margin between Teaser and Button blocks. @danalvrz
- Fix hydration errors in mobile navigation. @Tishasoumya-02
- Fix image size grid-block in editmode. @TimoBroeskamp
- Fix mobile sticky menu not showing from 768 to 620px. @iFlameing
- Fix font size for control panel view headers. @danalvrz
- Fix undefined error when pressing enter in footer site colophon input. @iFlameing
- Improve styles for Export Import control panel & several color fixes. @danalvrz
- Fixed the font-color in the table block with h2 or h3 font-size. @TimoBroeskamp [#820](https://github.com/kitconcept/volto-light-theme/pull/820)
- Display footer links with an underline, remove gap between separate lines in footer colophon text and fixed richtext-editor combinations to work together. @TimoBroeskamp
- Fix navigation text color not loading on hard reload. @iFlameing
- Fix spacings for navigation items when using the Intranet header. @danalvrz
- Fix styles for text in colophon. @danalvrz
- Allow address in Footer to take all available space based on number of links columns. @danalvrz
- Added translation for the social media section in the footer. @jnptk
- Fix Footer aligned with content. @iRohitSingh [#838](https://github.com/kitconcept/volto-light-theme/pull/838)
- Fixed a bug that closed the Navigation when scrolling down with the scrollbar. @TimoBroeskamp
- Fixed underlined items in the controlpanel and the contents tab. @TimoBroeskamp
- Upgrade Volto 19a33. Upgrade `volto-calendar-block` 1.0.0a9. @sneridagh
- Remove the padding added by header-wrapper for search-wrapper and center the search. @Tishasoumya-02 [#846](https://github.com/kitconcept/volto-light-theme/pull/846)
- Fix Mobile layout of social media icons. @iRohitSingh [#852](https://github.com/kitconcept/volto-light-theme/pull/852)
- Fix social media icon color. @iRohitSingh [#854](https://github.com/kitconcept/volto-light-theme/pull/854)
- Fix loading of inherited site customization fields on error views. @davisagli
- Fixed not working combinations with the richtext-widget in the text-block and updated line-height of ToC block according to figma. @TimoBroeskamp
- Update Volto to 19a36. See https://github.com/plone/volto/releases/tag/19.0.0-alpha.36. @sneridagh
- Fix Search icon color changes when changing footer font color. @iRohitSingh [#850](https://github.com/kitconcept/volto-light-theme/pull/850)
- Fix customized ObjectListWidget to support the `schemaExtender` prop. @davisagli
- Upgrade playwright and latest Volto 19.1.0. @sneridagh [#873](https://github.com/kitconcept/volto-light-theme/pull/873)
- Fix last item of a listing with no pagination padding is broken. @iRohitSingh [#874](https://github.com/kitconcept/volto-light-theme/pull/874)
- Remove underline regression from Slider block Simple variation. @danalvrz
- refactor closing logic for fatnav to ignore all clicks on scrollbar. @jackahl [#834](https://github.com/kitconcept/volto-light-theme/pull/834)
- Fix icon in search. @iRohitSingh [#879](https://github.com/kitconcept/volto-light-theme/pull/879)
- Fix top margin for floated images when following an H2. @danalvrz
- Update use of clickable_profile_link. @Tishasoumya-02
- Fix grid Teaser title overflows. @iRohitSingh [#894](https://github.com/kitconcept/volto-light-theme/pull/894)
- Fix Link content type URL (external) in navigation being appended to the existing URL instead of replacing it. @iFlameing
- Fix advanced facet toggle not working in Search block. @iFlameing
- Fix loss of live data in Add mode & add unit test to useLiveData hook. @danalvrz
- Fix the changing width layout induced by simple slider variant. @Tishasoumya-02
- Fix regression in proxy object link. @Tishasoumya-02
- Fix spacing for blocks wrapper in News Items content types. @danalvrz
- Fix the external link icon respect the link foreground color. @iRohitSingh
- Remove HTML block. @iRohitSingh
- Remove duplicated margin in mobile screen for Heading block. @danalvrz
- Table fix CSS for layout <1440. @sneridagh
- Fix header actions overflowing on mobile. @jnptk
- Fix positioning of language selector on mobile. @jnptk

#### Internal

- Add css for NotFound Page. @Tishasoumya-02
- Updated volto-dsgvo-banner baseline to latest (3.x series). @sneridagh
- Normalize all remaining add-ons to be "alpha" versions exclusively for vlt8. @sneridagh
- Refactoring to TS some components. @sneridagh [#731](https://github.com/kitconcept/volto-light-theme/pull/731)
- Update to latest RAC to match the `@plone/components` one. @sneridagh
- Use forked Razzle. Update to use Volto 19a14. @sneridagh
- Add Cypress tests for Enter key behavior on focused blocks. @iRohitSingh
- New visual regression tests. @sneridagh
- Add missing pt_br translations. @humanaice [#804](https://github.com/kitconcept/volto-light-theme/pull/804)
- Update translation. @iFlameing
- Remove space after banner block when bg color is not white. @Tishasoumya-02 [#761](https://github.com/kitconcept/volto-light-theme/pull/761)
- Upgrade Volto 19 final. @sneridagh
- Update volto-dsgvo-banner to 4.0.0-alpha.2. @iFlameing
- Add missing Spanish translations. [#920](https://github.com/kitconcept/volto-light-theme/pull/920)
- Adjusted the container-width of the search to be layout width. @TimoBroeskamp
- Enforce the mandatory OVERRIDE header on shadowed components in CI (shadow-headers check).
- Update Banner Block to 1.2.1. @Tishasoumya-02
- Update dsgvo-banner to 4.0.0-alpha.3. @iRohitSingh
- Upgrade Volto to 19.3.0. @sneridagh
- Re-release of 8a20. @sneridagh
- Preparing for final release, use final versions in add-ons. @sneridagh
- Update Slider Block version 7.0.0a2. @Tishasoumya-02

#### Documentation

- Updated docs on how to release the packages. @sneridagh [#842](https://github.com/kitconcept/volto-light-theme/pull/842)
- Add a VLT Design System reference (tokens, composition, block catalog) and a machine-extracted visual block catalog generated from Storybook (`make design-catalog`), published in the Sphinx docs. @sneridagh



### Project

#### Feature

- Update docs on Card and Summary components and upgrade guide. @danalvrz
- Improve documentation on VLT Layout concepts. @danalvrz
- Update Highlight block version to 5.x in recommended list. @danalvrz
- Update version of Highlight block in recommended addons list. @danalvrz
- Add Storybook stories with variants and mock data for every VLT block, and make BlockWrapper reproduce the real content-area structure so themed bands and block widths render faithfully. @sneridagh [#919](https://github.com/kitconcept/volto-light-theme/pull/919)

#### Internal

- Added a CI workflow for checking the consistency of the mrs.developer.json versions and the recommendedAddons.json one. @sneridagh [#694](https://github.com/kitconcept/volto-light-theme/pull/694)
- Added CI job for checking if there's a `.only` in Cypress tests. @sneridagh [#697](https://github.com/kitconcept/volto-light-theme/pull/697)
- Moved check-recommended-addons check to a unit test. @sneridagh
- Re-release of 8a20. @sneridagh
- Sanitized the Docker buildcache key derived from `github.ref_name` so refs containing a slash (e.g. `feature/foo`) no longer fail `docker/build-push-action`. @ericof [#887](https://github.com/kitconcept/volto-light-theme/pull/887)
- Update GH actions in CI. @sneridagh
- Update lock file. @danalvrz
- Update setup-uv action for CI. @davisagli
- Update volto-dsgvo-banner to 4.0.0-alpha.2. @iFlameing
- Bump outdated GitHub Actions to their latest major versions: `actions/checkout` v6 -> v7, `actions/setup-node` v6 -> v7, `actions/cache` v5 -> v6, and `JarvusInnovations/background-action` v1 -> v2. @sneridagh [#915](https://github.com/kitconcept/volto-light-theme/pull/915)
- Enforce the mandatory OVERRIDE header on shadowed components in CI (shadow-headers check).
- Update Banner Block to 1.2.1. @Tishasoumya-02
- Update recommendedAddons.json. @sneridagh

#### Documentation

- Added documentation for acceptance, a11y, and visual regression tests. @sneridagh [#690](https://github.com/kitconcept/volto-light-theme/pull/690)
- Added several breaking change notices for VLT 8. @sneridagh [#693](https://github.com/kitconcept/volto-light-theme/pull/693)
- Added documentation for transfering the slider features to the add-on and the corresponding breaking change notice. @sneridagh [#694](https://github.com/kitconcept/volto-light-theme/pull/694)
- Improve the recommended addons paragraphs. @sneridagh
- Better install section. @sneridagh
- Refactored visual regressions tests documentation. @sneridagh
- Added section for the use case of creating new VRT. @sneridagh
- Updated docs on how to release the packages. @sneridagh [#842](https://github.com/kitconcept/volto-light-theme/pull/842)
- Added a how-to guide explaining how to swap structural components through the registry. @ericof [#904](https://github.com/kitconcept/volto-light-theme/pull/904)
- Add a "Color system" conceptual guide and expand the colors reference. @danalvrz
- Add a VLT Design System reference (tokens, composition, block catalog) plus a machine-extracted visual block catalog generated from Storybook (`make design-catalog`), published in the Sphinx docs. @sneridagh [#919](https://github.com/kitconcept/volto-light-theme/pull/919)


## 8.0.0a33 (2026-09-17)

### Backend

No significant changes.




### Frontend

#### Breaking

- Slider flag color styling has moved from Volto Light Theme to the `@kitconcept/volto-slider-block` add-on. @Tishasoumya-02

#### Feature

- Move tools & language selector into nav on mobile. @jnptk

#### Bugfix

- Fix header actions overflowing on mobile. @jnptk
- Fix positioning of language selector on mobile. @jnptk

#### Internal

- Preparing for final release, use final versions in add-ons. @sneridagh
- Update Slider Block version 7.0.0a2 @Tishasoumya-02



### Project


#### Internal

- Update recommendedAddons.json @sneridagh



## 8.0.0a32 (2026-09-10)

### Backend


#### New features:

- Add Heading block example to example page. @danalvrz


#### Internal:

- Adjust the Blocks example content: add missing block descriptions (banner, carousel, event calendar, logos), add banner variations, add grey background variants (carousel, event calendar, maps), add an OpenStreetMap example to the maps block, and remove an orphaned block from the event calendar page.



### Frontend

#### Feature

- Add missing placeholder image for person grid variation of a listing @iRohitSingh [#897](https://github.com/kitconcept/volto-light-theme/pull/897)
- Remove description block @iRohitSingh [#913](https://github.com/kitconcept/volto-light-theme/pull/913)
- Add Storybook stories for every VLT block, with variants and mock data @sneridagh
- Add a Playwright-based acceptance test setup under `frontend/acceptance` (backend reset fixture, login/content/accessibility utilities and a basic test suite), with Makefile targets and a CI workflow to run them. @sneridagh

#### Bugfix

- Fix regression in proxy object link @Tishasoumya-02
- Fix spacing for blocks wrapper in News Items content types. @danalvrz
- Fix the external link icon respect the link foreground color @iRohitSingh
- Remove HTML block @iRohitSingh
- Remove duplicated margin in mobile screen for Heading block. @danlavrz
- Table fix CSS for layout <1440 @sneridagh

#### Internal

- Add missing Spanish translations. [#920](https://github.com/kitconcept/volto-light-theme/pull/920)
- Adjusted the container-width of the search to be layout width. @TimoBroeskamp
- Enforce the mandatory OVERRIDE header on shadowed components in CI (shadow-headers check).
- Update Banner Block to 1.2.1 @Tishasoumya-02
- Update dsgvo-banner to 4.0.0-alpha.3 @iRohitSingh
- Upgrade Volto to 19.3.0. @sneridagh

#### Documentation

- Add a VLT Design System reference (tokens, composition, block catalog) and a machine-extracted visual block catalog generated from Storybook (`make design-catalog`), published in the Sphinx docs @sneridagh



### Project


#### Feature

- Add Storybook stories with variants and mock data for every VLT block, and make BlockWrapper reproduce the real content-area structure so themed bands and block widths render faithfully. @sneridagh [#919](https://github.com/kitconcept/volto-light-theme/pull/919)


#### Internal

- Bump outdated GitHub Actions to their latest major versions: `actions/checkout` v6 -> v7, `actions/setup-node` v6 -> v7, `actions/cache` v5 -> v6, and `JarvusInnovations/background-action` v1 -> v2. @sneridagh [#915](https://github.com/kitconcept/volto-light-theme/pull/915)
- Enforce the mandatory OVERRIDE header on shadowed components in CI (shadow-headers check).
- Update Banner Block to 1.2.1 @Tishasoumya-02


#### Documentation

- Add a VLT Design System reference (tokens, composition, block catalog) plus a machine-extracted visual block catalog generated from Storybook (`make design-catalog`), published in the Sphinx docs. @sneridagh [#919](https://github.com/kitconcept/volto-light-theme/pull/919)



## 8.0.0a31 (2026-07-16)

### Backend

No significant changes.




### Frontend

#### Feature

- Let projects choose the structural components (header, navigation, mobile navigation, footer, breadcrumbs, language selector, logo, search widget, and tags) through the registry, selecting each one via `config.settings.vlt.components` instead of shadowing. @ericof [#904](https://github.com/kitconcept/volto-light-theme/pull/904)
- Migrate the Image block size to a `size:noprefix` style field, resolving sizes via a `--media-size` CSS variable. @danalvrz
- Update Highlight block to 5.0.0-alpha.2. @danalvrz

#### Bugfix

- Update use of clickable_profile_link @Tishasoumya-02 [#update-use-of-clickable-profile-link](https://github.com/kitconcept/volto-light-theme/pull/update-use-of-clickable-profile-link)
- Fix grid Teaser title overflows @iRohitSingh [#894](https://github.com/kitconcept/volto-light-theme/pull/894)
- Fix Link content type URL(external) in navigation being appended to the existing URL instead of replacing it. @iFlameing
- Fix advanced facet toggle not working in Search block. @iFlameing
- Fix loss of live data in Add mode & add unit lest to useLiveData hook. @danalvrz
- Fix the changing width layout induced by simple slider variant @Tishasoumya-02

#### Internal

- Update volto-dsgvo-banner to 4.0.0-alpha.2. @iFlameing



### Project


#### Feature

- Update version of Highlight block in recommended addons list. @danalvrz


#### Internal

- Update volto-dsgvo-banner to 4.0.0-alpha.2. @iFlameing


#### Documentation

- Added a how-to guide explaining how to swap structural components through the registry. @ericof [#904](https://github.com/kitconcept/volto-light-theme/pull/904)



## 8.0.0a30 (2026-06-11)

### Backend

No significant changes.




### Frontend

#### Feature

- Add basic VLT styles for Form Block. @danalvrz
- Add link icon to Card component @Tishasoumya-02

#### Bugfix

- refactor closing logic for fatnav to ignore all clicks on scrollbar @jackahl [#834](https://github.com/kitconcept/volto-light-theme/pull/834)
- Fix icon in search @iRohitSingh [#879](https://github.com/kitconcept/volto-light-theme/pull/879)
- Fix top margin for floated images when following an H2. @danlavrz



### Project


#### Internal

- Sanitized the Docker buildcache key derived from `github.ref_name` so refs containing a slash (e.g. `feature/foo`) no longer fail `docker/build-push-action`. @ericof [#887](https://github.com/kitconcept/volto-light-theme/pull/887)



## 8.0.0a29 (2026-06-09)

### Backend


#### Internal:

- Fix Python version used in CI. @davisagli
- Upgrade Plone 6.2.0 final. @sneridagh



### Frontend

#### Breaking

- Footer: Removed the "Follow us" literal above the social icons. @iRohitSingh [#838](https://github.com/kitconcept/volto-light-theme/pull/838)

#### Feature

- Provide proper image sizes to the `Image` component. @davisagli @sneridagh [#664](https://github.com/kitconcept/volto-light-theme/pull/664)
- Translate the package to the languages provided by Polyglot project @erral
- Unify css and alignment/width data handling for floating image, map and video blocks. @TimoBroeskamp @danalvrz
- Update Highlight block version to 5.x. @danalvrz
- Update de translation from Polyglot @erral
- Update es translation from Polyglot @erral
- Update eu translation from Polyglot @erral

#### Bugfix

- Fix Footer aligned with content @iRohitSingh [#838](https://github.com/kitconcept/volto-light-theme/pull/838)
- Upgrade playwright and latest Volto 19.1.0 @sneridagh [#873](https://github.com/kitconcept/volto-light-theme/pull/873)
- Fix last item of a listing with no pagination padding is broken @iRohitSingh [#874](https://github.com/kitconcept/volto-light-theme/pull/874)
- Remove underline regression from Slider block Simple variation. @danalvrz

#### Internal

- Upgrade Volto 19 final. @sneridagh



### Project


#### Feature

- Update Highlight block version to 5.x in recommended list. @danalvrz


#### Internal

- Update GH actions in CI. @sneridagh
- Update lock file. @danalvrz
- Update setup-uv action for CI. @davisagli


#### Documentation

- Add a "Color system" conceptual guide and expand the colors reference. @danalvrz



## 8.0.0a28 (2026-05-15)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix Search icon color changes when changing footer font color @iRohitSingh [#850](https://github.com/kitconcept/volto-light-theme/pull/850)
- Fix customized ObjectListWidget to support the `schemaExtender` prop. @davisagli



### Project

No significant changes.




## 8.0.0a27 (2026-05-12)

### Backend


#### Bug fixes:

- Fix edge cases when adding site customization fields to error responses. @davisagli



### Frontend

No significant changes.


### Project

No significant changes.




## 8.0.0a26 (2026-05-12)

### Backend


#### Bug fixes:

- Include site customization fields in error responses. @davisagli



### Frontend

#### Bugfix

- Fix Mobile layout of social media icons @iRohitSingh [#852](https://github.com/kitconcept/volto-light-theme/pull/852)
- Fix social media icon color @iRohitSingh [#854](https://github.com/kitconcept/volto-light-theme/pull/854)
- Fix loading of inherited site customization fields on error views. @davisagli
- Fixed not working combinations with the richtext-widget in the text-block and updated line-height of ToC block according to figma. @TimoBroeskamp
- Update Volto to 19a36.
  See https://github.com/plone/volto/releases/tag/19.0.0-alpha.36 @sneridagh



### Project

No significant changes.




## 8.0.0a25 (2026-05-06)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix Footer aligned with content @iRohitSingh [#838](https://github.com/kitconcept/volto-light-theme/pull/838)
- Fixed a bug that closed the Navigation when scrolling down with the scrollbar. @ TimoBroeskamp
- Fixed underlined items in the controlpanel and the contents tab. @TimoBroeskamp
- Upgrade Volto 19a33.
  Upgrade `volto-calendar-block` 1.0.0a9
  https://github.com/plone/volto/releases/tag/19.0.0-alpha.33 @sneridagh



### Project

No significant changes.




## 8.0.0a24 (2026-04-30)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Remove the padding added by header-wrapper for search-wrapper and center ther search. @Tishasoumya-02 [#846](https://github.com/kitconcept/volto-light-theme/pull/846)



### Project

No significant changes.




## 8.0.0a23 (2026-04-29)

### Backend

No significant changes.




### Frontend

#### Breaking

- Upgrade to Volto 19a31.
  Forces `react-aria-components` from the catalog in Volto so projects using it have to be updated to at least this Volto version. @sneridagh



### Project

No significant changes.




## 8.0.0a22 (2026-04-29)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Added translation for the social media section in the footer. @jnptk

#### Documentation

- Updated docs on how to release the packages. @sneridagh [#842](https://github.com/kitconcept/volto-light-theme/pull/842)



### Project


#### Documentation

- Updated docs on how to release the packages. @sneridagh [#842](https://github.com/kitconcept/volto-light-theme/pull/842)



## 8.0.0a21 (2026-04-22)

### Backend


#### Internal:

- Re-release of 8a20. @sneridagh



### Frontend

#### Internal

- Re-release of 8a20. @sneridagh



### Project


#### Internal

- Re-release of 8a20. @sneridagh



## 8.0.0a20 (2026-04-21)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Allow address in Footer to take all available space based on number of links columns. @danalvrz



### Project

No significant changes.




## 8.0.0a19 (2026-04-17)

### Backend


#### New features:

- Add default colophon text. @danalvrz



### Frontend

#### Breaking

- Improve Card component link handling by using a CSS stretched-link pattern & other minor style fixes for consistency. Breaking: custom `Summary` components must now accept and use the `LinkToItem` prop; category labels changed from heading tags to `<ul>` elements. See the upgrade guide for migration steps. @danalvrz

#### Bugfix

- Fixed the font-color in the table block with h2 or h3 font-size. @TimoBroeskamp [#820](https://github.com/kitconcept/volto-light-theme/pull/820)
- + display footer links with an underline, remove gap between seperate lines in footer colophon text and fixed richtext-editor combinations to work together. @TimoBroeskamp
- Fix navigation text color not loading on hard reload. @iFlameing
- Fix spacings for navigation items when using the Intranet header. @danlavrz
- Fix styles for text in colophon. @danalvrz



### Project


#### Feature

- Update docs on Card and Summary components and upgrade guide. @danalvrz



## 8.0.0a18 (2026-03-14)

### Backend


#### Internal:

- Fix css of External link icon indicator for teaser and grid-teaser @iRohitSingh [#797](https://github.com/kitconcept/volto-light-theme/issues/797)



### Frontend

#### Feature

- Improve layout for full-width blocks when in Edit mode. @danalvrz

#### Bugfix

- Fix font size for control panel view headers. @danalvrz [#fixControlPanelFontSize](https://github.com/kitconcept/volto-light-theme/pull/fixControlPanelFontSize)
- Fix css of External link icon indicator for teaser and grid-teaser @iRohitSingh [#797](https://github.com/kitconcept/volto-light-theme/pull/797)
- Fix undefined error when pressing enter in footer site colophon input. @iFlameing
- Improve styles for Export Import control panel & several color fixes. @danalvrz



### Project

No significant changes.




## 8.0.0a17 (2026-03-03)

### Backend


#### Bug fixes:

- Move primary_foreground_color value to header_foreground @iFlameing


#### Internal:

- Add missing pt_br translations. [#804](https://github.com/kitconcept/volto-light-theme/issues/804)
- Updated to use Plone 6.1.4. @sneridagh



### Frontend

#### Feature

- Improve styles for search results page. @danalvrz
- Updated several add-ons, for more information:

  https://github.com/kitconcept/volto-calendar-block/releases/tag/1.0.0-alpha.7
  https://github.com/kitconcept/volto-button-block/releases/tag/5.0.0-alpha.1
  https://github.com/kitconcept/volto-logos-block/releases/tag/4.0.0-alpha.1
  https://github.com/kitconcept/volto-iframe-block/releases/tag/2.4.0
  https://github.com/kitconcept/volto-introduction-block/releases/tag/1.4.0
  https://github.com/kitconcept/volto-carousel-block/releases/tag/3.0.0-alpha.1
  https://github.com/kitconcept/volto-slider-block/releases/tag/7.0.0-alpha.1

#### Bugfix

- Fix color in language selector, and remove extra margin between Teaser and Button blocks. @danalvrz
- Fix hydration errors in mobile navigation. @Tishasoumya-02
- Fix image size grid-block in editmode. @TimoBroeskamp
- Fix mobile sticky menu not showing from 768 to 620px. @iFlameing

#### Internal

- Add missing pt_br translations. @humanaice [#804](https://github.com/kitconcept/volto-light-theme/pull/804)
- Update translation. @iFlameing



### Project


#### Feature

- Improve documentation on VLT Layout concepts. @danalvrz



## 8.0.0a16 (2026-02-16)

### Backend


#### Internal:

- Update Banner Block Example Content @Tishasoumya-02



### Frontend

#### Feature

- Show only two letters of the native language name @iRohitSingh [#785](https://github.com/kitconcept/volto-light-theme/pull/785), [#795](https://github.com/kitconcept/volto-light-theme/pull/795)

#### Bugfix

- See https://github.com/plone/volto/releases/tag/19.0.0-alpha.24
  https://github.com/plone/volto/releases/tag/19.0.0-alpha.25 @sneridagh [#volto19a24](https://github.com/kitconcept/volto-light-theme/pull/volto19a24)
- Fix social icons color in post-footer. @danalvrz
- Move the head title after the date in NewsView and EventView, making it consistent with the listing view. @iFlameing

#### Internal

- Remove space after banner block when bg color is not white @Tishasoumya-02 [#761](https://github.com/kitconcept/volto-light-theme/pull/761)



### Project

No significant changes.




## 8.0.0a15 (2026-02-06)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Make button anchor (a) (from a button if it's a navigation element for a11y purposes) has the same styling as a button. @sneridagh [#786](https://github.com/kitconcept/volto-light-theme/pull/786)



### Project

No significant changes.




## 8.0.0a14 (2026-02-05)

### Backend


#### New features:

- Add a boolean field to enable or disable the mobile sticky menu. @iFlameing



### Frontend

#### Feature

- Create Introduction block on pressing Enter instead of default text block @iRohitSingh [#780](https://github.com/kitconcept/volto-light-theme/pull/780)
- Add sticky menu in mobile view. @iFlameing

#### Bugfix

- Fix mail icon appearing near share icon in engagement-section @Tishasoumya-02 [#777](https://github.com/kitconcept/volto-light-theme/pull/777)
- Fix actions menu going undefined on intranet header @Tishasoumya-02 [#778](https://github.com/kitconcept/volto-light-theme/pull/778)
- Fixed defaults in `Button` widgets. @iFlameing
- Update `volto-calendar-block` to 1.0.6. @sneridagh



### Project


#### Documentation

- Added section for the use case of creating new VRT. @sneridagh



## 8.0.0a13 (2026-01-26)

### Backend


#### Bug fixes:

- Change footer colophon widget from Input to Richtext. @iFlameing



### Frontend

#### Feature

- Remove the black overlay when no caption for images in grid @Tishasoumya-02 [#767](https://github.com/kitconcept/volto-light-theme/pull/767)
- Add mail-icon next to mailto links @Tishasoumya-02 [#774](https://github.com/kitconcept/volto-light-theme/pull/774)
- Add slot for listing disclaimers in ListingBody component. @danalvrz
- Add soft_max_length warnings for text/textarea widget @Tishasoumya-02
- Hide profile links based on intranet controlpanel settings. @iFlameing

#### Bugfix

- Fix header_actions results into undefined when deleting the target @Tishasoumya-02 [#775](https://github.com/kitconcept/volto-light-theme/pull/775)
- Change footer colophon widget from Input to Richtext. @iFlameing
- Fixed accordion does not work with the "Order" tab. Use `@eea/volto-accordion-block` 12.0.0. @sneridagh
- Fixed issue with navigation items custom color not changing without the fat menu enabled. @TimoBroeskamp

#### Internal

- New visual regression tests. @sneridagh



### Project


#### Documentation

- Refactored visual regressions tests documentation. @sneridagh



## 8.0.0a12 (2026-01-15)

### Backend

No significant changes.




### Frontend

#### Bugfix

- - fix bug where markdown inline links in descriptions are rendered as a separate paragraph [#751](https://github.com/kitconcept/volto-light-theme/pull/751)
- Use the CSS prop --breadcrumbs-foregound for breadcrumbs links as default, with --link-foreground-color as fallback. @danalvrz



### Project

No significant changes.




## 8.0.0a11 (2026-01-14)

### Backend

No significant changes.




### Frontend

#### Internal

- Sync RAC VLT version to use the Volto 19a21 one (1.14.1) @sneridagh



### Project

No significant changes.




## 8.0.0a10 (2026-01-14)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix sticky menu cut off at the bottom on smaller screens @iRohitSingh
- Fixed double navigation in cards that contains inner links in its body. @sneridagh
- Fixed rearrangement of files in drag-and-drop of folderish content. @Tishasoumya-02

#### Internal

- Add Cypress tests for Enter key behavior on focused blocks @iRohitSingh



### Project

No significant changes.




## 8.0.0a9 (2025-12-08)

### Backend

No significant changes.




### Frontend

#### Feature

- Add volto-calendar-block @iRohitSingh
- Added cross language support for blocks chooser search @Tishasoumya-02 [#7657](https://github.com/plone/volto/issues/7657)
  Added support for selecting Path and Depth in the Listing Block’s Location criteria using the ObjectBrowserWidget and NumberWidget. @iFlameing @giuliaghisini [#7661](https://github.com/plone/volto/issues/7661)
  Added feature of drag and drop files in folder contents. @Tishasoumya-02
  (Update to Volto 19a9) @sneridagh

#### Bugfix

- Fixed highlight block ENTER, create a new block consistently. Update highlight block to 4.5.1. @sneridagh
- Fixed introduction block error on pressing ENTER. Update add-on to 1.2.0. @sneridagh



### Project

No significant changes.




## 8.0.0a8 (2025-12-01)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Improve block model 3 support across views. Fixed nasty BDandD console error. @sneridagh [#740](https://github.com/kitconcept/volto-light-theme/pull/740)
- Fixed problem with the description not showing in rendering if the description was undefined. @sneridagh
- Hide complementary logo in mobile devices @Tishasoumya-02



### Project

No significant changes.




## 8.0.0a7 (2025-11-24)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix css of unauthorized Page @iRohitSingh [#unauthorizedpageCss](https://github.com/kitconcept/volto-light-theme/pull/unauthorizedpageCss)
- Fixed Accordion arrow/buttons no longer shrink when the title text becomes too long. @jnptk

#### Internal

- Refactoring to TS some components. @sneridagh [#731](https://github.com/kitconcept/volto-light-theme/pull/731)
- Update to latest RAC to match the @plone/components one. @sneridagh
- Use forked Razzle. Update to use Volto 19a14. @sneridagh



### Project


#### Internal

- Moved check-recommended-addons check to a unit test. @sneridagh



## 8.0.0a6 (2025-11-13)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Missing @kitconcept/volto-bm3-compat as dep. @sneridagh [#726](https://github.com/kitconcept/volto-light-theme/pull/726)



### Project

No significant changes.




## 8.0.0a5 (2025-11-11)

### Backend


#### New features:

- Move to native namespaces. @sneridagh



### Frontend

#### Feature

- Registry color definitions support for ColorSwatch widget. @sneridagh [#723](https://github.com/kitconcept/volto-light-theme/pull/723)

#### Bugfix

- Fixes text in the sticky menu if the text was long enough to wrap. @jnptk [#691](https://github.com/kitconcept/volto-light-theme/pull/691)
- Identify intranet header with a className in `header header-intranet` div. @sneridagh

#### Internal

- Normalize all remaining add-ons to be "alpha" versions exclusively for vlt8. @sneridagh



### Project

No significant changes.




## 8.0.0a4 (2025-11-05)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fixed slider config, in case slider is not present. @sneridagh

#### Internal

- Updated volto-dsgvo-banner baseline to latest (3.x series). @sneridagh



### Project


#### Documentation

- Better install section. @sneridagh



## 8.0.0a3 (2025-11-04)

### Backend

No significant changes.




### Frontend

#### Feature

- Recoverable Block Error Boundaries. @sneridagh [#708](https://github.com/kitconcept/volto-light-theme/pull/708)
- Update `Buttons` widget to the one proposed for the Volto PR: #7555 @sneridagh

#### Bugfix

-  [#705](https://github.com/kitconcept/volto-light-theme/pull/705)
- Fix Teaser Blocks for Person type email spacing in 4 columns gridBlock @Tishasoumya-02

#### Internal

- Add css for NotFound Page @Tishasoumya-02



### Project

No significant changes.




## 8.0.0a2 (2025-10-29)

### Backend

No significant changes.




### Frontend

#### Feature

- Refactor `volto-button-block`, transfer all the customizations to the block. @sneridagh [#697](https://github.com/kitconcept/volto-light-theme/pull/697)
- Refactor `volto-separator-block`, transfer all the customizations to the block. @sneridagh [#698](https://github.com/kitconcept/volto-light-theme/pull/698)



### Project


#### Internal

- Added CI job for checking if there's a `.only` in Cypress tests. @sneridagh [#697](https://github.com/kitconcept/volto-light-theme/pull/697)


#### Documentation

- Improve the recommended addons paragraphs. @sneridagh



## 8.0.0a1 (2025-10-27)

### Backend


#### Internal:

- gitignore mxdev control files. @sneridagh [#694](https://github.com/kitconcept/volto-light-theme/issues/694)



### Frontend

#### Breaking

- Transfer all custom code related to slider to the add-on. @sneridagh [#694](https://github.com/kitconcept/volto-light-theme/pull/694)



### Project


#### Internal

- Added a CI workflow for checking the consistency of the mrs.developer.json versions and the recommendedAddons.json one. @sneridagh [#694](https://github.com/kitconcept/volto-light-theme/pull/694)


#### Documentation

- Added documentation for transfering the slider features to the add-on and the corresponding breaking change notice. @sneridagh [#694](https://github.com/kitconcept/volto-light-theme/pull/694)



## 8.0.0a0 (2025-10-24)

### Backend


#### Internal:

- Fixed example content for internal link because the exported data was incorrect. @sneridagh [#693](https://github.com/kitconcept/volto-light-theme/issues/693)



### Frontend

#### Breaking

- Use Volto 19a9. @sneridagh
  Use `@plone/components` 4.0.0 alpha.
  Recommended add-ons are not included by default as `peerDependencies`.

  Breaking change: Please, check the [upgrade guide](https://volto-light-theme.readthedocs.io/how-to-guides/upgrade-guide.html) for more information. [#693](https://github.com/kitconcept/volto-light-theme/pull/693)

#### Feature

- To reduce the size of the main VLT repository, snapshots for visual regression testing are now stored in a separate repository (kitconcept/vlt-visual-regression). @sneridagh [#690](https://github.com/kitconcept/volto-light-theme/pull/690)



### Project


#### Documentation

- Added documentation for acceptance, a11y, and visual regression tests. @sneridagh [#690](https://github.com/kitconcept/volto-light-theme/pull/690)
- Added several breaking change notices for VLT 8. @sneridagh [#693](https://github.com/kitconcept/volto-light-theme/pull/693)



## 7.3.1 (2025-10-08)

### Backend


#### Internal:

- Pin correctly plonegovbr.socialmedia>=2.0.0a10. @sneridagh



### Frontend

#### Bugfix

- Several fixes. Update to use Volto 18.28.0. @sneridagh



### Project

No significant changes.




## 7.3.0 (2025-10-07)

### Backend


#### Bug fixes:

- Update socialmedia add-on to 2.0.0a10, Plone 6.1.3 and Volto to 18.27.3. @sneridagh


#### Internal:

- Replace "head title" with "kicker" in example content. @davisagli



### Frontend

#### Bugfix

- Pass down items to `Card` component, so it can pass it down to `UniversalLink`. @sneridagh [#684](https://github.com/kitconcept/volto-light-theme/pull/684)
- Added addressable classNames to FileSummary headline. @sneridagh [#686](https://github.com/kitconcept/volto-light-theme/pull/686)
- Update socialmedia add-on to 2.0.0a10 and Volto to 18.27.3. @sneridagh

#### Internal

- Replace "head title" with "kicker" in example content. @davisagli



### Project


#### Internal

- Split core blocks acceptance tests. @sneridagh



## 7.2.0 (2025-10-01)

### Backend

No significant changes.




### Frontend

#### Feature

- Added smartTextRenderer helper for rendering markdown formatted links in plain text. @sneridagh [#679.1](https://github.com/kitconcept/volto-light-theme/pull/679.1)
- Link support in descriptions in summaries via a custom mardown parser (smartText). @sneridagh [#679.2](https://github.com/kitconcept/volto-light-theme/pull/679.2)

#### Bugfix

- Fixed icons and spacing in calendar event range widget. @sneridagh [#680](https://github.com/kitconcept/volto-light-theme/pull/680)
- Added card img 100% width for account for small images. @sneridagh [#681](https://github.com/kitconcept/volto-light-theme/pull/681)
- Fixed regression for contained teasers applying a margin only meant for contained ones. @sneridagh [#683](https://github.com/kitconcept/volto-light-theme/pull/683)



### Project


#### Feature

- Started using Cypress 15 because the visual regression tests were failing with latest Firefox. @sneridagh [#681](https://github.com/kitconcept/volto-light-theme/pull/681)



## 7.1.0 (2025-09-29)

### Backend


#### New features:

- Add Basque translation @erral [#675](https://github.com/kitconcept/volto-light-theme/issues/675)



### Frontend

#### Feature

- Add Basque translation @erral [#675](https://github.com/kitconcept/volto-light-theme/pull/675)

#### Bugfix

- Fix use Sass interpolation for CSS variable fallbacks @iRohitSingh [#673](https://github.com/kitconcept/volto-light-theme/pull/673)
- Fix vertical spacing for first block in case that there is a change of color from default. @sneridagh [#676](https://github.com/kitconcept/volto-light-theme/pull/676)
- Don't show parent tags when adding the child. @iFlameing

#### Internal

- Fix cypress test for calendar block. @iFlameing [#calendar-cypress](https://github.com/kitconcept/volto-light-theme/pull/calendar-cypress)
- Misc bugfixes. Upgrade to Volto 18.27.2. @sneridagh



### Project

No significant changes.




## 7.0.0 (2025-09-25)

### Backend

#### Breaking

- We renamed this three fields in the `kitconcept.footer` behavior. @sneridagh
  `footer_main_logo_inversed` => `footer_logo`
  `footer_logo` => `post_footer_logo`
  `footer_logo_link` => `post_footer_logo_link`
  NOTE: This behavior is not used by default in VLT and it's only used and supported in kitconcept distributions.

#### Feature

- Add missing German translations @danalvrz [#648](https://github.com/kitconcept/volto-light-theme/issues/648)
- Update pt_BR translations. @ericof
- Update carousel block version, example content and cypress @iRohitSingh [#616](https://github.com/kitconcept/volto-light-theme/issues/616)
- Add Spanish translation [@macagua] [#597](https://github.com/kitconcept/volto-light-theme/issues/597)
- Added `footer_main_logo_inversed` image field to kitconcept.footer behavior. This adds support for setting an inversed color main logo that will appear at the top of the footer address. @sneridagh [#600](https://github.com/kitconcept/volto-light-theme/issues/600)
- Reintroduce an improved `Anontools` using `portal_actions`. @sneridagh [#581](https://github.com/kitconcept/volto-light-theme/issues/581)
- Update pt_BR translation. @ericof
- Added customizable colophon footer behavior field `footer_colophon_text`. @sneridagh

#### Bugfix

- Add missing German translation in footer settings. @danalvrz

#### Internal

- Fix A11y headlines Unique headings in example content @iRohitSingh [#661](https://github.com/kitconcept/volto-light-theme/issues/661)
- Re-release a3 due to a release process problem. @sneridagh
- Update example content of grid listing @iRohitSingh [#636](https://github.com/kitconcept/volto-light-theme/issues/636)
- Add Simple Side slider block variation example content @Tishasoumya-02 [#SliderVariationExample](https://github.com/kitconcept/volto-light-theme/issues/SliderVariationExample)
- Revert the example content of slider block. @iFlameing [#623](https://github.com/kitconcept/volto-light-theme/issues/623)
- Add slider variant example content. @Tishasoumya-02 [#slidervariantexample](https://github.com/kitconcept/volto-light-theme/issues/slidervariantexample)
- Add example content for Event Calendar block @iFlameing [#591](https://github.com/kitconcept/volto-light-theme/issues/591)
- Add example content of missing blocks @iRohitSingh
- Update social media to latest to fix Redux complaining. @sneridagh

#### Documentation

No significant changes.


### Frontend

#### Breaking

- Change image caption title from `<h2>` to `<strong>` to improve accessibilty. [#415](https://github.com/kitconcept/volto-light-theme/pull/415)
- Move the `ConfigInjector` code to k.intranet. @sneridagh [#629](https://github.com/kitconcept/volto-light-theme/pull/629)
- By default, the Person images for teasers and listings are rounded (1:1).
  Added a body tag classname to change them to be squared and 4/5 aspect ratio. @sneridagh
- We renamed this three fields in the `kitconcept.footer` behavior. @sneridagh
  `footer_main_logo_inversed` => `footer_logo`
  `footer_logo` => `post_footer_logo`
  `footer_logo_link` => `post_footer_logo_link`
- The `Body` Teaser component has been shadowed, including the `placeholder` in case that the Teaser is empty. @sneridagh
  See [the upgrade guide](https://volto-light-theme.readthedocs.io/how-to-guides/upgrade-guide.html) for more information. [#555](https://github.com/kitconcept/volto-light-theme/pull/555)

#### Feature

- Make it possible for custom Summary components to disable being linked. @davisagli
- Add Refresh Content button for slider block and cypress test for the same @Tishasoumya-02
- Add missing German translations @danalvrz [#648](https://github.com/kitconcept/volto-light-theme/pull/648)
- Update pt_BR translations. @ericof
- Fixed missing person grid listing with correct styles. @sneridagh
- Added  Simple Side Slider Variation @Tishasoumya-02 [#sliderVariation](https://github.com/kitconcept/volto-light-theme/pull/sliderVariation)
- Add styles for RSS block (note: full functionality requires RSS addon and templates available in kitconcept.intranet). @danalvrz
- Added Slider Variations @Tishasoumya-02
- Add query support in eventCalendar Block. @iFlameing [#609](https://github.com/kitconcept/volto-light-theme/pull/609)
- Added support for the blocks configuration TTW behavior. @sneridagh [#614](https://github.com/kitconcept/volto-light-theme/pull/614)
- Update carousel block version, example content and cypress @iRohitSingh [#616](https://github.com/kitconcept/volto-light-theme/pull/616)
- Added block model v3 as opt-in. @sneridagh [#532](https://github.com/kitconcept/volto-light-theme/pull/532)
- Update Spanish translation [@macagua] [#596](https://github.com/kitconcept/volto-light-theme/pull/596)
- Add Event calendar block @iFlameing. [#591](https://github.com/kitconcept/volto-light-theme/pull/591)
- Added `footer_main_logo_inversed` image field to kitconcept.footer behavior. This adds support for setting an inversed color main logo that will appear at the top of the footer address. @sneridagh [#600](https://github.com/kitconcept/volto-light-theme/pull/600)
- Reintroduce an improved `Anontools` using `portal_actions`. @sneridagh [#581](https://github.com/kitconcept/volto-light-theme/pull/581)
- Update pt_BR translation. @ericof
- Add support for Person content type in teasers, teasers in grids and listings. @sneridagh [#555](https://github.com/kitconcept/volto-light-theme/pull/555)
- Added string interpolation {searchTerm} in the custom searchURL in intranet header search widget. @sneridagh

#### Bugfix

- Ensure the Refresh Content button correctly loads the preview image when using preview_image_link for Slider block. @iFlameing
- Last german literal fix: ALT-Text. @sneridagh
- Enable add block button in accordion block @iRohitSingh [#668](https://github.com/kitconcept/volto-light-theme/pull/668)
- Safely check for `voltolighttheme.theme` behavior on Theming component. @ericof [#671](https://github.com/kitconcept/volto-light-theme/pull/671)
- Fix styles for person listing in Search block grid variation. @danalvrz
- Fix styles for H3 headings in slate grids. @danalvrz
- Fix slider button - Improve button mixing for RAC buttons. @sneridagh [#663](https://github.com/kitconcept/volto-light-theme/pull/663)
- Fix cursor not changing on hover over ICS-Download @iRohitSingh [#659](https://github.com/kitconcept/volto-light-theme/pull/659)
- Fixed theming colors injection on add/edit view. @sneridagh [#660](https://github.com/kitconcept/volto-light-theme/pull/660)
- use listing block headline for aria label of block pagination if available @jackahl [#639](https://github.com/kitconcept/volto-light-theme/pull/639)
- Add German translation of slider variant "simple" @iRohitSingh [#651](https://github.com/kitconcept/volto-light-theme/pull/651)
- Change slider block "Flag align" default translation to "Align" and add German translation. @Tishasoumya-02
- Fix stickyMenu visibility so that it is hidden on non-content routes. @Tishasoumya-02 [#642](https://github.com/kitconcept/volto-light-theme/pull/642)
- Fix person description text overflow in grid listing and teaser blocks @iRohitSingh [#645](https://github.com/kitconcept/volto-light-theme/pull/645)
- Change the icon for eventCalendar block from description to calendar svg. @iFlameing
- Fix alignment bug in simple slider variant @Tishasoumya-02
- Fix grid listing pagination for grid columns 3 & 4. @iRohitSingh [#640](https://github.com/kitconcept/volto-light-theme/pull/640)
- Fixed grid person teaser in edit mode. @sneridagh
- Fix css for cross button on hover @Tishasoumya-02
- Remove arrows and fix the background and text colors for slider simple variant @Tishasoumya-02
- Fix teaser regression in accordion due to semantic UI title classname leak @iRohitSingh [#634](https://github.com/kitconcept/volto-light-theme/pull/634)
- Fix Grid listing variant List with Image not showing columns 3 & 4 properly @iRohitSingh [#636](https://github.com/kitconcept/volto-light-theme/pull/636)
- Fix download link on File content-type if the file has no filename. [@jnptk]
- Fixed bug in person teaser standalone centering. @sneridagh
- fix the margin-bottom and arrows for simple slider in mobile view @Tishasoumya-02
- Fixed squared/rounded person image in search block. @sneridagh
- Fix navigation menu misalignment in Intranet mobile view @iRohitSingh [#627](https://github.com/kitconcept/volto-light-theme/pull/627)
- Fix alt tag fallback in IconLinkList @iRohitSingh [#621](https://github.com/kitconcept/volto-light-theme/pull/621)
- Fix the listing body width in grid listing variation. @iFlameing [#618](https://github.com/kitconcept/volto-light-theme/pull/618)
- Fixed missing hide_description prop in the Summary component within
  TeaserDefaultBodyTemplate and add cypress test for carousel block @iRohitSingh [#610](https://github.com/kitconcept/volto-light-theme/pull/610)
- Fix the layout of eventCalendar block. @iFlameing [#612](https://github.com/kitconcept/volto-light-theme/pull/612)
- Fix extra request in edit mode of event calendar block. @iFlameing [#613](https://github.com/kitconcept/volto-light-theme/pull/613)
- Fix extra request in view mode of event calendar block. @iFlameing [#615](https://github.com/kitconcept/volto-light-theme/pull/615)
- Fixed the use case where the sticky menu item is allowed to not have link. @sneridagh
- Fix margins for narrow centered image block on mobile. @danalvrz [#587](https://github.com/kitconcept/volto-light-theme/pull/587)
- Show date for news item on mobile and display kicker first. @danalvrz [#589](https://github.com/kitconcept/volto-light-theme/pull/589)
- Fix sticky menu background color problems @iRohitSingh [#594](https://github.com/kitconcept/volto-light-theme/pull/594)
- Fixed default `selectedItemAttrs` for Teaser to include Person specific attributes. @sneridagh
- Fix sticky menu precedence in z-index with the fat menu. @sneridagh [#582](https://github.com/kitconcept/volto-light-theme/pull/582)
- Fixed listing in grids variations to match the standalone ones (except Grid). @sneridagh [#582](https://github.com/kitconcept/volto-light-theme/pull/582)
- Fixed Person CSS in Search block. @sneridagh [#584](https://github.com/kitconcept/volto-light-theme/pull/584)
- Do not show sticky menu in add view. @sneridagh
- Fix aspect ratio for images in file grid teaser block @iRohitSingh
- Fixed position of sticky menu for small screens. @sneridagh
- Fixed Person Teaser top variant. Added Storybook. @sneridagh
- Fixed Teaser styling @sneridagh [#573](https://github.com/kitconcept/volto-light-theme/pull/573)
- Fix duplicated pagination on mobile. @danalvrz [#558](https://github.com/kitconcept/volto-light-theme/pull/558)
- Fixed summaries on Events and News Items. @sneridagh [#567](https://github.com/kitconcept/volto-light-theme/pull/567)
- Update volto-carousel-block, fixed adaptation needed for the latest VLT changes. @sneridagh

#### Internal

- Fix A11y headlines Unique headings in example content @iRohitSingh [#661](https://github.com/kitconcept/volto-light-theme/pull/661)
- Re-release a3 due to a release process problem. @sneridagh
- Fix Logos SVG size issue. @Tishasoumya-02
- Revert the new slider variation. @iFlameing [#623](https://github.com/kitconcept/volto-light-theme/pull/623)
- Add cypress test for sort_on, sort_order for eventCalendar block. @iFlameing [#619](https://github.com/kitconcept/volto-light-theme/pull/619)
- Fix alt tag fallback to title if srcAlt is missing in IconLinkList @iRohitSingh [#620](https://github.com/kitconcept/volto-light-theme/pull/620)
- Use volto-dsgvo-banner 2.5.1 @sneridagh
- Update to latests versions of supported add-ons (as peerDeps). @sneridagh
- Improve listing template of Listing, Search and Grid block with Card Component. @iFlameing [#601](https://github.com/kitconcept/volto-light-theme/pull/601)
- Add acceptance test for Grid block(Image and Listing). @iFlameing [#595](https://github.com/kitconcept/volto-light-theme/pull/595)
- Added visual regression tests for Storybook stories. @sneridagh [#576](https://github.com/kitconcept/volto-light-theme/pull/576)
- Upgrade to Volto 18.23.0 @sneridagh
- Use `vitest` for unit tests. @sneridagh
- Fix aspect ratio for images in file teaser block @iRohitSingh
- Update social media to latest to fix Redux complaining. @sneridagh
- Added some of the Volto's Cypress tests. @sneridagh [#540](https://github.com/kitconcept/volto-light-theme/pull/540)

#### Documentation

No significant changes.


### Project

#### Breaking

No significant changes.

#### Feature

No significant changes.

#### Bugfix

- Improved Visual Regression tests. @sneridagh
  Split the Storybook ones into their own config.
  Improve naming for GHA UI. [#584](https://github.com/kitconcept/volto-light-theme/pull/584)
- Force Firefox 140 (until we are able to update Cypress). @ericof

#### Internal

- Better Storybook support, unique reusable build as an artifact. @sneridagh
- Added visual regression tests for Storybook stories. @sneridagh [#576](https://github.com/kitconcept/volto-light-theme/pull/576)
- Fix acceptance test commands. @davisagli
- Split the core acceptance tests in three so they are more performant. @sneridagh

#### Documentation

- Added Storybook for VLT. @sneridagh [#537](https://github.com/kitconcept/volto-light-theme/pull/537)
- Added documentation for customizable colophon footer. @sneridagh
- Reintroduce an improved `Anontools` using `portal_actions`. @sneridagh [#581](https://github.com/kitconcept/volto-light-theme/pull/581)

## 7.0.0b7 (2025-09-24)

### Backend

No significant changes.




### Frontend

#### Feature

- Make it possible for custom Summary components to disable being linked. @davisagli

#### Bugfix

- Enable add block button in accordion block @iRohitSingh [#668](https://github.com/kitconcept/volto-light-theme/pull/668)
- Safely check for `voltolighttheme.theme` behavior on Theming component. @ericof [#671](https://github.com/kitconcept/volto-light-theme/pull/671)
- Fix styles for person listing in Search block grid variation. @danalvrz



### Project

No significant changes.




## 7.0.0b6 (2025-09-22)

### Backend


#### Bug fixes:

- Add missing German translation in footer settings. @danalvrz



### Frontend

#### Bugfix

- Fix styles for H3 headings in slate grids. @danalvrz



### Project

No significant changes.




## 7.0.0b5 (2025-09-18)

### Backend


#### Internal:

- Fix A11y headlines Unique headings in example content @iRohitSingh [#661](https://github.com/kitconcept/volto-light-theme/issues/661)



### Frontend

#### Feature

- Add Refresh Content button for slider block and cypress test for the same @Tishasoumya-02

#### Bugfix

- Fix slider button - Improve button mixing for RAC buttons. @sneridagh [#663](https://github.com/kitconcept/volto-light-theme/pull/663)

#### Internal

- Fix A11y headlines Unique headings in example content @iRohitSingh [#661](https://github.com/kitconcept/volto-light-theme/pull/661)



### Project

No significant changes.




## 7.0.0b4 (2025-09-16)

### Backend


#### Internal:

- Re-release a3 due to a release process problem. @sneridagh



### Frontend

#### Internal

- Re-release a3 due to a release process problem. @sneridagh



### Project

No significant changes.




## 7.0.0b3 (2025-09-16)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix cursor not changing on hover over ICS-Download @iRohitSingh [#659](https://github.com/kitconcept/volto-light-theme/pull/659)
- Fixed theming colors injection on add/edit view. @sneridagh [#660](https://github.com/kitconcept/volto-light-theme/pull/660)



### Project

No significant changes.




## 7.0.0b2 (2025-09-12)

### Backend


#### New features:

- Add missing German translations @danalvrz [#648](https://github.com/kitconcept/volto-light-theme/issues/648)



### Frontend

#### Breaking

- Change image caption title from `<h2>` to `<strong>` to improve accessibilty. [#415](https://github.com/kitconcept/volto-light-theme/pull/415)

#### Feature

- Add missing German translations @danalvrz [#648](https://github.com/kitconcept/volto-light-theme/pull/648)

#### Bugfix

- use listing block headline for aria label of block pagination if available @jackahl [#639](https://github.com/kitconcept/volto-light-theme/pull/639)
- Add German translation of slider variant "simple" @iRohitSingh [#651](https://github.com/kitconcept/volto-light-theme/pull/651)
- Change slider block "Flag align" default translation to "Align" and add German translation. @Tishasoumya-02



### Project

No significant changes.




## 7.0.0b1 (2025-09-10)

### Backend


#### New features:

- Update pt_BR translations. @ericof



### Frontend

#### Feature

- Update pt_BR translations. @ericof

#### Bugfix

- Fix stickyMenu visibility so that it is hidden on non-content routes. @Tishasoumya-02 [#642](https://github.com/kitconcept/volto-light-theme/pull/642)
- Fix person description text overflow in grid listing and teaser blocks @iRohitSingh [#645](https://github.com/kitconcept/volto-light-theme/pull/645)



### Project

No significant changes.




## 7.0.0a28 (2025-09-08)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Change the icon for eventCalendar block from description to calendar svg. @iFlameing
- Fix alignment bug in simple slider variant @Tishasoumya-02



### Project

No significant changes.




## 7.0.0a27 (2025-09-04)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix grid listing pagination for grid columns 3 & 4. @iRohitSingh [#640](https://github.com/kitconcept/volto-light-theme/pull/640)
- Fixed grid person teaser in edit mode. @sneridagh



### Project

No significant changes.




## 7.0.0a26 (2025-09-03)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix css for cross button on hover @Tishasoumya-02
- Remove arrows and fix the background and text colors for slider simple variant @Tishasoumya-02



### Project

No significant changes.




## 7.0.0a25 (2025-09-01)

### Backend


#### Internal:

- Update example content of grid listing @iRohitSingh [#636](https://github.com/kitconcept/volto-light-theme/issues/636)



### Frontend

#### Feature

- Fixed missing person grid listing with correct styles. @sneridagh

#### Bugfix

- Fix teaser regression in accordion due to semantic UI title classname leak @iRohitSingh [#634](https://github.com/kitconcept/volto-light-theme/pull/634)
- Fix Grid listing variant List with Image not showing columns 3 & 4 properly @iRohitSingh [#636](https://github.com/kitconcept/volto-light-theme/pull/636)
- Fix download link on File content-type if the file has no filename. [@jnptk]
- Fixed bug in person teaser standalone centering. @sneridagh
- fix the margin-bottom and arrows for simple slider in mobile view @Tishasoumya-02



### Project

No significant changes.




## 7.0.0a24 (2025-08-26)

### Backend

No significant changes.




### Frontend

#### Breaking

- Move the `ConfigInjector` code to k.intranet. @sneridagh [#629](https://github.com/kitconcept/volto-light-theme/pull/629)

#### Bugfix

- Fixed squared/rounded person image in search block. @sneridagh



### Project

No significant changes.




## 7.0.0a23 (2025-08-25)

### Backend


#### Internal:

- Add Simple Side slider block variation example content @Tishasoumya-02 [#SliderVariationExample](https://github.com/kitconcept/volto-light-theme/issues/SliderVariationExample)



### Frontend

#### Breaking

- By default, the Person images for teasers and listings are rounded (1:1).
  Added a body tag classname to change them to be squared and 4/5 aspect ratio. @sneridagh

#### Feature

- Added  Simple Side Slider Variation @Tishasoumya-02 [#sliderVariation](https://github.com/kitconcept/volto-light-theme/pull/sliderVariation)

#### Bugfix

- Fix navigation menu misalignment in Intranet mobile view @iRohitSingh [#627](https://github.com/kitconcept/volto-light-theme/pull/627)



### Project

No significant changes.




## 7.0.0a22 (2025-08-15)

### Backend

No significant changes.




### Frontend

#### Feature

- Add styles for RSS block (note: full functionality requires RSS addon and templates available in kitconcept.intranet). @danalvrz

#### Internal

- Fix Logos SVG size issue. @Tishasoumya-02



### Project

No significant changes.




## 7.0.0a21 (2025-07-31)

### Backend


#### Internal:

- Revert the example content of slider block. @iFlameing [#623](https://github.com/kitconcept/volto-light-theme/issues/623)



### Frontend

#### Internal

- Revert the new slider variation. @iFlameing [#623](https://github.com/kitconcept/volto-light-theme/pull/623)



### Project


#### Bugfix

- Force Firefox 140 (until we are able to update Cypress). @ericof



## 7.0.0a20 (2025-07-29)

### Backend


#### Internal:

- Add slider variant example content. @Tishasoumya-02 [#slidervariantexample](https://github.com/kitconcept/volto-light-theme/issues/slidervariantexample)



### Frontend

#### Feature

- Added Slider Variations @Tishasoumya-02

#### Bugfix

- Fix alt tag fallback in IconLinkList @iRohitSingh [#621](https://github.com/kitconcept/volto-light-theme/pull/621)



### Project

No significant changes.




## 7.0.0a19 (2025-07-25)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix the listing body width in grid listing variation. @iFlameing [#618](https://github.com/kitconcept/volto-light-theme/pull/618)

#### Internal

- Add cypress test for sort_on, sort_order for eventCalendar block. @iFlameing [#619](https://github.com/kitconcept/volto-light-theme/pull/619)
- Fix alt tag fallback to title if srcAlt is missing in IconLinkList @iRohitSingh [#620](https://github.com/kitconcept/volto-light-theme/pull/620)
- Use volto-dsgvo-banner 2.5.1 @sneridagh



### Project

No significant changes.




## 7.0.0a18 (2025-07-23)

### Backend

No significant changes.




### Frontend

#### Internal

- Update to latests versions of supported add-ons (as peerDeps). @sneridagh



### Project

No significant changes.




## 7.0.0a17 (2025-07-23)

### Backend

No significant changes.




### Frontend

No significant changes.


### Project

No significant changes.




## 7.0.0a16 (2025-07-23)

### Backend


#### New features:

- Update carousel block version, example content and cypress @iRohitSingh [#616](https://github.com/kitconcept/volto-light-theme/issues/616)



### Frontend

#### Feature

- Add query support in eventCalendar Block. @iFlameing [#609](https://github.com/kitconcept/volto-light-theme/pull/609)
- Added support for the blocks configuration TTW behavior. @sneridagh [#614](https://github.com/kitconcept/volto-light-theme/pull/614)
- Update carousel block version, example content and cypress @iRohitSingh [#616](https://github.com/kitconcept/volto-light-theme/pull/616)

#### Bugfix

- Fixed missing hide_description prop in the Summary component within
  TeaserDefaultBodyTemplate and add cypress test for carousel block @iRohitSingh [#610](https://github.com/kitconcept/volto-light-theme/pull/610)
- Fix the layout of eventCalendar block. @iFlameing [#612](https://github.com/kitconcept/volto-light-theme/pull/612)
- Fix extra request in edit mode of event calendar block. @iFlameing [#613](https://github.com/kitconcept/volto-light-theme/pull/613)
- Fix extra request in view mode of event calendar block. @iFlameing [#615](https://github.com/kitconcept/volto-light-theme/pull/615)



### Project

No significant changes.




## 7.0.0a15 (2025-07-17)

### Backend


#### Breaking changes:

- We renamed this three fields in the `kitconcept.footer` behavior. @sneridagh
  `footer_main_logo_inversed` => `footer_logo`
  `footer_logo` => `post_footer_logo`
  `footer_logo_link` => `post_footer_logo_link`


#### New features:

- Add Spanish translation [@macagua] [#597](https://github.com/kitconcept/volto-light-theme/issues/597)



### Frontend

#### Breaking

- We renamed this three fields in the `kitconcept.footer` behavior. @sneridagh
  `footer_main_logo_inversed` => `footer_logo`
  `footer_logo` => `post_footer_logo`
  `footer_logo_link` => `post_footer_logo_link`

#### Feature

- Added block model v3 as opt-in. @sneridagh [#532](https://github.com/kitconcept/volto-light-theme/pull/532)
- Update Spanish translation [@macagua] [#596](https://github.com/kitconcept/volto-light-theme/pull/596)

#### Bugfix

- Fixed the use case where the sticky menu item is allowed to not have link. @sneridagh

#### Internal

- Improve listing template of Listing, Search and Grid block with Card Component. @iFlameing [#601](https://github.com/kitconcept/volto-light-theme/pull/601)



### Project

No significant changes.




## 7.0.0a14 (2025-07-10)

### Backend


#### New features:

- Added `footer_main_logo_inversed` image field to kitconcept.footer behavior. This adds support for setting an inversed color main logo that will appear at the top of the footer address. @sneridagh [#600](https://github.com/kitconcept/volto-light-theme/issues/600)


#### Internal:

- Add example content for Event Calendar block @iFlameing [#591](https://github.com/kitconcept/volto-light-theme/issues/591)



### Frontend

#### Feature

- Add Event calendar block @iFlameing. [#591](https://github.com/kitconcept/volto-light-theme/pull/591)
- Added `footer_main_logo_inversed` image field to kitconcept.footer behavior. This adds support for setting an inversed color main logo that will appear at the top of the footer address. @sneridagh [#600](https://github.com/kitconcept/volto-light-theme/pull/600)

#### Bugfix

- Fix margins for narrow centered image block on mobile. @danalvrz [#587](https://github.com/kitconcept/volto-light-theme/pull/587)
- Show date for news item on mobile and display kicker first. @danalvrz [#589](https://github.com/kitconcept/volto-light-theme/pull/589)
- Fix sticky menu background color problems @iRohitSingh [#594](https://github.com/kitconcept/volto-light-theme/pull/594)
- Fixed default `selectedItemAttrs` for Teaser to include Person specific attributes. @sneridagh

#### Internal

- Add acceptance test for Grid block(Image and Listing). @iFlameing [#595](https://github.com/kitconcept/volto-light-theme/pull/595)



### Project

No significant changes.




## 7.0.0a12 (2025-06-18)

### Backend


#### New features:

- Reintroduce an improved `Anontools` using `portal_actions`. @sneridagh [#581](https://github.com/kitconcept/volto-light-theme/issues/581)



### Frontend

#### Feature

- Reintroduce an improved `Anontools` using `portal_actions`. @sneridagh [#581](https://github.com/kitconcept/volto-light-theme/pull/581)

#### Bugfix

- Fix sticky menu precedence in z-index with the fat menu. @sneridagh [#582](https://github.com/kitconcept/volto-light-theme/pull/582)
- Fixed listing in grids variations to match the standalone ones (except Grid). @sneridagh [#582](https://github.com/kitconcept/volto-light-theme/pull/582)
- Fixed Person CSS in Search block. @sneridagh [#584](https://github.com/kitconcept/volto-light-theme/pull/584)



### Project


#### Bugfix

- Improved Visual Regression tests. @sneridagh
  Split the Storybook ones into their own config.
  Improve naming for GHA UI. [#584](https://github.com/kitconcept/volto-light-theme/pull/584)


#### Internal

- Better Storybook support, unique reusable build as an artifact. @sneridagh


#### Documentation

- Reintroduce an improved `Anontools` using `portal_actions`. @sneridagh [#581](https://github.com/kitconcept/volto-light-theme/pull/581)



## 7.0.0a11 (2025-06-12)

### Backend


#### Internal:

- Add example content of missing blocks @iRohitSingh



### Frontend

#### Bugfix

- Do not show sticky menu in add view. @sneridagh
- Fix aspect ratio for images in file grid teaser block @iRohitSingh
- Fixed position of sticky menu for small screens. @sneridagh

#### Internal

- Added visual regression tests for Storybook stories. @sneridagh [#576](https://github.com/kitconcept/volto-light-theme/pull/576)
- Upgrade to Volto 18.23.0 @sneridagh
- Use `vitest` for unit tests. @sneridagh



### Project


#### Internal

- Added visual regression tests for Storybook stories. @sneridagh [#576](https://github.com/kitconcept/volto-light-theme/pull/576)
- Fix acceptance test commands. @davisagli



## 7.0.0a11 (2025-06-12)

### Backend


#### Internal:

- Add example content of missing blocks @iRohitSingh



### Frontend

#### Bugfix

- Do not show sticky menu in add view. @sneridagh
- Fix aspect ratio for images in file grid teaser block @iRohitSingh
- Fixed position of sticky menu for small screens. @sneridagh

#### Internal

- Added visual regression tests for Storybook stories. @sneridagh [#576](https://github.com/kitconcept/volto-light-theme/pull/576)
- Upgrade to Volto 18.23.0 @sneridagh
- Use `vitest` for unit tests. @sneridagh



### Project

No significant changes.


## 7.0.0a10 (2025-06-10)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fixed Person Teaser top variant. Added Storybook. @sneridagh



### Project

No significant changes.




## 7.0.0a9 (2025-06-09)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fixed Teaser styling @sneridagh [#573](https://github.com/kitconcept/volto-light-theme/pull/573)

#### Internal

- Fix aspect ratio for images in file teaser block @iRohitSingh



### Project

No significant changes.




## 7.0.0a8 (2025-06-06)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix duplicated pagination on mobile. @danalvrz [#558](https://github.com/kitconcept/volto-light-theme/pull/558)
- Fixed summaries on Events and News Items. @sneridagh [#567](https://github.com/kitconcept/volto-light-theme/pull/567)
- Update volto-carousel-block, fixed adaptation needed for the latest VLT changes. @sneridagh



### Project


#### Internal

- Split the core acceptance tests in three so they are more performant. @sneridagh



## 7.0.0a7 (2025-06-04)

### Backend


#### New features:

- Update pt_BR translation. @ericof



### Frontend

#### Feature

- Update pt_BR translation. @ericof



### Project

No significant changes.




## 7.0.0a6 (2025-06-04)

### Backend


#### Internal:

- Update social media to latest to fix Redux complaining. @sneridagh



### Frontend

#### Internal

- Update social media to latest to fix Redux complaining. @sneridagh



### Project

No significant changes.




## 7.0.0a5 (2025-06-04)

### Backend

No significant changes.




### Frontend

#### Breaking

- The `Body` Teaser component has been shadowed, including the `placeholder` in case that the Teaser is empty. @sneridagh
  See [the upgrade guide](https://volto-light-theme.readthedocs.io/how-to-guides/upgrade-guide.html) for more information. [#555](https://github.com/kitconcept/volto-light-theme/pull/555)

#### Feature

- Add support for Person content type in teasers, teasers in grids and listings. @sneridagh [#555](https://github.com/kitconcept/volto-light-theme/pull/555)
- Added string interpolation {searchTerm} in the custom searchURL in intranet header search widget. @sneridagh



### Project

No significant changes.




## 7.0.0a4 (2025-05-22)

### Backend


#### New features:

- Added customizable colophon footer behavior field `footer_colophon_text`. @sneridagh



### Frontend

#### Internal

- Added some of the Volto's Cypress tests. @sneridagh [#540](https://github.com/kitconcept/volto-light-theme/pull/540)



### Project


#### Documentation

- Added Storybook for VLT. @sneridagh [#537](https://github.com/kitconcept/volto-light-theme/pull/537)
- Added documentation for customizable colophon footer. @sneridagh



## 6.0.1 (2025-05-15)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Removed background color specification in the whole footer. We only want it in some areas of it, and depending if some sections are present or not. @sneridagh



### Project

No significant changes.




## 6.0.0 (2025-05-14)

### Backend

No significant changes.




### Frontend

No significant changes.


### Project


#### Internal

- Release VLT 6.0.0 final.
  See the new documentation: https://volto-light-theme.readthedocs.io/
  the upgrade guide: https://volto-light-theme.readthedocs.io/how-to-guides/upgrade-guide.html
  and the final release notes: https://github.com/kitconcept/volto-light-theme/releases/tag/6.0.0



## 6.0.0a25 (2025-05-14)

### Backend

No significant changes.




### Frontend

#### Feature

- Add --image-aspect-ratio docs & make Slider use the CSS prop. @danalvrz [#535](https://github.com/kitconcept/volto-light-theme/pull/535)
- Integration with the intranet control panel settings for the intranet header. @sneridagh [#542](https://github.com/kitconcept/volto-light-theme/pull/542)

#### Bugfix

- Fixed props for Summary component in Teaser view. @sneridagh [#536](https://github.com/kitconcept/volto-light-theme/pull/536)
- Color fixes for Footer & metadata block. @danalvrz [#544](https://github.com/kitconcept/volto-light-theme/pull/544)



### Project

No significant changes.




## 6.0.0a24 (2025-05-06)

### Backend


#### New features:

- Added behavior `voltolighttheme.sticky_menu`. @sneridagh [#523](https://github.com/kitconcept/volto-light-theme/issues/523)
- Better naming for the specific kitconcept's behaviors for distributions. @sneridagh [#530](https://github.com/kitconcept/volto-light-theme/issues/530)



### Frontend

#### Feature

- Added `sticky_menu` slot. @sneridagh [#523](https://github.com/kitconcept/volto-light-theme/pull/523)
- Better naming for the specific kitconcept's behaviors for distributions. @sneridagh [#530](https://github.com/kitconcept/volto-light-theme/pull/530)
- Use `--image-aspect-ratio` for all images. @danalvrz [#533](https://github.com/kitconcept/volto-light-theme/pull/533)



### Project


#### Documentation

- Remove mention to kitconcept's specific behaviors for distributions since we don't know their final location. @sneridagh [#530](https://github.com/kitconcept/volto-light-theme/pull/530)



## 6.0.0a23 (2025-04-30)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Do not use the color contrast checker if the field is not in the color map settings config. @sneridagh [#529](https://github.com/kitconcept/volto-light-theme/pull/529)
- Adjustments to the footer, conditional "Follow us" text and footer_links container. @sneridagh [#529](https://github.com/kitconcept/volto-light-theme/pull/529)



### Project

No significant changes.




## 6.0.0a22 (2025-04-29)

### Backend


#### New features:

- Added `distributions.py` module. Added new behavior: `kitconcept.distributions.footer`.
  These behaviors power the "distribution" side of VLT customizations.
  @sneridagh [#525](https://github.com/kitconcept/volto-light-theme/issues/525)


#### Bug fixes:

- Adjust help for fields `intranet_flag` `complementary_logo`. @sneridagh [#524](https://github.com/kitconcept/volto-light-theme/issues/524)


#### Internal:

- Improve setup profiles for demo and acceptance. @sneridagh [#522](https://github.com/kitconcept/volto-light-theme/issues/522)
- Remove support for Python 3.10 and 3.11. @sneridagh [#525](https://github.com/kitconcept/volto-light-theme/issues/525)



### Frontend

#### Breaking

- Remove `Anontools` from the headers.
  If you want to add them, you can use the `header_actions` field in the site customization behaviors. @sneridagh [#522](https://github.com/kitconcept/volto-light-theme/pull/522)
- Updated the footer structure and look and feel:
  - Follow us, powered by `@plonegovbr/volto-social-media`
  - Footer links
  - Colophon

  All of them are powered by their slots, so they are customizable.

  @sneridagh [#525](https://github.com/kitconcept/volto-light-theme/pull/525)

#### Feature

- Allow `intranet_flag` in both headers. @sneridagh [#524](https://github.com/kitconcept/volto-light-theme/pull/524)
- Added distribution core footer, only active if the `kitconcept.distributions.footer` is installed. @sneridagh [#525](https://github.com/kitconcept/volto-light-theme/pull/525)

#### Bugfix

- Minor typo fix in color contrast check message. @danalvrz [#526](https://github.com/kitconcept/volto-light-theme/pull/526)
- Fix customized object list widget when data doesn't contain a value yet. @davisagli [#527](https://github.com/kitconcept/volto-light-theme/pull/527)



### Project


#### Documentation

- Updated upgrade guide for the removal of the `Anontools` from the headers. @sneridagh [#522](https://github.com/kitconcept/volto-light-theme/pull/522)
- Added documentation for custom slots present in VLT and how to remove the "Colophon".
  Added documentation for kitconcept's distribution behaviors. @sneridagh [#525](https://github.com/kitconcept/volto-light-theme/pull/525)



## 6.0.0a21 (2025-04-02)

### Backend


#### Internal:

- Test with Plone 6.1.1. @davisagli



### Frontend

#### Bugfix

- Fixed `Tags` component container. @sneridagh [#517](https://github.com/kitconcept/volto-light-theme/pull/517)
- Improve position of the intranet flag in responsive viewports. @sneridagh [#518](https://github.com/kitconcept/volto-light-theme/pull/518)



### Project


#### Internal

- Adjust CI to get Plone version from backend Makefile. @davisagli



## 6.0.0a20 (2025-04-01)

### Backend


#### New features:

- Added new fields `has_intranet_header` and `has_fat_menu` to site customization behaviors. @sneridagh [#516](https://github.com/kitconcept/volto-light-theme/issues/516)


#### Internal:

- Ensures filename of source distribution follows PEP 625. @ericof



### Frontend

#### Breaking

- Remove feature flags, move to site customizations. @sneridagh [#516](https://github.com/kitconcept/volto-light-theme/pull/516)
- Remove Plone portal actions from headers. @sneridagh [#516](https://github.com/kitconcept/volto-light-theme/pull/516)

#### Bugfix

- Minor CSS fixes and add docs on colors. @danalvrz [#509](https://github.com/kitconcept/volto-light-theme/pull/509)



### Project


#### Documentation

- Complete upgrade guide with the recent breaking changes and additions. @sneridagh [#516](https://github.com/kitconcept/volto-light-theme/pull/516)



## 6.0.0a19 (2025-03-25)

### Backend

No significant changes.




### Frontend

#### Bugfix

- Fix grid creation, improve the blockConfig check. @sneridagh [#510](https://github.com/kitconcept/volto-light-theme/pull/510)



### Project

No significant changes.




## 6.0.0a18 (2025-03-21)

### Backend


#### New features:

- Added upgrade step for update old data structure in `footer_links` and `footer_logos`. @sneridagh [#508](https://github.com/kitconcept/volto-light-theme/issues/508)
- Install behavior to Plone site in demo profile. @sneridagh



### Frontend

#### Feature

- Add Color Contrast Checker component @danalvrz [#463](https://github.com/kitconcept/volto-light-theme/pull/463)
- Add docs for ColorContrastChecker. @danalvrz [#507](https://github.com/kitconcept/volto-light-theme/pull/507)

#### Bugfix

- Make the `footer_links` and `footer_logos` loops more resilient. @sneridagh [#508](https://github.com/kitconcept/volto-light-theme/pull/508)



### Project


#### Internal

- GHA: Fix tag workflow @ericof


#### Documentation

- Added upgrade guide documentation for update old data structure in `footer_links` and `footer_logos`. @sneridagh [#508](https://github.com/kitconcept/volto-light-theme/pull/508)



## 6.0.0a17 (2025-03-20)

### Backend


#### New features:

- Added the Site Customization behaviors. @sneridagh [#497](https://github.com/kitconcept/volto-light-theme/issues/497)
- Initial release @ericof


#### Internal:

- Update README file for the package @ericof



### Frontend

#### Breaking

- Renamed widget: `ThemeColorPicker` -> `ColorPicker`. @sneridagh [#486](https://github.com/kitconcept/volto-light-theme/pull/486)
- Renamed widget: `BackgroundColorWidget` -> `themeColorSwatch`. @sneridagh [#486](https://github.com/kitconcept/volto-light-theme/pull/486)
- Renamed widget: `sizeWidget` -> `size`. @sneridagh [#486](https://github.com/kitconcept/volto-light-theme/pull/486)

#### Feature

- New widget: `colorPicker`. @sneridagh [#486](https://github.com/kitconcept/volto-light-theme/pull/486)
- New widget: `themeColorSwatch`. @sneridagh [#486](https://github.com/kitconcept/volto-light-theme/pull/486)
- Add `@kitconcept/volto-banner-block` to the recommended VLT add-ons. @sneridagh [#487](https://github.com/kitconcept/volto-light-theme/pull/487)
- New widget: `object_list`. @sneridagh [#491](https://github.com/kitconcept/volto-light-theme/pull/491)
- Use the `@inherit` endpoint. @sneridagh [#494](https://github.com/kitconcept/volto-light-theme/pull/494)
- Update volto-highlight-block to 4.1.0 @sneridagh [#498](https://github.com/kitconcept/volto-light-theme/pull/498)

#### Bugfix

- Remove title attribute from the logo. @davisagli [#336](https://github.com/kitconcept/volto-light-theme/pull/336)
- Color fixes for description, links and buttons for Slider & Highlight blocks. @danalvrz [#476](https://github.com/kitconcept/volto-light-theme/pull/476)
- Fixed nested blocks theme: when the theme is not set, inherit from parent instead of getting the default one for the current nested block. @sneridagh [#489](https://github.com/kitconcept/volto-light-theme/pull/489)
- Fix workflow: acceptance always runs, even if one of the dependencies are skipped. @sneridagh [#492](https://github.com/kitconcept/volto-light-theme/pull/492)
- Add actions to header + Fix hydration problem in /edit + Sitemap container. @sneridagh [#492](https://github.com/kitconcept/volto-light-theme/pull/492)
- Specify desktop flex direction starting at 768px screen width. @danalvrz [#496](https://github.com/kitconcept/volto-light-theme/pull/496)

#### Internal

- Added deployment workflow. @ericof [#495](https://github.com/kitconcept/volto-light-theme/pull/495)

#### Documentation

- Update requirements for plone.restapi in docs. @sneridagh [#498](https://github.com/kitconcept/volto-light-theme/pull/498)



### Project


#### Internal

- During build, push images to the registry @ericof
- GHA: Add filter flags for changes in devops and docs @ericof
- GHA: Add tag workflow @ericof
- GHA: Always release images if previous tests passed. @ericof
- GHA: Implement a manual deployment workflow @ericof
- GHA: Just run acceptance tests if there was a change in backend or frontend @ericof
- GHA: Remove paths filter from the main workflow @ericof
- Support a root news fragments (for changelog) folder @ericof


#### Documentation

- Documentation for the site customization behaviors. @sneridagh [#497](https://github.com/kitconcept/volto-light-theme/pull/497)




## 6.0.0-alpha.16 (2025-03-03)

### Frontend

#### Bugfix

- Fix last edge case in the intranet header in edit mode with the `complementary_logo`. @sneridagh [#483](https://github.com/kitconcept/volto-light-theme/pull/483)

## 6.0.0-alpha.15 (2025-03-03)

### Frontend

#### Bugfix

- Added missing header guards for `intranet_flag` and `complementary_logo`. @sneridagh [#482](https://github.com/kitconcept/volto-light-theme/pull/482)

## 6.0.0-alpha.14 (2025-03-03)

### Frontend

#### Breaking

- Remove title from required blocks. @sneridagh [#478](https://github.com/kitconcept/volto-light-theme/pull/478)
- Remove `AlignmentWidget`. @sneridagh [#481](https://github.com/kitconcept/volto-light-theme/pull/481)

### Frontend

#### Feature

- Add complementary logo for Intranet (sitecustomization behavior needed). @sneridagh [#478](https://github.com/kitconcept/volto-light-theme/pull/478)
- Wire the intranet flag with the site customization behavior. @sneridagh [#478](https://github.com/kitconcept/volto-light-theme/pull/478)

### Frontend

#### Bugfix

- Fix RenderBlocks to handle empty blocks more robustly @teekuningas [#475](https://github.com/kitconcept/volto-light-theme/pull/475)
- Header adjustments for intranet. @sneridagh [#477](https://github.com/kitconcept/volto-light-theme/pull/477)
- Fix complementary logo sizes. @sneridagh [#479](https://github.com/kitconcept/volto-light-theme/pull/479)

### Frontend

#### Internal

- import fixes and other cleanups. @sneridagh [#481](https://github.com/kitconcept/volto-light-theme/pull/481)

## 6.0.0-alpha.13 (2025-02-11)

### Frontend

#### Feature

- Add a `Summary` component used to render a content type for listings and teasers. @davisagli [#462](https://github.com/kitconcept/volto-light-theme/pull/462)
- Re-label the "Default" listing variation to "List" and the "Summary" variation to "List with images".
  (The internal names remain unchanged.) @davisagli [#462](https://github.com/kitconcept/volto-light-theme/pull/462)
- Add summary components to render the date for news items and events and the file type and size for files. @davisagli [#462](https://github.com/kitconcept/volto-light-theme/pull/462)

### Frontend

#### Bugfix

- Improve rendering of whole-day and open-ended event dates. @davisagli [#462](https://github.com/kitconcept/volto-light-theme/pull/462)

### Frontend

#### Internal

- Update to use 18.8.1 @sneridagh [#473](https://github.com/kitconcept/volto-light-theme/pull/473)

### Frontend

#### Documentation

- Update the order of the addon list so that the override order is correct. @kittauri [#470](https://github.com/kitconcept/volto-light-theme/pull/470)

## 6.0.0-alpha.12 (2025-02-04)

### Frontend

#### Bugfix

- Constrain logo proportions to 200x80. @kittauri [#467](https://github.com/kitconcept/volto-light-theme/pull/467)
- Improve the CSS around the logo. @sneridagh [#469](https://github.com/kitconcept/volto-light-theme/pull/469)

### Frontend

#### Internal

- Fix the `corepack`-armageddon of the last weekend. @sneridagh [#469](https://github.com/kitconcept/volto-light-theme/pull/469)

### Frontend

#### Documentation

- Add missing addons to the addons list in install.md @kittauri [#465](https://github.com/kitconcept/volto-light-theme/pull/465)

## 6.0.0-alpha.11 (2025-01-31)

### Frontend

#### Feature

- Added inner and outter logo container width and constraints. @sneridagh [#458](https://github.com/kitconcept/volto-light-theme/pull/458)
- Constrain logo proportions to 200x80. @sneridagh [#461](https://github.com/kitconcept/volto-light-theme/pull/461)

## 6.0.0-alpha.10 (2025-01-07)

### Frontend

#### Breaking

- Rename the name of the widget from `themingColorPicker` to `themeColorPicker`. @sneridagh [#455](https://github.com/kitconcept/volto-light-theme/pull/455)

### Frontend

#### Bugfix

- Removed the non-breaking space from the external URL icon, removing the strange underline. @Tishasoumya-02 [#438](https://github.com/kitconcept/volto-light-theme/pull/438)
- Improve usability of the theme color picker widget. Fix error when removing a logo. @sneridagh [#455](https://github.com/kitconcept/volto-light-theme/pull/455)

### Frontend

#### Internal

- Update to latest Volto 18.4.0. @sneridagh [#455](https://github.com/kitconcept/volto-light-theme/pull/455)

## 6.0.0-alpha.9 (2024-12-17)

### Frontend

#### Feature

- Added logos footer handlers for logo size and logos container size. Overall improvements for look and feel. @sneridagh [#451](https://github.com/kitconcept/volto-light-theme/pull/451)

### Frontend

#### Bugfix

- Remove teaser styling tab inside grids since it's empty. @sneridagh [#449](https://github.com/kitconcept/volto-light-theme/pull/449)
- Remove the last dangling `aspect-ratio` handler from image block. @sneridagh [#450](https://github.com/kitconcept/volto-light-theme/pull/450)

## 6.0.0-alpha.8 (2024-12-13)

### Frontend

#### Bugfix

- Remove the `aspect-ratio` handler by default in images and teasers. @sneridagh [#448](https://github.com/kitconcept/volto-light-theme/pull/448)

## 6.0.0-alpha.7 (2024-12-11)

### Frontend

#### Feature

- Image aspect-ratio handlers for Teaser/Image inside a grid. @sneridagh [#447](https://github.com/kitconcept/volto-light-theme/pull/447)

### Frontend

#### Bugfix

- Don't show image size and alignment settings for image block inside a grid. @danalvrz [#435](https://github.com/kitconcept/volto-light-theme/pull/435)

### Frontend

#### Documentation

- Update compatibility matrix. @sneridagh [#447](https://github.com/kitconcept/volto-light-theme/pull/447)

## 6.0.0-alpha.6 (2024-12-10)

### Frontend

#### Bugfix

- Fixed footerlinks error if the link is created but not set. @sneridagh [#445](https://github.com/kitconcept/volto-light-theme/pull/445)

## 6.0.0-alpha.5 (2024-12-09)

### Frontend

#### Bugfix

- Added guard in case blocks are corrupted or malformed. @sneridagh [#442](https://github.com/kitconcept/volto-light-theme/pull/442)

### Frontend

#### Internal

- Updated to latest 18.2.2 @sneridagh [#443](https://github.com/kitconcept/volto-light-theme/pull/443)

## 6.0.0-alpha.4 (2024-12-08)

### Frontend

#### Bugfix

- Fix initialBlocks config, do not override the whole thing. @sneridagh [#441](https://github.com/kitconcept/volto-light-theme/pull/441)

## 6.0.0-alpha.3 (2024-12-05)

### Frontend

#### Feature

- New look and feel specs for footer logos. @sneridagh
  Added two slots: `preFooter` and `postFooter`. [#437](https://github.com/kitconcept/volto-light-theme/pull/437)

### Frontend

#### Bugfix

- Fixed edge case when you delete the image content type from the site. @sneridagh [#437](https://github.com/kitconcept/volto-light-theme/pull/437)
- Fixed layout shift jumps on RAC Popovers. @sneridagh [#440](https://github.com/kitconcept/volto-light-theme/pull/440)

## 6.0.0-alpha.2 (2024-11-25)

### Frontend

#### Bugfix

- Fix Image block schema bug on creation. @sneridagh [#434](https://github.com/kitconcept/volto-light-theme/pull/434)

## 6.0.0-alpha.1 (2024-11-21)

### Frontend

#### Bugfix

- Change the pin type in `workspace` dependency declaration for `@plone/components`. @sneridagh

## 6.0.0-alpha.0 (2024-11-21)

### Frontend

#### Breaking

- New colors definitions
  New widths definitions
  Moved the Image block and the button block to use the new block width widget.
  The `full` image width now is really full width and spans from side to side of the viewport.
  Removed Container Query Polyfill configuration profile
  New Background widgets based in `@plone/components`
  @danalvrz @sneridagh [#420](https://github.com/kitconcept/volto-light-theme/pull/420)
- Remove deprecated Atoms (Container) components. @sneridagh [#433](https://github.com/kitconcept/volto-light-theme/pull/433)

### Frontend

#### Feature

- Add support for visual regression tests @reebalazs [#383](https://github.com/kitconcept/volto-light-theme/pull/383)
- Added `aspect-ratio` field to images.
  Added a new block width widget.
  Added optional footer links and footer logos (through custom content type behavior).
  Added `aboveHeader` slot renderer (it holds the new `Theming` slot).
  @danalvrz @sneridagh [#420](https://github.com/kitconcept/volto-light-theme/pull/420)

### Frontend

#### Internal

- Get rid of all imports from Volto barrel files.
  Added a rule to enforce not to import from `@plone/volto/components`, `@plone/volto/helpers` or `@plone/volto/actions`. @sneridagh [#418](https://github.com/kitconcept/volto-light-theme/pull/418)
- Update to Volto 18a46 @sneridagh [#419](https://github.com/kitconcept/volto-light-theme/pull/419)

### Frontend

#### Documentation

- Add standard documentation @sneridagh [#423](https://github.com/kitconcept/volto-light-theme/pull/423)

## 5.0.1 (2024-10-09)

### Frontend

#### Bugfix

- Fixed missing key in header @sneridagh [#417](https://github.com/kitconcept/volto-light-theme/pull/417)

### Frontend

#### Internal

- Update versions to latest volto-highlight-block, volto-button-block @sneridagh [#408](https://github.com/kitconcept/volto-light-theme/pull/408)
- Bump `volto-button-block` version @sneridagh
  Bump to Volto 18.0.0-alpha.45 [#417](https://github.com/kitconcept/volto-light-theme/pull/417)

## 5.0.0 (2024-07-02)

### Frontend

#### Breaking

- Upgrade to a39, enable new image widget @sneridagh

  Breaking:
    The new Image widget component is used in the VLT shadowed image component.
    The minimum Volto version requirements have changed for this reason.
    The new image widget is present in core from these versions on:
      - Volto 17.18.0
      - Volto 18.0.0-alpha.36

    For more information, please take a look at the upgrade guide:
    https://github.com/kitconcept/volto-light-theme/blob/main/UPGRADE-GUIDE.md [#405](https://github.com/kitconcept/volto-light-theme/pull/405)

## 4.0.1 (2024-06-28)

### Frontend

#### Bugfix

- Fix Invalid html structure in caption component @iRohitSingh [#398](https://github.com/kitconcept/volto-light-theme/pull/398)
- Fix install in Volto 17 @sneridagh [#400](https://github.com/kitconcept/volto-light-theme/pull/400)

### Frontend

#### Internal

- Upgrade to Volto 18a37 @sneridagh [#403](https://github.com/kitconcept/volto-light-theme/pull/403)

## 4.0.0 (2024-06-21)

### Frontend

#### Breaking

- Fix tabbing order in the top header. It modifies the underlying HTML to move the top header to the bottom, and modifies CSS to adjust. @iRohitSingh @sneridagh [#374](https://github.com/kitconcept/volto-light-theme/pull/374)
- Updated the MobileNavigation component to be more easily customizable.
  The component can now handle infinite navigation depth instead of only three levels, if configured to do so.
  The Burger Menu can now be easily customized by overriding the new MobileNavigationToggler.jsx file.
  @lenadax

  Breaking:
  - The "hamburger" icon in the mobile navigation now has an additional wrapper that allows for better customization.

  If you have overriden the hamburger icon, you should make sure that your customizations still work and adjust otherwise. [#393](https://github.com/kitconcept/volto-light-theme/pull/393)

### Frontend

#### Bugfix

- Fix Logo alt-Title @jonaspiterek [#337](https://github.com/kitconcept/volto-light-theme/pull/337)
- fix link in introduction block being smaller than normal text @jonaspiterek [#365](https://github.com/kitconcept/volto-light-theme/pull/365)
- Fix Description block width in Edit and Add mode. @danalvrz [#394](https://github.com/kitconcept/volto-light-theme/pull/394)

### Frontend

#### Internal

- Update the setup. Use new images. @sneridagh [#390](https://github.com/kitconcept/volto-light-theme/pull/390)

## 3.3.2 (2024-05-31)

### Frontend

#### Bugfix

- Add top padding to login page @danalvrz [#387](https://github.com/kitconcept/volto-light-theme/pull/387)
- Add default width mixin to content creation Forms @danalvrz [#388](https://github.com/kitconcept/volto-light-theme/pull/388)

## 3.3.1 (2024-05-30)

### Frontend

#### Bugfix

- Fix image grid clossure issues in inlined JSX method when selecting an image after uploading another image in another grid element @sneridagh [#389](https://github.com/kitconcept/volto-light-theme/pull/389)

## 3.3.0 (2024-04-26)

### Frontend

#### Feature

- Make font-weights, font-sizes and font-heights overrideable adding the `!default` thingy @erral [#371](https://github.com/kitconcept/volto-light-theme/pull/371)

### Frontend

#### Bugfix

- Fix event title margin bottom. @iFlameing [#357](https://github.com/kitconcept/volto-light-theme/pull/357)
- Fix Image block in grid is not working @iRohitSingh [#376](https://github.com/kitconcept/volto-light-theme/pull/376)

## 3.2.0 (2024-03-25)

### Frontend

#### Feature

- Use project-less approach for developing @sneridagh [#369](https://github.com/kitconcept/volto-light-theme/pull/369)

### Frontend

#### Bugfix

- Revert breaking change introduced in #346 @sneridagh [#373](https://github.com/kitconcept/volto-light-theme/pull/373)

## 3.1.2 (2024-03-18)

### Frontend

#### Internal

- Remove @plone/volto peerDepencency @sneridagh [#364](https://github.com/kitconcept/volto-light-theme/pull/364)
- Add types declarations to make TS happy @sneridagh [#367](https://github.com/kitconcept/volto-light-theme/pull/367)

## 3.1.1 (2024-03-08)

### Frontend

#### Bugfix

- Fix typo in container deprecation notice @sneridagh [#362](https://github.com/kitconcept/volto-light-theme/pull/362)

## 3.1.0 (2024-03-08)

### Frontend

#### Feature

- [Vertical Spacing] Reduce spacing between title and description in teaser block @iFlameing [#353](https://github.com/kitconcept/volto-light-theme/pull/353)
- Add eu and es translations @erral [#358](https://github.com/kitconcept/volto-light-theme/pull/358)

### Frontend

#### Bugfix

- Fix header tabbing order @iRohitSingh [#251](https://github.com/kitconcept/volto-light-theme/pull/251)
- Fix show figcaption tag if ther is no caption @iRohitSingh [#350](https://github.com/kitconcept/volto-light-theme/pull/350)
- Safer pass by value instead of by reference when modifying internal `blockConfig` data @sneridagh [#361](https://github.com/kitconcept/volto-light-theme/pull/361)

### Frontend

#### Internal

- @plone/components as dependency
  Use the `Container` component from @plone/components instead of the local one.
  The one in `src/components/Atoms/Container/Container.jsx` is deprecated and will be removed in the next major release. @sneridagh [#360](https://github.com/kitconcept/volto-light-theme/pull/360)

## 3.0.1 (2024-03-04)

### Frontend

#### Bugfix

- Fix image gallery opacity. @robgietema [#347](https://github.com/kitconcept/volto-light-theme/pull/347)
- Fix teaser styles on add view. @davisagli [#354](https://github.com/kitconcept/volto-light-theme/pull/354)

### Frontend

#### Internal

- Update to Volto 17.15.1 @sneridagh [#348](https://github.com/kitconcept/volto-light-theme/pull/348)

## 3.0.0 (2024-02-14)

### Frontend

#### Feature

- Add options to show intranet label and implement intranet header for intranet sites. @iFlameing [#304](https://github.com/kitconcept/volto-light-theme/pull/304)
- Add Event Metadata block @iRohitSingh [#334](https://github.com/kitconcept/volto-light-theme/pull/334)

### Frontend

#### Bugfix

- Fix Navigation fails html validator due to use of divs inside ul tag @iRohitSingh [#289](https://github.com/kitconcept/volto-light-theme/pull/289)
- Fixed the Caption for Images, Video Blocks etc. to use semantically correct HTML Structure @Molochem [#341](https://github.com/kitconcept/volto-light-theme/pull/341)
- Fix missing key in `Header` component @sneridagh [#345](https://github.com/kitconcept/volto-light-theme/pull/345)

### Frontend

#### Internal

- Support for enhanced initial blocks in config - Update to Volto 17.12.1 @sneridagh [#342](https://github.com/kitconcept/volto-light-theme/pull/342)

## 3.0.0-alpha.3 (2024-02-02)

### Frontend

#### Feature

- Allow customizing the secondary navigation entries via Portal action. @iFlameing [#302](https://github.com/kitconcept/volto-light-theme/pull/302)

### Frontend

#### Bugfix

- Fix Fat menu A11y issues @iRohitSingh [#264](https://github.com/kitconcept/volto-light-theme/pull/264)
- Fix Introduction-Block inline-styles have wrong typography. @iFlameing [#314](https://github.com/kitconcept/volto-light-theme/pull/314)
- Remove extra site-map from header @iRohitSingh [#339](https://github.com/kitconcept/volto-light-theme/pull/339)

### Frontend

#### Internal

- Upgrade to Volto 17.11.2 and Plone 6.0.9 @sneridagh [#328](https://github.com/kitconcept/volto-light-theme/pull/328)
- Upgrade to Votlo 17.11.5 and Plone 6.0.9 @sneridagh [#331](https://github.com/kitconcept/volto-light-theme/pull/331)

## 3.0.0-alpha.2 (2024-01-17)

### Frontend

#### Breaking

- Color background go to full-width now instead of snapping to 1440. @sneridagh
  See decision in https://github.com/kitconcept/volto-light-theme/issues/323 [#323](https://github.com/kitconcept/volto-light-theme/pull/323)

### Frontend

#### Bugfix

- Fix Responsive breakpoints have gaps for navigation @iRohitSingh [#265](https://github.com/kitconcept/volto-light-theme/pull/265)
- Replaced static values of spacing mixins with variables @ichim-david [#286](https://github.com/kitconcept/volto-light-theme/pull/286)
- Fix paragraph in edit mode is not reflected in view mode of Introduction
  Block @iRohitSingh [#324](https://github.com/kitconcept/volto-light-theme/pull/324)
- Increase BlocksChooser index higher than the sidebar one. @sneridagh [#327](https://github.com/kitconcept/volto-light-theme/pull/327)

### Frontend

#### Internal

- Add Search icon is missing on tablet & mobile screen sizes @iRohitSingh [#266](https://github.com/kitconcept/volto-light-theme/pull/266)

## 3.0.0-alpha.1 (2024-01-02)

### Frontend

#### Breaking

- Change the Language Selector to only display the first 2 Characters of each Language @Molochem [#321](https://github.com/kitconcept/volto-light-theme/pull/321)

### Frontend

#### Feature

- Added a11y tests infrastructure @sneridagh [#300](https://github.com/kitconcept/volto-light-theme/pull/300)

### Frontend

#### Bugfix

- Fix wrong styling for all the groups by background in view mode @sneridagh
  Added style support for Image block @sneridagh
  Added style support for Listing block @sneridagh [#322](https://github.com/kitconcept/volto-light-theme/pull/322)

## 3.0.0-alpha.0 (2023-12-27)

### Frontend

#### Breaking

- Upgraded the dependency on `@kitconcept/volto-slider-block` to use `6.0.0`.

  This is a drop-in replacement, so no action is required for the existing slider blocks you may have already in your sites.
  However, the CSS classes of the structural slider block elements changed in this version.
  The inner (visible objects) CSS classes remain unchanged.
  If you have customized them in your project, you may have to update them, although the structural class names are rarely customized aside from vertical spacing properties.
  They are mapped 1:1 with the previous ones, following this table correspondence:

  | Old className   | New className    |
  | --------------- | ---------------- |
  | slick-slider    | slider-wrapper   |
  | slick-list      | slider-viewport  |
  | slick-track     | slider-container |
  | slick-slide     | slider-slide     |
  | slick-arrow     | slider-button    |
  | slick-prev      | slider-button-prev |
  | slick-next      | slider-slide-next  |
  | slick-next      | slider-slide-next  |
  | slick-dots      | slider-dots      |
  | slick-dot       | slider-dot       |

  For more information, please check the https://github.com/kitconcept/volto-slider-block/blob/main/README.md [#288](https://github.com/kitconcept/volto-light-theme/pull/288)

### Frontend

#### Bugfix

- Fix showing up uploaded logo from site controlpanel. @iFlameing [#291](https://github.com/kitconcept/volto-light-theme/pull/291)
- Un-pin `eslint-plugin-jsx-a11y` version @sneridagh [#299](https://github.com/kitconcept/volto-light-theme/pull/299)
- Fix Blocks chooser styling @iRohitSingh [#307](https://github.com/kitconcept/volto-light-theme/pull/307)
- Remove id selector from listings because of css specificity @steffenri [#309](https://github.com/kitconcept/volto-light-theme/pull/309)
- Fix margins of h1 in sitemap view @steffenri [#312](https://github.com/kitconcept/volto-light-theme/pull/312)
- Fix homepage link for all language codes (#298) @steffenri [#313](https://github.com/kitconcept/volto-light-theme/pull/313)

### Frontend

#### Internal

- Upgrade slider to 6.1.0 @sneridagh [#316](https://github.com/kitconcept/volto-light-theme/pull/316)

## 2.1.0 (2023-12-13)

### Frontend

#### Feature

- Added Image Gallery Listing Metadata @robgietema [#127](https://github.com/kitconcept/volto-light-theme/pull/127)
- Add Brazilian Portuguese translation [@ericof] [#294](https://github.com/kitconcept/volto-light-theme/pull/294)

### Frontend

#### Bugfix

- Also clean up Navigation PropTypes @fredvd [#272b](https://github.com/kitconcept/volto-light-theme/pull/272b)
- Fix css of External link icon indicator @iRohitSingh [#91](https://github.com/kitconcept/volto-light-theme/pull/91)
- Fix css of Sitemap @iRohitSingh [#209](https://github.com/kitconcept/volto-light-theme/pull/209)
- Fixed css errors in the header and image scss files @ichim-david
  All the mobile menu items are now links @ichim-david
  Close buttons are now tabbable @ichim-david
  Close menu when hitting the escape key @ichim-david [#264](https://github.com/kitconcept/volto-light-theme/pull/264)
- Use only one set of values for container widths which can be modified from variables @ichim-david [#265](https://github.com/kitconcept/volto-light-theme/pull/265)
- Update contentMetadataTagsImageField settings to use preview_image field.  @iRohitSingh [#274](https://github.com/kitconcept/volto-light-theme/pull/274)
- Removed the "overview" React Message from Fat Menu @Molochem [#276](https://github.com/kitconcept/volto-light-theme/pull/276)
- Moved custom font loading to a separate fonts.scss @ichim-david
  Added variable definitions for loading the cms font instead of hard-coding to Metropolis @ichim-david [#279](https://github.com/kitconcept/volto-light-theme/pull/279)
- Minor style fixes for hamburger menu icon @danalvrz [#281](https://github.com/kitconcept/volto-light-theme/pull/281)
- Don't force aspect ratio for the Image content type view @iRohitSingh [#293](https://github.com/kitconcept/volto-light-theme/pull/293)

### Frontend

#### Internal

- Run CI workflows for external PRs. @davisagli [#271](https://github.com/kitconcept/volto-light-theme/pull/271)
- Remove old code from navigation component @steffenri [#272](https://github.com/kitconcept/volto-light-theme/pull/272)
- Remove Hero Block @iRohitSingh [#278](https://github.com/kitconcept/volto-light-theme/pull/278)

## 2.0.0 (2023-11-16)

### Frontend

#### Breaking

- Added fat menu and mobile menu. @iFlameing
  Since 2.0.0, the light theme has a fat menu (below the main site sections) triggered clickin on one of them.
  It's behind a feature flag, as opt-out:

  ```js
  config.settings.enableFatMenu = true;
  ``` [#86](https://github.com/kitconcept/volto-light-theme/pull/86)

### Frontend

#### Feature

- Added Focus and Hover Attributes to UI Buttons @Molochem [#260](https://github.com/kitconcept/volto-light-theme/pull/260)

### Frontend

#### Bugfix

- Fix max height for full width map iframe @danalvrz [#257](https://github.com/kitconcept/volto-light-theme/pull/257)
- Fix header alignment of the sections @sneridagh [#261](https://github.com/kitconcept/volto-light-theme/pull/261)

### Frontend

#### Internal

- Update to latest Plone and Volto @sneridagh
  Pin `volto-slider-block` to 5.1.1 [#262](https://github.com/kitconcept/volto-light-theme/pull/262)

## 1.0.1 (2023-10-18)

### Frontend

#### Bugfix

- Small CSS adjustments @sneridagh [#249](https://github.com/kitconcept/volto-light-theme/pull/249)

### Frontend

#### Internal

- Update to Volto 17 final @sneridagh [#246](https://github.com/kitconcept/volto-light-theme/pull/246)
- Bump Volto version @sneridagh [#249](https://github.com/kitconcept/volto-light-theme/pull/249)


## 1.0.0 (2023-09-29)

### Frontend

#### Feature

- Update to use the proper linter versions and correct violations @sneridagh [#245](https://github.com/kitconcept/volto-light-theme/pull/245)

### Frontend

#### Bugfix

- Upgrade highlight to 3.0.0 and downgrade Plone to 6.0.6 @sneridagh [#244](https://github.com/kitconcept/volto-light-theme/pull/244)


## 1.0.0-rc.20 (2023-09-28)

### Frontend

#### Feature

- Add volto-highlight-block @sneridagh [#243](https://github.com/kitconcept/volto-light-theme/pull/243)


## 1.0.0-rc.19 (2023-09-28)

### Frontend

#### Bugfix

- Remove too large margins on listing blocks @steffenri [#239](https://github.com/kitconcept/volto-light-theme/pull/239)
- Fix font sizes of one element in grids for edit mode @sneridagh [#241](https://github.com/kitconcept/volto-light-theme/pull/241)
- Update to latest accordion-block, some fixes @sneridagh [#242](https://github.com/kitconcept/volto-light-theme/pull/242)


## 1.0.0-rc.18 (2023-09-25)

### Frontend

#### Feature

- Add button and flagAlign in slider block @iRohitSingh [#37](https://github.com/kitconcept/volto-light-theme/pull/37)
- Upgrade to Volto 17a27 @sneridagh [#232](https://github.com/kitconcept/volto-light-theme/pull/232)
- Add kitconcept branding @sneridagh
  Add link to GitHub repo @sneridagh [#233](https://github.com/kitconcept/volto-light-theme/pull/233)

### Frontend

#### Bugfix

- Fix aspect ratio in slider @sneridagh [#233](https://github.com/kitconcept/volto-light-theme/pull/233)
- Fix form inputs height, transfer the height property to the parent .ui.input instead of the input itself, which behaves wrong. @sneridagh [#234](https://github.com/kitconcept/volto-light-theme/pull/234)
- Fix anontools in header, convert it to functional @sneridagh [#236](https://github.com/kitconcept/volto-light-theme/pull/236)


## 1.0.0-rc.17 (2023-09-18)

### Frontend

#### Feature

- Upgrade to Volto 17a26 - Fix i18n - Upgrade Cypress 13 @sneridagh [#229](https://github.com/kitconcept/volto-light-theme/pull/229)
- Upgrade volto-heading-block version @sneridagh [#230](https://github.com/kitconcept/volto-light-theme/pull/230)

### Frontend

#### Bugfix

- Fix css for showing external link icon. @iFlameing [#19](https://github.com/kitconcept/volto-light-theme/pull/19)
- Remove extra config from table block @iFlameing. [#91](https://github.com/kitconcept/volto-light-theme/pull/91)
- Fix `dates` bottom margin for News Item in mobile. @danalvrz
  Fix margins for Image block. @danalvrz
  Fix margins for Video block. @danalvrz
  Fix block title margin for Listing in Edit. @danalvrz
  Fix block title margin for Grid in Edit. @danalvrz
  Fix margin for Heading block in Edit. @danalvrz
  Fix margins for Separator in Edit. @danalvrz
  Fix margins for Maps block. @danalvrz [#220](https://github.com/kitconcept/volto-light-theme/pull/220)
- Write cypress test for the listing Grid variation. @iFlameing [#221](https://github.com/kitconcept/volto-light-theme/pull/221)
- Add acceptance test for maps block @iFlameing. [#223](https://github.com/kitconcept/volto-light-theme/pull/223)
- Fix mismatch of event view with Figma. @iFlameing [#226](https://github.com/kitconcept/volto-light-theme/pull/226)
- Fix a11y violation in File view. @iFlameing [#227](https://github.com/kitconcept/volto-light-theme/pull/227)


## 1.0.0-rc.16 (2023-08-15)

### Frontend

#### Bugfix

- Add icons and default image customizations, fix other small image sizing issues for Listings, fix spacing issues for Search block. @danalvrz [#207](https://github.com/kitconcept/volto-light-theme/pull/207)
- Fix font-size of alt text description. @iFlameing [#217](https://github.com/kitconcept/volto-light-theme/pull/217)
- Fix unconditional Register link in header. @fredvd [#219](https://github.com/kitconcept/volto-light-theme/pull/219)


## 1.0.0-rc.15 (2023-08-09)

### Frontend

#### Bugfix

- Update the recommended version of volto-separator-block to 4.0.0. @davisagli [#211](https://github.com/kitconcept/volto-light-theme/pull/211)
- ToC block fixes (remove most fields from the block, add default styling
  schema, fix width in edit mode). @davisagli [#212](https://github.com/kitconcept/volto-light-theme/pull/212)
- Hide unnecessary Search block fields. @danalvrz [#213](https://github.com/kitconcept/volto-light-theme/pull/213)
- Upgrade to Volto 17-0.0-alpha.24. @davisagli [#214](https://github.com/kitconcept/volto-light-theme/pull/214)


## 1.0.0-rc.14 (2023-08-08)

### Frontend

#### Feature

- Hide change note field. @davisagli [#206](https://github.com/kitconcept/volto-light-theme/pull/206)

### Frontend

#### Bugfix

- Remove external link icon from ICS download button event content type @iRohitSingh [#201](https://github.com/kitconcept/volto-light-theme/pull/201)
- Fix teaser right align is not aligned to right side of page @iFlameing. [#202](https://github.com/kitconcept/volto-light-theme/pull/202)
- Add missing german translations @steffenri [#205](https://github.com/kitconcept/volto-light-theme/pull/205)


## 1.0.0-rc.13 (2023-08-03)

### Frontend

#### Bugfix

- Add external link for slate block @iRohitSingh [#188](https://github.com/kitconcept/volto-light-theme/pull/188)
- Fix responsive of listing block. @iFlameing [#189](https://github.com/kitconcept/volto-light-theme/pull/189)
- Fix pagination styles for Listings. @danalvrz

  Change divider bar in News Item head title from string to pseudo-element. @danalvrz

  Fix text decoration for links. @danalvrz

  Fix background color for in-Grid Slate. @danalvrz

  Fix Image block margins. @danalvrz

  Fix Grid Listing variation CSS. @danalvrz

  Fix Separator margin when preceded by Image block. @danalvrz

  Fix Teaser margin in mobile. @danalvrz [#191](https://github.com/kitconcept/volto-light-theme/pull/191)
- Enable automatic hyphenation. @iFlameing [#193](https://github.com/kitconcept/volto-light-theme/pull/193)
- Upgrade to Volto 17.0.0-alpha.23 @davisagli [#195](https://github.com/kitconcept/volto-light-theme/pull/195)
- Fix image rights @iFlameing. [#197](https://github.com/kitconcept/volto-light-theme/pull/197)
- Fix aspect-ratio and add rule to center object position for all images. @danalvrz [#199](https://github.com/kitconcept/volto-light-theme/pull/199)


## 1.0.0-rc.12 (2023-07-28)

### Frontend

#### Feature

- Upgrade to Volto 17a22. @davisagli [#186](https://github.com/kitconcept/volto-light-theme/pull/186)

### Frontend

#### Bugfix

- Fix responsive font sizing for headings. @danalvrz [#182](https://github.com/kitconcept/volto-light-theme/pull/182)
- Fix map block. @iFlameing [#183](https://github.com/kitconcept/volto-light-theme/pull/183)


## 1.0.0-rc.11 (2023-07-28)

### Frontend

#### Breaking

- Update to Volto 17a21
  Deprecate volto-image-block
  Use new core Image component
  @sneridagh [#177](https://github.com/kitconcept/volto-light-theme/pull/177)


## 1.0.0-rc.10 (2023-07-26)

### Frontend

#### Bugfix

- Fix styles for blocks inside the Accordion block. @danalvrz [#146](https://github.com/kitconcept/volto-light-theme/pull/146)
- Fix styles for Search block's results default and summary listings. @danalvrz [#168](https://github.com/kitconcept/volto-light-theme/pull/168)
- Fix container problem of Event View @iFlameing [#170](https://github.com/kitconcept/volto-light-theme/pull/170)
- Add missing translation. @danalvrz [#172](https://github.com/kitconcept/volto-light-theme/pull/172)
- Fix contained block editor wrapper (for listings) @sneridagh [#173](https://github.com/kitconcept/volto-light-theme/pull/173)
- Update volto-button-block to 2.3.1 @steffenri [#174](https://github.com/kitconcept/volto-light-theme/pull/174)
- Update Table block to contain styling fieldset and css fix. @iFlameing [#175](https://github.com/kitconcept/volto-light-theme/pull/175)
- Remove levels choices h1,h4,h5 and h6 from Toc block @iRohitSingh [#178](https://github.com/kitconcept/volto-light-theme/pull/178)
- Fix responsiveness of video block. @iFlameing [#180](https://github.com/kitconcept/volto-light-theme/pull/180)
- Fixed responsive spacings & font sizes for mobile screens. @danalvrz [#181](https://github.com/kitconcept/volto-light-theme/pull/181)


## 1.0.0-rc.9 (2023-07-19)

### Frontend

#### Breaking

- Refactor existing customizations, removing the ones no longer needed (because they are present in Volto already) and using the new pattern in the others. Volto 17a20 is required in order to retain consistency. @sneridagh [#166](https://github.com/kitconcept/volto-light-theme/pull/166)

### Frontend

#### Bugfix

- Fix NewsItemView as wella sd Link View @iFlameing [#127](https://github.com/kitconcept/volto-light-theme/pull/127)
- Fix Image View in edit mode @iFlameing. [#154](https://github.com/kitconcept/volto-light-theme/pull/154)
- Update volto-image-block @sneridagh [#159](https://github.com/kitconcept/volto-light-theme/pull/159)
- Fix File View implementation @iFlameing [#162](https://github.com/kitconcept/volto-light-theme/pull/162)

### Frontend

#### Internal

- Upgrade volto-image-block to fix the image upload @sneridagh [#149](https://github.com/kitconcept/volto-light-theme/pull/149)
- Upgrade to Volto 17a20 @sneridagh [#163](https://github.com/kitconcept/volto-light-theme/pull/163)
- Remove the `apiExpanders` existing locally in the package since it's already in Volto 17a20 @sneridagh [#164](https://github.com/kitconcept/volto-light-theme/pull/164)


## 1.0.0-rc.8 (2023-07-14)

### Frontend

#### Bugfix

- Fix Image content type @iRohitSingh [#18](https://github.com/kitconcept/volto-light-theme/pull/18)
- Fix a11y issues in EventView @steffenri [#147](https://github.com/kitconcept/volto-light-theme/pull/147)
- Remove typo in fileview @steffenri [#148](https://github.com/kitconcept/volto-light-theme/pull/148)

### Frontend

#### Documentation

- Documentation on local docker development - local ESlint working @sneridagh [#144](https://github.com/kitconcept/volto-light-theme/pull/144)


## 1.0.0-rc.7 (2023-07-13)

### Frontend

#### Bugfix

- Fix File content type @iRohitSingh [#17](https://github.com/kitconcept/volto-light-theme/pull/17)
- Add idiomatic order CSS package @sneridagh
  Fix margin in edit mode for all blocks @sneridagh [#142](https://github.com/kitconcept/volto-light-theme/pull/142)
- Fix CSS for Accordion block. @danalvrz [#143](https://github.com/kitconcept/volto-light-theme/pull/143)


## 1.0.0-rc.6 (2023-07-12)

### Frontend

#### Bugfix

- Fix Event content type @iRohitSingh [#16](https://github.com/kitconcept/volto-light-theme/pull/16)
- Fix local linting, add proper eslintignore @sneridagh [#139](https://github.com/kitconcept/volto-light-theme/pull/139)
- Minor fix for Listing margins. @danalvrz [#140](https://github.com/kitconcept/volto-light-theme/pull/140)
- Fix gutter for grids for small screens. Improve overall margins calculations for all blocks in the content area. @sneridagh [#141](https://github.com/kitconcept/volto-light-theme/pull/141)


## 1.0.0-rc.5 (2023-07-11)

### Frontend

#### Breaking

- Move the container query polyfill to an add-on profile, disabled by default @sneridagh [#137](https://github.com/kitconcept/volto-light-theme/pull/137)

### Frontend

#### Feature

- Upgrade to Volto 17a17 as baseline @sneridagh [#136](https://github.com/kitconcept/volto-light-theme/pull/136)
- Add acceptance tests layer, update docker files and Makefile @sneridagh [#137](https://github.com/kitconcept/volto-light-theme/pull/137)

### Frontend

#### Bugfix

- Check if the separator is present before enhancing it @sneridagh [#138](https://github.com/kitconcept/volto-light-theme/pull/138)


## 1.0.0-rc.4 (2023-07-11)

### Frontend

#### Bugfix

- Fix Teaser block CSS. @danalvrz [#134](https://github.com/kitconcept/volto-light-theme/pull/134)


## 1.0.0-rc.3 (2023-07-10)

### Frontend

#### Breaking

- Remove `@kitconcept/volto-blocks-grid` dependency @sneridagh [#131](https://github.com/kitconcept/volto-light-theme/pull/131)

### Frontend

#### Bugfix

- Fix minor style bugs for Listing block @danalvrz [#130](https://github.com/kitconcept/volto-light-theme/pull/130)

### Frontend

#### Internal

- Create deploy to https://light-theme.kitconcept.io [@ericof] [#72](https://github.com/kitconcept/volto-light-theme/pull/72)


## 1.0.0-rc.2 (2023-07-07)

### Frontend

#### Bugfix

- Add NewsItemView @iFlamieng [#127](https://github.com/kitconcept/volto-light-theme/pull/127)
- Add support for margins in responsive. Improve the spacing in grids. @sneridagh [#129](https://github.com/kitconcept/volto-light-theme/pull/129)


## 1.0.0-rc.1 (2023-07-05)

### Frontend

#### Bugfix

- Fix css issue of image block full width variante @iFlameing [#115](https://github.com/kitconcept/volto-light-theme/pull/115)
- Fix minor style bugs in several components. @danalvrz [#122](https://github.com/kitconcept/volto-light-theme/pull/122)


## 1.0.0-rc.0 (2023-06-29)

### Frontend

#### Feature

- Adding StyleWrapperStyles extender @sneridagh [#54](https://github.com/kitconcept/volto-light-theme/pull/54)
- Backporting listing customizations from dlr. @iRohitSingh [#55](https://github.com/kitconcept/volto-light-theme/pull/55)
- Backport of Search Block from Dlr @iFlameing [#56](https://github.com/kitconcept/volto-light-theme/pull/56)
- Add apiExpanders @sneridagh [#65](https://github.com/kitconcept/volto-light-theme/pull/65)
- Add entry points to the theme for allowing another add-on to customize it @sneridagh [#71](https://github.com/kitconcept/volto-light-theme/pull/71)
- Add support for mermaidBlock and table @sneridagh [#72](https://github.com/kitconcept/volto-light-theme/pull/72)
- Add declarative theme support @sneridagh [#73](https://github.com/kitconcept/volto-light-theme/pull/73)
- New testing infrastructure @sneridagh [#75](https://github.com/kitconcept/volto-light-theme/pull/75)
- Add font patterns @danalvrz [#76](https://github.com/kitconcept/volto-light-theme/pull/76)
- Removes `ListingBody` component customization, since it is redundant now, update the `DefaultTemplate` for Listing block @sneridagh [#80](https://github.com/kitconcept/volto-light-theme/pull/80)
- Add auto block grouping per backgroundColor @sneridagh [#83](https://github.com/kitconcept/volto-light-theme/pull/83)
- Customize SummaryTemplate to render dynamic ItemBodyTemplates from the registry, depending on the item's type @danalvrz [#86](https://github.com/kitconcept/volto-light-theme/pull/86)
- Refactor customizations, add comments everywhere, customizations as a proxy to components in light theme to allow selective customizations in the theme not in Volto itself. @sneridagh [#88](https://github.com/kitconcept/volto-light-theme/pull/88)
- Enable background color styling for slate blocks using the autogrouping @sneridagh [#89](https://github.com/kitconcept/volto-light-theme/pull/89)
- Add Grid listing variation @danalvrz [#91](https://github.com/kitconcept/volto-light-theme/pull/91)
- Add accordion @sneridagh [#108](https://github.com/kitconcept/volto-light-theme/pull/108)
- Prepare to release @sneridagh
  Add support for core Grid block @sneridagh [#119](https://github.com/kitconcept/volto-light-theme/pull/119)

### Frontend

#### Bugfix

- Fix css of Table of Contents block @iRohitSingh [#35](https://github.com/kitconcept/volto-light-theme/pull/35)
- Remove style enhancer for separator block from theme  @danalvrz [#39](https://github.com/kitconcept/volto-light-theme/pull/39)
- Add temporary fix for images in teasers until https://github.com/kitconcept/volto-light-theme/issues/40 is fixed. @sneridagh [#43](https://github.com/kitconcept/volto-light-theme/pull/43)
- Fix breadcrumbs in ObjectBrowser, add new Container @sneridagh [#45](https://github.com/kitconcept/volto-light-theme/pull/45)
- Minor padding fix in header @danalvrz [#47](https://github.com/kitconcept/volto-light-theme/pull/47)
- Fix stylelint @sneridagh [#48](https://github.com/kitconcept/volto-light-theme/pull/48)
- Fix grids in edit mode @sneridagh [#49](https://github.com/kitconcept/volto-light-theme/pull/49)
- Remove for now a selector definition that is making leak the grey background in all slate blocks grid or not grid @sneridagh [#50](https://github.com/kitconcept/volto-light-theme/pull/50)
- Fix h1 width to use default instead of layout @sneridagh [#51](https://github.com/kitconcept/volto-light-theme/pull/51)
- Relocate slate selector, and headline margin fix, for grid block @danalvrz [#52](https://github.com/kitconcept/volto-light-theme/pull/52)
- Add footer site as backend actions, fix translations @sneridagh [#53](https://github.com/kitconcept/volto-light-theme/pull/53)
- Some grid fixes for top padding @sneridagh [#57](https://github.com/kitconcept/volto-light-theme/pull/57)
- Added rule to align hamburger menu to the right when in mobile screen @danalvrz [#58](https://github.com/kitconcept/volto-light-theme/pull/58)
- Minor width fix to separator full variant @danalvrz [#59](https://github.com/kitconcept/volto-light-theme/pull/59)
- Fix styles for introduction block @danalvrz [#61](https://github.com/kitconcept/volto-light-theme/pull/61)
- Remove Title as required block. Fix the single image use case in a grid @sneridagh [#62](https://github.com/kitconcept/volto-light-theme/pull/62)
- Add style to Button block @iRohitSingh [#63](https://github.com/kitconcept/volto-light-theme/pull/63)
- Update grid block style @danalvrz
  Fix css of Right aligned teaser on view mode @iRohitSingh [#66](https://github.com/kitconcept/volto-light-theme/pull/66)
- Minor spacing fix for teaser block @danalvrz [#67](https://github.com/kitconcept/volto-light-theme/pull/67)
- Add bottom margin to introduction block @danalvrz [#69](https://github.com/kitconcept/volto-light-theme/pull/69)
- Fix ListingBody to display headline property @danalvrz [#78](https://github.com/kitconcept/volto-light-theme/pull/78)
- Add Heading-Block to required blocks list in README @danalvrz [#79](https://github.com/kitconcept/volto-light-theme/pull/79)
- Fix variables order, add !default to all theme vars @sneridagh [#81](https://github.com/kitconcept/volto-light-theme/pull/81)
- Fix grid teasers full height @sneridagh [#85](https://github.com/kitconcept/volto-light-theme/pull/85)
- Fix absolute elements in containers @sneridagh [#87](https://github.com/kitconcept/volto-light-theme/pull/87)
- Fixes in grids and support for the Volto 17 and volto-blocks-grid popperjs based blockschooser @sneridagh [#89](https://github.com/kitconcept/volto-light-theme/pull/89)
- Change component name to SummaryListingItemTemplate @danalvrz [#92](https://github.com/kitconcept/volto-light-theme/pull/92)
- Fix priority for the toolbar and the containers @sneridagh [#93](https://github.com/kitconcept/volto-light-theme/pull/93)
- Fix contents view, add horizontal scrolling @sneridagh [#94](https://github.com/kitconcept/volto-light-theme/pull/94)
- Fix autogrouping flaw, defaulting to transparent in case that there is no backgroundColor information set @sneridagh [#96](https://github.com/kitconcept/volto-light-theme/pull/96)
- Transparent by default in classname. Vertical spacing, using margin-bottom as reference. Grids. @sneridagh [#97](https://github.com/kitconcept/volto-light-theme/pull/97)
- Fix styles for standalone teaser and grid-teaser-item @danalvrz [#98](https://github.com/kitconcept/volto-light-theme/pull/98)
- Remove 'wide' from inner-alignment actions @danalvrz [#100](https://github.com/kitconcept/volto-light-theme/pull/100)
- Adjustments to grids and various @sneridagh [#101](https://github.com/kitconcept/volto-light-theme/pull/101)
- Fix values for the agreed vertical spacing between color blocks. Other minor adjustments. @sneridagh [#109](https://github.com/kitconcept/volto-light-theme/pull/109)
- Fix styles for in-grid Slate block @danalvrz [#110](https://github.com/kitconcept/volto-light-theme/pull/110)
- Fix styles for in-grid Images. @danalvrz [#111](https://github.com/kitconcept/volto-light-theme/pull/111)
- Fix grid image block css @iFlameing [#112](https://github.com/kitconcept/volto-light-theme/pull/112)
- Fix last Teaser bottom border @danalvrz [#117](https://github.com/kitconcept/volto-light-theme/pull/117)
- Fix Separator margins when it has center alignment. @danalvrz [#118](https://github.com/kitconcept/volto-light-theme/pull/118)

### Frontend

#### Documentation

- Add documentation about the rules used in the theme @sneridagh [#109](https://github.com/kitconcept/volto-light-theme/pull/109)
