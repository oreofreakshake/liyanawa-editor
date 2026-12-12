import { Card } from "@/components/site";
import {
  CardIcon,
  GrammarFix,
  RewritePanel,
  Stage,
  Suggestion,
  TonePanel,
} from "@/components/visuals";

const small = "h-[12rem]";

export function CheckerFeatures() {
  return (
    <>
      <div className="grid gap-3 md:grid-cols-2">
        <Card
          title="Spelling"
          text="Finds misspelled Dhivehi and English words, including missing fili and sukun, and suggests the right word."
          visual={
            <Stage tone="lagoon">
              <Suggestion />
            </Stage>
          }
        />
        <Card
          title="Grammar and style"
          text="Catches grammar mistakes and unclear wording, and shows a clearer way to say it."
          visual={
            <Stage tone="dusk">
              <GrammarFix />
            </Stage>
          }
        />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card
          title="Dhivehi and English together"
          text="English names and terms are never marked as Dhivehi mistakes."
          visualClass={small}
          visual={
            <Stage>
              <CardIcon icon="languages" />
            </Stage>
          }
        />
        <Card
          title="Personal dictionary"
          text="Add names and terms once, and they are never marked again."
          visualClass={small}
          visual={
            <Stage>
              <CardIcon icon="dictionary" />
            </Stage>
          }
        />
        <Card
          title="Works offline"
          text="Spelling is checked on your computer, with or without internet."
          visualClass={small}
          visual={
            <Stage>
              <CardIcon icon="offline" />
            </Stage>
          }
        />
        <Card
          title="Every app"
          text="Word, Outlook, Gmail, Google Docs and anything else you type in."
          visualClass={small}
          visual={
            <Stage>
              <CardIcon icon="apps" />
            </Stage>
          }
        />
      </div>
    </>
  );
}

export function CheckerTools() {
  return (
    <>
      <div className="grid gap-3 md:grid-cols-2">
        <Card
          title="Clarity and tone"
          text="See how your writing sounds, and change it to formal, friendly or direct in one click."
          visual={
            <Stage tone="sand">
              <TonePanel />
            </Stage>
          }
        />
        <Card
          title="Rewrites and translation"
          text="Rewrite a sentence or paragraph, or translate between Dhivehi and English, without leaving your app."
          visual={
            <Stage tone="reef">
              <RewritePanel />
            </Stage>
          }
        />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Card
          title="Plagiarism checker"
          text="Find text that matches other sources, with a link to each one."
          visualClass={small}
          visual={
            <Stage>
              <CardIcon icon="plagiarism" soon />
            </Stage>
          }
        />
        <Card
          title="AI detector"
          text="See which parts of a document may have been written by AI."
          visualClass={small}
          visual={
            <Stage>
              <CardIcon icon="detector" soon />
            </Stage>
          }
        />
        <Card
          title="Citation finder"
          text="Find sources for your claims and add citations in one click."
          visualClass={small}
          visual={
            <Stage>
              <CardIcon icon="citation" soon />
            </Stage>
          }
        />
      </div>
    </>
  );
}
