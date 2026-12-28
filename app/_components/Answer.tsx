type Props = {
  children: React.ReactNode;
  isOpen: boolean;
};
export default function Answer({ children, isOpen }: Props) {
  return (
    <div
      className={`transition-all px-4 grid duration-300 text-zinc-300 leading-6 ${isOpen ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"}`}
    >
      <div className="overflow-hidden space-y-2 ">{children}</div>
    </div>
  );
}
