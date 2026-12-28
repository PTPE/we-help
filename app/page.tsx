"use client";

import { useState } from "react";
import Answer from "./_components/Answer";
import Question from "./_components/Question";
import QuestionItem from "./_components/QuestionItem";
import qaList from "./_data/qa.json";

export default function Home() {
  const [expandedId, setExpandedId] = useState(-1);

  const handleQuestionClick = (id: number) => {
    if (id === expandedId) {
      setExpandedId(-1);
    } else setExpandedId(id);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-10/12 max-w-190 space-y-5 min-h-screen py-16 flex items-center justify-center flex-col overflow-auto">
        {qaList.map((qa) => (
          <Question isOpen={expandedId === qa.id} key={qa.id}>
            <QuestionItem
              onClick={() => handleQuestionClick(qa.id)}
              isOpen={expandedId === qa.id}
            >
              {qa.question}
            </QuestionItem>
            <Answer isOpen={expandedId === qa.id}>
              {qa.answer.map((answer) => (
                <p key={answer}>{answer}</p>
              ))}
            </Answer>
          </Question>
        ))}
      </div>
    </div>
  );
}
