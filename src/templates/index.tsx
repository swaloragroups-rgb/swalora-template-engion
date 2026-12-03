import React from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { ActivityTypesEnum } from "../types/ActivityTypes.ts";

import McqTemplate from "./mcq.jsx";
import McqWithOptionsTemplate from "./mcq-with-options.jsx";
import McqWithImagesTemplate from "./mcq-with-images.jsx";
import McqSentenceSlashTemplate from "./mcq-sentence-slash.jsx";
import CircleWordsTemplate from "./circle-words.jsx";
import CircleWordsMultipleTemplate from "./circle-words-multiple.jsx";
import ColorBoxTemplate from "./color-box.jsx";
import SentenceTickTemplate from "./sentence-tick.jsx";
import CircleUnderlineWordsTemplate from "./circle-underline-words.jsx";
import HighlightAndEraseTemplate from "./highlight-and-erase.jsx";
import FillInTheBlankTemplate from "./fill-in-the-blank.jsx";
import CompleteFibTemplate from "./complete-fib.jsx";
import TableFibTemplate from "./table-fib.jsx";
import FibCorrectIncorrectTemplate from "./fib-correct-incorrect.jsx";
import OneFibTemplate from "./one-fib.jsx";
import SimpleFibImageTemplate from "./simple-fib-image.jsx";
import FibWithSimpleTemplate from "./fib-with-simple.jsx";
import FibWordBankTemplate from "./fib-word-bank.jsx";
import FibSentenceBlanksTemplate from "./fib-sentence-blanks.jsx";
import SentenceCorrectionTemplate from "./sentence-correction.jsx";
import FibAbilityChartTemplate from "./fib-ability-chart.jsx";
import EssayPlanFillTemplate from "./essay-plan-fill.jsx";
import ImgFillInBlankTemplate from "./img-fillin-blanks.jsx";
import WordFormationTemplate from "./word-formation.jsx";
import RhymingWordsTemplate from "./rhyming-words.jsx";
import SingularPluralTemplate from "./singular-plural.jsx";
import DndWithImgTemplate from "./dnd-with-img.jsx";
import ArrangeOrderTemplate from "./arrange-order.jsx";
import GroupSortingTemplate from "./group-sorting.jsx";
import MatchingImageTemplate from "./matching-image.jsx";
import MatchingImage3ColTemplate from "./matching-image-3col.jsx";
import MatchingTextNumberTemplate from "./matching-text-number.jsx";
import MatchingTextLetterTemplate from "./matching-text-letter.jsx";
import MatchActivityTemplate from "./match-activity.jsx";
import UnderlineWordsTemplate from "./underline-words.jsx";
import TrueOrFalseTemplate from "./true-or-false.jsx";
import AlphabeticalOrderTemplate from "./alphabetical-order.jsx";
import AlphabeticalSentenceTemplate from "./alphabetical-sentence.jsx";
import PictureDescriptionMatchTemplate from "./picture-description-match.jsx";
import SleepDebatePhrasalTemplate from "./sleep-debate-phrasal-verbs.jsx";
import CategorizeSentenceTemplate from "./categorize-sentence.jsx";
import FormingWordsTemplate from "./forming-words.jsx";
import WriteOppositesTemplate from "./write-opposites.jsx";
import ListenAndPlayTemplate from "./listen-and-play.jsx";
import SelectAndTickTemplate from "./select-and-tick.jsx";
import ListenAndNumberTemplate from "./listen-number.jsx";
import CompoundNounsPicturesTemplate from "./compound-nouns-pictures.jsx";
import ChartTableTemplate from "./chart-table.jsx";
import FibAlphabetTemplate from "./fib-alphabet.tsx";
import FibWithInlineTemplate from "./fib-with-inline.tsx";

function withDnd(Component: React.ComponentType<any>) {
  return function DndWrapped(props: any) {
    return (
      <DndProvider backend={HTML5Backend}>
        <Component {...props} />
      </DndProvider>
    );
  };
}

const ChartTableAny = ChartTableTemplate as React.ComponentType<any>;

