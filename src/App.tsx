import React from "react";
import TemplateSidebar from "./components/TemplateSidebar.tsx";
import { TEMPLATE_RENDERERS } from "./templates/index.tsx";

declare global {
  interface Window {
    QUIZ_DATA?: {
      type?: string;
      title?: string;
      description?: string;
      [key: string]: any;
    };
  }
}

function normalizeType(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function findTemplateRenderer(typeValue: string) {
  if (!typeValue) return undefined;
  if (TEMPLATE_RENDERERS[typeValue]) {
    return TEMPLATE_RENDERERS[typeValue];
  }
  const target = normalizeType(typeValue);
  const matchedKey = Object.keys(TEMPLATE_RENDERERS).find(
    (key) => normalizeType(key) === target,
  );
  return matchedKey ? TEMPLATE_RENDERERS[matchedKey] : undefined;
}

function findTemplateData(
  quizData: NonNullable<Window["QUIZ_DATA"]>,
  typeValue: string,
) {
  const normalizedType = normalizeType(typeValue);
  const dataKey = Object.keys(quizData).find(
    (key) => key !== "type" && normalizeType(key) === normalizedType,
  );
  const templateData = dataKey ? quizData[dataKey] : undefined;
  return templateData && typeof templateData === "object" ? templateData : undefined;
}

function syncTemplateMetadata(
  quizData: NonNullable<Window["QUIZ_DATA"]>,
  typeValue: string,
) {
  const templateData = findTemplateData(quizData, typeValue);
  if (!templateData) return;

  // Several legacy templates read metadata from the root object.
  if (templateData.title) quizData.title = templateData.title;
  if (templateData.titlePrefix) quizData.titlePrefix = templateData.titlePrefix;
}

function QuizWorkspace({
  quizData,
}: {
  quizData: NonNullable<Window["QUIZ_DATA"]>;
}) {
  const [activeType, setActiveType] = React.useState(quizData.type || "");

  const handleTemplateChange = (nextType: string) => {
    // Keep legacy templates that read window.QUIZ_DATA in sync with React.
    if (window.QUIZ_DATA) {
      window.QUIZ_DATA.type = nextType;
      syncTemplateMetadata(window.QUIZ_DATA, nextType);
    }
    setActiveType(nextType);
  };

  const renderTemplate = findTemplateRenderer(activeType);

  if (!renderTemplate) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-[#f5f5f5] font-['Poppins',sans-serif]">
        <p className="text-slate-500 text-lg">
          Unknown quiz type:{" "}
          <code className="bg-slate-100 px-2 py-0.5 rounded text-sm">
            {activeType}
          </code>
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <TemplateSidebar activeType={activeType} onSelect={handleTemplateChange} />
      <main className="min-w-0 flex-1 overflow-x-hidden bg-white">
        <React.Fragment key={activeType}>
          {renderTemplate({ ...quizData, type: activeType })}
        </React.Fragment>
      </main>
    </div>
  );
}

export default function App() {
  const quizData = typeof window !== "undefined" ? window.QUIZ_DATA : undefined;

  if (!quizData) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#f5f5f5] font-['Poppins',sans-serif]">
        <p className="text-lg text-slate-500">
          No quiz data found. Make sure{" "}
          <code className="rounded bg-slate-100 px-2 py-0.5 text-sm">data.js</code>{" "}
          is loaded.
        </p>
      </div>
    );
  }

  syncTemplateMetadata(quizData, quizData.type || "");
  return <QuizWorkspace quizData={quizData} />;
}
