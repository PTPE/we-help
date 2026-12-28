"use client";

import { useState } from "react";
import Answer from "./_components/Answer";
import Question from "./_components/Question";
import QuestionItem from "./_components/QuestionItem";

export default function Home() {
  const [expandedId, setExpandedId] = useState(-1);

  const handleQuestionClick = (id: number) => {
    if (id === expandedId) {
      setExpandedId(-1);
    } else setExpandedId(id);
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-10/12 max-w-190">
        <Question onClick={() => handleQuestionClick(0)}>
          <QuestionItem isOpen={expandedId === 0}>
            個人簡介和申請動機
          </QuestionItem>
          <Answer isOpen={expandedId === 0}>answer</Answer>
        </Question>
      </div>
    </div>
  );
}
