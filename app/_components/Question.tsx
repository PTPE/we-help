import React from "react";

type Props = {
  children: React.ReactNode;
  isOpen: boolean;
};

export default function Question({ children, isOpen }: Props) {
  return (
    <div
      className={`w-full rounded-lg ${isOpen ? "bg-zinc-800" : "bg-zinc-900 hover:bg-zinc-800"}`}
    >
      {children}
    </div>
  );
}
