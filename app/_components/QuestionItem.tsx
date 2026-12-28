import React from "react";
import ToggleIcon from "./ToggleIcon";

type Props = {
  children: React.ReactNode;
  isOpen: boolean;
  onClick?: () => void;
};
export default function QuestionItem({ children, onClick, isOpen }: Props) {
  return (
    <div
      className={`cursor-pointer w-full px-4 py-4 flex items-center justify-between ${isOpen ? "text-teal-300" : "text-zinc-100"}`}
      onClick={onClick}
    >
      {children} <ToggleIcon isOpen={isOpen} />
    </div>
  );
}
