import React from "react";
import ToggleIcon from "./ToggleIcon";

type Props = {
  children: React.ReactNode;
  isOpen: boolean;
};
export default function QuestionItem({ children, isOpen }: Props) {
  return (
    <div className="cursor-pointer w-full flex items-center justify-between">
      {children} <ToggleIcon isOpen={isOpen} />
    </div>
  );
}
