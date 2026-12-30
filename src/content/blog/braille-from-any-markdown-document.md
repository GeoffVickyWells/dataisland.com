---
title: "Braille From Any Markdown Document"
description: "FusionMD 2.1 turns a Markdown document into braille in the document's own language, ready for an embosser, a braille display or a sighted proofreader. Here's what it does and why we built it."
pubDate: 2026-12-30
topics: [writing, languages, publishing]
apps: [fusionmd]
cover: /images/products/fusionmd/braille.jpg
coverAlt: "FusionMD's braille window showing a recipe handout as braille pages, with the print words under each line"
---

Most documents never reach a braille reader, and the reason is rarely that nobody cares. It's that producing braille usually means exporting the document, opening it in a separate braille program, fixing the formatting that got lost on the way, and then translating it. For a teacher with a handout due tomorrow, that's a lot of steps for one page.

FusionMD 2.1 puts braille next to Print. Write in Markdown as you always do, click **Braille**, and the document appears as braille pages, ready to save, proof or emboss.

## Formatted the way braille readers expect

Braille has its own formatting rules. Headings are centred or indented by a set number of cells, page numbers sit at the bottom right, and tables are laid out in columns with guide dots, or in a linear form when they're too wide. A document that's simply translated character by character reads like print squeezed into dots.

Because a Markdown document already says what's a heading, a list, a table or emphasis, FusionMD can apply those rules for you. You choose contracted (Grade 2) or uncontracted braille, the page size (40 cells by 25 lines is standard), double-sided pages, page numbers, and indented or blocked paragraphs.

## In the document's own language

Braille isn't one code. Unified English Braille, French braille, Spanish braille and German braille all differ. FusionMD already knows each document's language for spell checking, smart quotes and AI, so braille follows it too, across all 40 of FusionMD's languages. Translation uses liblouis, the open-source braille engine used by braille software around the world.

## Ready for embossers, displays and sighted checkers

- **Save BRF** for embossers, braille displays and notetakers. BRF is the North American standard.
- **Save PEF**, the European format, or copy Unicode braille for email.
- **Print Proof** prints the dots with the print words under each line, so a sighted teacher or editor can check the work.
- **Send to Embosser** sends the pages straight to an embosser set up on your Mac.

FusionMD also writes out each image's description in braille, and warns you about any image that has none, which is a good habit for every accessible document.

You don't need an embosser to try it. Every page is previewed on screen, and a step-by-step guide is in the [FusionMD tutorials](/tutorials/fusionmd/#t20).
