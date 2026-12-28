import React from "react";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
};

export default function Question({ children, onClick }: Props) {
  return (
    <div onClick={onClick} className="w-full border-y px-4 py-2 ">
      {children}
    </div>
  );
}
