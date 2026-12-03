import React from "react";

interface AnswerBadgeProps {
  answer: string;
  visible: boolean;
}

export const AnswerBadge: React.FC<AnswerBadgeProps> = ({ answer, visible }) =>
  visible ? (
    <span className="ml-2 inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
      ✓ {answer}
    </span>
  ) : null;

export default AnswerBadge;
