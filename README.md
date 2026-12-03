# template_engion

React + TypeScript + Vite + Tailwind CSS v4 interactive template engine.

## How It Works

`public/data.js` provides `window.QUIZ_DATA`, and `src/App.tsx` renders the selected template. The left **Choose Template** sidebar lets users switch between all registered activity templates without reloading the page. Both `ActivityTypesEnum` values (e.g. `"alphabetical-sentence"`) and data keys (e.g. `"alphabetical_sentence"`, `"fib_with_img"`) are supported.

## Project Structure

```text
public/
  data.js       # Quiz content and media references
  images/       # Static image assets
  audio/        # Static audio assets
src/
  components/   # Shared UI such as the template sidebar
  templates/    # Individual activity templates
  styles/       # Global application styles
  App.tsx       # Workspace layout and template switching
  main.tsx      # React entry point
```

Vite copies everything in `public/` into the production output. The data file resolves media relative to its own URL, so the same structure works in local development, the build output, and GitHub Pages.

## Commands

```bash
npm install
npm run dev        # Start Vite dev server
npm run typecheck  # Run TypeScript check (tsc --noEmit)
npm run build      # Typecheck + build dist/app.js, dist/my-app.css, dist/index.html
```

## Template Reference (UI -> `type` -> File)

| UI / PDF Name | `type` / `data.js` Key | Component File |
|---|---|---|
| MCQ | `mcq` | `src/templates/mcq.jsx` |
| Mcq with options | `mcq-with-options` / `mcq_with_options` | `src/templates/mcq-with-options.jsx` |
| MCQ-Image | `mcq-with-images` / `mcq_with_images` | `src/templates/mcq-with-images.jsx` |
| MCQ-Slash / Mcq with slash | `mcq-sentence-slash` / `mcq_sentence_slash` | `src/templates/mcq-sentence-slash.jsx` |
| Circle words | `circle-words` / `circle_words` | `src/templates/circle-words.jsx` |
| Circle multiple words | `circle-words-multiple` / `circle_rhyming_words` | `src/templates/circle-words-multiple.jsx` |
| Underline and circle | `circle-underline-words` / `circle_underline_words` | `src/templates/circle-underline-words.jsx` |
| Color box | `color-box` / `color_box` | `src/templates/color-box.jsx` |
| Underline and tick | `sentence-tick` / `sentence_tick` | `src/templates/sentence-tick.jsx` |
| Highlight Question / Highlight sentence | `highlight-and-erase` / `highlight_and_erase` | `src/templates/highlight-and-erase.jsx` |
| FIB - Image / Fill in the blanks With image | `fill-in-the-blank` / `fib_with_img` | `src/templates/fill-in-the-blank.jsx` |
| Fill in the blanks (Complete) | `complete-fib` | `src/templates/complete-fib.jsx` |
| Fill in the blanks With Table | `table-fib` / `fib_with_table` | `src/templates/table-fib.jsx` |
| Simple-FIB / Fill in the blanks simple | `fib_with_Simple` / `simple-fib` / `name_pictures` | `src/templates/fib-with-simple.jsx` |
| FIB (One blank) | `one-fib` / `fib_with_OneBlank` | `src/templates/one-fib.jsx` |
| Fill in the blanks With image (unscramble) | `SimpleFibImage` / `Fib_Simple_Image` | `src/templates/simple-fib-image.jsx` |
| FIB-Missing_alphabet | `fib_alphabet` | `src/templates/fib-alphabet.tsx` |
| FIB Inline | `fib_with_InLine` | `src/templates/fib-with-inline.tsx` |
| FIB Word Bank | `fib-word-bank` / `fib_word_bank` | `src/templates/fib-word-bank.jsx` |
| FIB Sentence Blanks | `fib-sentence-blanks` / `fib_sentence_blanks` | `src/templates/fib-sentence-blanks.jsx` |
| Rewrite words (capital) / Sentence correction | `sentence-correction` / `sentence_correction` | `src/templates/sentence-correction.jsx` |
| Fib-Missing_Letters / Word formation | `word-formation` / `word_formation` | `src/templates/word-formation.jsx` |
| FIB Correct/Incorrect | `fib-correct-incorrect` / `fib_correct_incorrect` | `src/templates/fib-correct-incorrect.jsx` |
| Fib with image (Word bank) | `img-fillin-blanks` / `img_fillin_blanks` | `src/templates/img-fillin-blanks.jsx` |
| FIB Ability Chart | `fib-ability-chart` / `ability_chart_fill` | `src/templates/fib-ability-chart.jsx` |
| Essay Plan Fill | `essay-plan-fill` / `essay_plan_fill` | `src/templates/essay-plan-fill.jsx` |
| Drag & Drop with Image | `dnd-with-img` / `dnd_with_img` | `src/templates/dnd-with-img.jsx` |
| Rearrange words / Arrange order | `arrange-order` / `arrange_order` | `src/templates/arrange-order.jsx` |
| Group sorting | `group-sorting` / `group_sorting` | `src/templates/group-sorting.jsx` |
| Match two columns | `matching-image` / `matching_image` | `src/templates/matching-image.jsx` |
| Match sentence with three column | `matching-image-3col` / `matching_image_3col` | `src/templates/matching-image-3col.jsx` |
| Match with Text/Number and Image | `matching-text-number` / `matching_image_number` | `src/templates/matching-text-number.jsx` |
| Number matching | `matching-text-letter` / `match_rhyming_words` | `src/templates/matching-text-letter.jsx` |
| Match | `match_activity` | `src/templates/match-activity.jsx` |
| Underline / Underline sentence | `underline-words` / `underline_words` | `src/templates/underline-words.jsx` |
| True false | `true-or-false` / `true_or_false` | `src/templates/true-or-false.jsx` |
| Alphabetical order | `alphabetical-order` / `alphabetical_order` | `src/templates/alphabetical-order.jsx` |
| Alphabetical sentence | `alphabetical-sentence` / `alphabetical_sentence` | `src/templates/alphabetical-sentence.jsx` |
| Picture description match | `picture-description-match` / `picture_description_match` | `src/templates/picture-description-match.jsx` |
| Sleep debate phrasal verbs | `sleep-debate-phrasal-verbs` / `sleep_debate_phrasal_verbs` | `src/templates/sleep-debate-phrasal-verbs.jsx` |
| Categorize sentences | `categorize-sentence` / `categorize_sentence` | `src/templates/categorize-sentence.jsx` |
| Rearrange letters / Forming words | `forming-words` / `forming_words` | `src/templates/forming-words.jsx` |
| Rhyming words | `rhyming-words` / `rhyming_words` | `src/templates/rhyming-words.jsx` |
| Fill in the blanks images (opp. Words) | `write-opposites` / `write_opposites` | `src/templates/write-opposites.jsx` |
| Singular / Plural | `singular-plural` / `singular_plural` | `src/templates/singular-plural.jsx` |
| Listen and play | `listen-and-play` / `listen_and_play` | `src/templates/listen-and-play.jsx` |
| Select the correct answer with image | `select-and-tick` / `select_and_tick` | `src/templates/select-and-tick.jsx` |
| Listen and number | `listen-number` / `number_activity` | `src/templates/listen-number.jsx` |
| Compound nouns pictures | `compound-nouns-pictures` / `compound_nouns_pictures` | `src/templates/compound-nouns-pictures.jsx` |
| Chart table | `chart-table` / `chart_table` | `src/templates/chart-table.jsx` |
