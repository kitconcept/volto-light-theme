# Changelog

<!-- towncrier release notes start -->

## 8.3.2 (2026-12-22)

No significant changes.


## 8.3.1 (2026-12-10)

No significant changes.


## 8.3.0 (2026-12-09)


### New features:

- Added an "Infobox Block" example page to the example content. @iFlameing 

## 8.2.1 (2026-12-07)

No significant changes.


## 8.2.0 (2026-11-27)

No significant changes.


## 8.1.5 (2026-11-24)


### Internal:

- Lets the `PLONE_VERSION` environment variable override `version.txt` in the Makefile, so the CI test matrix runs against Plone 6.0, 6.1 and 6.2 instead of the pinned release only. Adds Python 3.14, tested with Plone 6.2. @ericof [#971](https://github.com/kitconcept/volto-light-theme/issues/971)

## 8.1.4 (2026-11-08)


### Internal:

- Upgrades the `plonegovbr.socialmedia` dependency to 3.1.0. Existing sites need its upgrade step to profile version 1001. @ericof [#966](https://github.com/kitconcept/volto-light-theme/issues/966)

## 8.1.3 (2026-11-04)

No significant changes.


## 8.1.2 (2026-10-22)


### Internal:

- The acceptance image keeps its test dependencies and adds the demo importer so Playwright can install the demo profile on demand. 

## 8.1.1 (2026-10-13)

No significant changes.


## 8.1.0 (2026-10-13)

No significant changes.


## 8.0.2 (2026-10-08)

No significant changes.


## 8.0.1 (2026-10-06)


### Internal:

- Update to Plone 6.2.2 @sneridagh 

## 8.0.0 (2026-09-17)

No significant changes.


## 8.0.0a33 (2026-09-17)

No significant changes.


## 8.0.0a32 (2026-09-10)


### New features:

- Add Heading block example to example page. @danalvrz 


### Internal:

- Adjust the Blocks example content: add missing block descriptions (banner, carousel, event calendar, logos), add banner variations, add grey background variants (carousel, event calendar, maps), add an OpenStreetMap example to the maps block, and remove an orphaned block from the event calendar page. 

## 8.0.0a31 (2026-07-16)

No significant changes.


## 8.0.0a30 (2026-06-11)

No significant changes.


## 8.0.0a29 (2026-06-09)


### Internal:

- Fix Python version used in CI. @davisagli 
- Upgrade Plone 6.2.0 final. @sneridagh 

## 8.0.0a28 (2026-05-15)

No significant changes.


## 8.0.0a27 (2026-05-12)


### Bug fixes:

- Fix edge cases when adding site customization fields to error responses. @davisagli 

## 8.0.0a26 (2026-05-12)


### Bug fixes:

- Include site customization fields in error responses. @davisagli 

## 8.0.0a25 (2026-05-06)

No significant changes.


## 8.0.0a24 (2026-04-30)

No significant changes.


## 8.0.0a23 (2026-04-29)

No significant changes.


## 8.0.0a22 (2026-04-29)

No significant changes.


## 8.0.0a21 (2026-04-22)


### Internal:

- Re-release of 8a20. @sneridagh 

## 8.0.0a20 (2026-04-21)

No significant changes.


## 8.0.0a19 (2026-04-17)


### New features:

- Add default colophon text. @danalvrz 

## 8.0.0a18 (2026-03-14)


### Internal:

- Fix css of External link icon indicator for teaser and grid-teaser @iRohitSingh [#797](https://github.com/kitconcept/volto-light-theme/issues/797)

## 8.0.0a17 (2026-03-03)


### Bug fixes:

- Move primary_foreground_color value to header_foreground @iFlameing 


### Internal:

- Add missing pt_br translations. [#804](https://github.com/kitconcept/volto-light-theme/issues/804)
- Updated to use Plone 6.1.4. @sneridagh 

## 8.0.0a16 (2026-02-16)


### Internal:

- Update Banner Block Example Content @Tishasoumya-02 

## 8.0.0a15 (2026-02-06)

No significant changes.


## 8.0.0a14 (2026-02-05)


### New features:

- Add a boolean field to enable or disable the mobile sticky menu. @iFlameing 

## 8.0.0a13 (2026-01-26)


### Bug fixes:

- Change footer colophon widget from Input to Richtext. @iFlameing 

## 8.0.0a12 (2026-01-15)

No significant changes.


## 8.0.0a11 (2026-01-14)

No significant changes.


## 8.0.0a10 (2026-01-14)

No significant changes.


## 8.0.0a9 (2025-12-08)

No significant changes.


## 8.0.0a8 (2025-12-01)

No significant changes.


## 8.0.0a7 (2025-11-24)

No significant changes.


## 8.0.0a6 (2025-11-13)

No significant changes.


## 8.0.0a5 (2025-11-11)


### New features:

- Move to native namespaces. @sneridagh 

## 8.0.0a4 (2025-11-05)

No significant changes.


## 8.0.0a3 (2025-11-04)

No significant changes.


## 8.0.0a2 (2025-10-29)

No significant changes.


## 8.0.0a1 (2025-10-27)


### Internal:

- gitignore mxdev control files. @sneridagh [#694](https://github.com/kitconcept/volto-light-theme/issues/694)

## 8.0.0a0 (2025-10-24)


### Internal:

- Fixed example content for internal link because the exported data was incorrect. @sneridagh [#693](https://github.com/kitconcept/volto-light-theme/issues/693)

## 7.3.1 (2025-10-08)


### Internal:

- Pin correctly plonegovbr.socialmedia>=2.0.0a10. @sneridagh 

## 7.3.0 (2025-10-07)


### Bug fixes:

- Update socialmedia add-on to 2.0.0a10, Plone 6.1.3 and Volto to 18.27.3. @sneridagh 


### Internal:

- Replace "head title" with "kicker" in example content. @davisagli 

## 7.2.0 (2025-10-01)

No significant changes.


## 7.1.0 (2025-09-29)


### New features:

- Add Basque translation @erral [#675](https://github.com/kitconcept/volto-light-theme/issues/675)

## 7.0.0 (2025-09-25)

No significant changes.


## 7.0.0b7 (2025-09-24)

No significant changes.


## 7.0.0b6 (2025-09-22)


### Bug fixes:

- Add missing German translation in footer settings. @danalvrz 

## 7.0.0b5 (2025-09-18)


### Internal:

- Fix A11y headlines Unique headings in example content @iRohitSingh [#661](https://github.com/kitconcept/volto-light-theme/issues/661)

## 7.0.0b4 (2025-09-16)


### Internal:

- Re-release a3 due to a release process problem. @sneridagh 

## 7.0.0b3 (2025-09-16)

No significant changes.


## 7.0.0b2 (2025-09-12)


### New features:

- Add missing German translations @danalvrz [#648](https://github.com/kitconcept/volto-light-theme/issues/648)

## 7.0.0b1 (2025-09-10)


### New features:

- Update pt_BR translations. @ericof 

## 7.0.0a28 (2025-09-08)

No significant changes.


## 7.0.0a27 (2025-09-04)

No significant changes.


## 7.0.0a26 (2025-09-03)

No significant changes.


## 7.0.0a25 (2025-09-01)


### Internal:

- Update example content of grid listing @iRohitSingh [#636](https://github.com/kitconcept/volto-light-theme/issues/636)

## 7.0.0a24 (2025-08-26)

No significant changes.


## 7.0.0a23 (2025-08-25)


### Internal:

- Add Simple Side slider block variation example content @Tishasoumya-02 [#SliderVariationExample](https://github.com/kitconcept/volto-light-theme/issues/SliderVariationExample)

## 7.0.0a22 (2025-08-15)

No significant changes.


## 7.0.0a21 (2025-07-31)


### Internal:

- Revert the example content of slider block. @iFlameing [#623](https://github.com/kitconcept/volto-light-theme/issues/623)

## 7.0.0a20 (2025-07-29)


### Internal:

- Add slider variant example content. @Tishasoumya-02 [#slidervariantexample](https://github.com/kitconcept/volto-light-theme/issues/slidervariantexample)

## 7.0.0a19 (2025-07-25)

No significant changes.


## 7.0.0a18 (2025-07-23)

No significant changes.


## 7.0.0a17 (2025-07-23)

No significant changes.


## 7.0.0a16 (2025-07-23)


### New features:

- Update carousel block version, example content and cypress @iRohitSingh [#616](https://github.com/kitconcept/volto-light-theme/issues/616)

## 7.0.0a15 (2025-07-17)


### Breaking changes:

- We renamed this three fields in the `kitconcept.footer` behavior. @sneridagh
  `footer_main_logo_inversed` => `footer_logo`
  `footer_logo` => `post_footer_logo`
  `footer_logo_link` => `post_footer_logo_link` 


### New features:

- Add Spanish translation [@macagua] [#597](https://github.com/kitconcept/volto-light-theme/issues/597)

## 7.0.0a14 (2025-07-10)


### New features:

- Added `footer_main_logo_inversed` image field to kitconcept.footer behavior. This adds support for setting an inversed color main logo that will appear at the top of the footer address. @sneridagh [#600](https://github.com/kitconcept/volto-light-theme/issues/600)


### Internal:

- Add example content for Event Calendar block @iFlameing [#591](https://github.com/kitconcept/volto-light-theme/issues/591)

## 7.0.0a12 (2025-06-18)


### New features:

- Reintroduce an improved `Anontools` using `portal_actions`. @sneridagh [#581](https://github.com/kitconcept/volto-light-theme/issues/581)

## 7.0.0a11 (2025-06-12)


### Internal:

- Add example content of missing blocks @iRohitSingh 

## 7.0.0a10 (2025-06-10)

No significant changes.


## 7.0.0a9 (2025-06-09)

No significant changes.


## 7.0.0a8 (2025-06-06)

No significant changes.


## 7.0.0a7 (2025-06-04)


### New features:

- Update pt_BR translation. @ericof 

## 7.0.0a6 (2025-06-04)


### Internal:

- Update social media to latest to fix Redux complaining. @sneridagh 

## 7.0.0a5 (2025-06-04)

No significant changes.


## 7.0.0a4 (2025-05-22)


### New features:

- Added customizable colophon footer behavior field `footer_colophon_text`. @sneridagh 

## 6.0.1 (2025-05-15)

No significant changes.


## 6.0.0 (2025-05-14)

No significant changes.


## 6.0.0a25 (2025-05-14)

No significant changes.


## 6.0.0a24 (2025-05-06)


### New features:

- Added behavior `voltolighttheme.sticky_menu`. @sneridagh [#523](https://github.com/kitconcept/volto-light-theme/issues/523)
- Better naming for the specific kitconcept's behaviors for distributions. @sneridagh [#530](https://github.com/kitconcept/volto-light-theme/issues/530)

## 6.0.0a23 (2025-04-30)

No significant changes.


## 6.0.0a22 (2025-04-29)


### New features:

- Added `distributions.py` module. Added new behavior: `kitconcept.distributions.footer`.
  These behaviors power the "distribution" side of VLT customizations.
  @sneridagh [#525](https://github.com/kitconcept/volto-light-theme/issues/525)


### Bug fixes:

- Adjust help for fields `intranet_flag` `complementary_logo`. @sneridagh [#524](https://github.com/kitconcept/volto-light-theme/issues/524)


### Internal:

- Improve setup profiles for demo and acceptance. @sneridagh [#522](https://github.com/kitconcept/volto-light-theme/issues/522)
- Remove support for Python 3.10 and 3.11. @sneridagh [#525](https://github.com/kitconcept/volto-light-theme/issues/525)

## 6.0.0a21 (2025-04-02)


### Internal:

- Test with Plone 6.1.1. @davisagli 

## 6.0.0a20 (2025-04-01)


### New features:

- Added new fields `has_intranet_header` and `has_fat_menu` to site customization behaviors. @sneridagh [#516](https://github.com/kitconcept/volto-light-theme/issues/516)


### Internal:

- Ensures filename of source distribution follows PEP 625. @ericof 

## 6.0.0a19 (2025-03-25)

No significant changes.


## 6.0.0a18 (2025-03-21)


### New features:

- Added upgrade step for update old data structure in `footer_links` and `footer_logos`. @sneridagh [#508](https://github.com/kitconcept/volto-light-theme/issues/508)
- Install behavior to Plone site in demo profile. @sneridagh 

## 6.0.0a17 (2025-03-20)


### New features:

- Added the Site Customization behaviors. @sneridagh [#497](https://github.com/kitconcept/volto-light-theme/issues/497)
- Initial release @ericof 


### Internal:

- Update README file for the package @ericof