const ArrangeOrderWithDnd = withDnd(ArrangeOrderTemplate);
const GroupSortingWithDnd = withDnd(GroupSortingTemplate);
const MatchingImageWithDnd = withDnd(MatchingImageTemplate);
const MatchingImage3ColWithDnd = withDnd(MatchingImage3ColTemplate);
const MatchingTextNumberWithDnd = withDnd(MatchingTextNumberTemplate);

/**
 * Maps every ActivityTypesEnum value to a render function `(quizData) => ReactNode`.
 * To customize a template, edit its corresponding file in `src/templates/`.
 */
export const TEMPLATE_RENDERERS: Record<string, (data?: any) => React.ReactNode> = {
  [ActivityTypesEnum.MCQ]: () => <McqTemplate />,
  [ActivityTypesEnum.MCQ_WITH_OPTIONS]: () => <McqWithOptionsTemplate />,
  [ActivityTypesEnum.MCQ_WITH_IMAGES]: () => <McqWithImagesTemplate />,
  [ActivityTypesEnum.MCQ_SENTENCE_SLASH]: () => <McqSentenceSlashTemplate />,
  [ActivityTypesEnum.CIRCLE_WORDS]: () => <CircleWordsTemplate />,
  [ActivityTypesEnum.CIRCLE_WORDS_MULTIPLE]: (data) => (
    <CircleWordsMultipleTemplate data={data?.circle_rhyming_words} />
  ),
  [ActivityTypesEnum.COLOR_BOX]: () => <ColorBoxTemplate />,
  [ActivityTypesEnum.SENTENCE_TICK]: (data) => (
    <SentenceTickTemplate data={data?.sentence_tick} />
  ),
  [ActivityTypesEnum.CIRCLE_UNDERLINE_WORDS]: () => <CircleUnderlineWordsTemplate />,
  [ActivityTypesEnum.HIGHLIGHT_AND_ERASE]: () => <HighlightAndEraseTemplate />,
  [ActivityTypesEnum.FIB]: () => <FillInTheBlankTemplate />,
  [ActivityTypesEnum.FIB_COMPLETE]: () => <CompleteFibTemplate />,
  [ActivityTypesEnum.FIB_TABLE]: () => <TableFibTemplate />,
  [ActivityTypesEnum.FIB_CORRECT_INCORRECT]: () => <FibCorrectIncorrectTemplate />,
  [ActivityTypesEnum.FIB_ONE]: () => <OneFibTemplate />,
  [ActivityTypesEnum.FIB_SIMPLE_IMAGE]: () => <SimpleFibImageTemplate />,
  [ActivityTypesEnum.FIB_WITH_SIMPLE]: () => <FibWithSimpleTemplate />,
  [ActivityTypesEnum.FIB_WORD_BANK]: () => <FibWordBankTemplate />,
  [ActivityTypesEnum.FIB_SENTENCE_BLANKS]: () => <FibSentenceBlanksTemplate />,
  [ActivityTypesEnum.SENTENCE_CORRECTION]: () => <SentenceCorrectionTemplate />,
  [ActivityTypesEnum.FIB_ABILITY_CHART]: () => <FibAbilityChartTemplate />,
  [ActivityTypesEnum.ESSAY_PLAN_FILL]: () => <EssayPlanFillTemplate />,
  [ActivityTypesEnum.IMG_FILL_IN_BLANK]: () => <ImgFillInBlankTemplate />,
  [ActivityTypesEnum.WORD_FORMATION]: () => <WordFormationTemplate />,
  [ActivityTypesEnum.NAME_PICTURE]: () => <FibWithSimpleTemplate />,
  [ActivityTypesEnum.RHYMING_WORDS]: (data) => (
    <RhymingWordsTemplate data={data?.rhyming_words} />
  ),
  [ActivityTypesEnum.SINGULAR_PLURAL]: (data) => (
    <SingularPluralTemplate data={data?.singular_plural} />
  ),
  [ActivityTypesEnum.DND]: () => <DndWithImgTemplate />,
  [ActivityTypesEnum.ARRANGE_ORDER]: () => <ArrangeOrderWithDnd />,
  [ActivityTypesEnum.GROUP_SORTING]: () => <GroupSortingWithDnd />,
  [ActivityTypesEnum.MATCHING_IMAGE]: () => <MatchingImageWithDnd />,
  [ActivityTypesEnum.MATCHING_IMAGE_3COL]: () => <MatchingImage3ColWithDnd />,
  [ActivityTypesEnum.MATCHING_TEXT_NUMBER]: () => <MatchingTextNumberWithDnd />,
  [ActivityTypesEnum.MATCHING_TEXT_LETTER]: (data) => (
    <MatchingTextLetterTemplate data={data?.match_rhyming_words} />
  ),
  [ActivityTypesEnum.MATCH_ACTIVITY]: () => <MatchActivityTemplate />,
  [ActivityTypesEnum.UNDERLINE_WORDS]: () => <UnderlineWordsTemplate />,
  [ActivityTypesEnum.TRUE_AND_FALSE]: () => <TrueOrFalseTemplate />,
  [ActivityTypesEnum.ALPHABETICAL_ORDER]: (data) => (
    <AlphabeticalOrderTemplate data={data?.alphabetical_order} />
  ),
  [ActivityTypesEnum.ALPHABETICAL_SENTENCE]: () => <AlphabeticalSentenceTemplate />,
  [ActivityTypesEnum.PICTURE_DESCRIPTION_MATCH]: () => (
    <PictureDescriptionMatchTemplate />
  ),
  [ActivityTypesEnum.SLEEP_DEBATE_PHRASAL]: () => <SleepDebatePhrasalTemplate />,
  [ActivityTypesEnum.CATEGORIZE_SENTENCE]: (data) => (
    <CategorizeSentenceTemplate data={data?.categorize_sentence} />
  ),
  [ActivityTypesEnum.FORMING_WORDS]: (data) => (
    <FormingWordsTemplate data={data?.forming_words} />
  ),
  [ActivityTypesEnum.WRITE_OPPOSITES]: (data) => (
    <WriteOppositesTemplate data={data?.write_opposites} />
  ),
  [ActivityTypesEnum.LISTEN_AND_PLAY]: (data) => (
    <ListenAndPlayTemplate data={data?.listen_and_play} />
  ),
  [ActivityTypesEnum.SELECT_AND_TICK]: () => <SelectAndTickTemplate />,
  [ActivityTypesEnum.LISTEN_AND_NUMBER]: () => <ListenAndNumberTemplate />,
  [ActivityTypesEnum.COMPOUND_NOUNS_PICTURES]: () => (
    <CompoundNounsPicturesTemplate />
  ),
  [ActivityTypesEnum.FIB_SIMPLE]: () => <FibWithSimpleTemplate />,
  [ActivityTypesEnum.FIB_ALPHABET]: () => <FibAlphabetTemplate />,
  [ActivityTypesEnum.FIB_WITH_INLINE]: () => <FibWithInlineTemplate />,
  [ActivityTypesEnum.CHART_TABLE]: (data) => (
    <ChartTableAny
      title={data?.chart_table?.title}
      wordBank={data?.chart_table?.wordBank}
      categories={data?.chart_table?.categories}
      correctAnswers={data?.chart_table?.correctAnswers}
    />
  ),

  // Data-key aliases so using any data.js object key in QUIZ_DATA.type works directly
  fib_with_OneBlank: () => <OneFibTemplate />,
  fib_with_img: () => <FillInTheBlankTemplate />,
  fib_with_table: () => <TableFibTemplate />,
  Fib_Simple_Image: () => <SimpleFibImageTemplate />,
  circle_rhyming_words: (data) => (
    <CircleWordsMultipleTemplate data={data?.circle_rhyming_words} />
  ),
  matching_image_number: () => <MatchingTextNumberWithDnd />,
  match_rhyming_words: (data) => (
    <MatchingTextLetterTemplate data={data?.match_rhyming_words} />
  ),
  ability_chart_fill: () => <FibAbilityChartTemplate />,
  number_activity: () => <ListenAndNumberTemplate />,
};

export const AVAILABLE_TEMPLATE_TYPES = Object.keys(TEMPLATE_RENDERERS);
