type Props = {
  children: React.ReactNode;
  isOpen: boolean;
};
export default function Answer({ children, isOpen }: Props) {
  return (
    <div
      className={`transition-all grid duration-300 ${isOpen ? "grid-rows-[1fr] pt-2" : "grid-rows-[0fr]"}`}
    >
      <p className="overflow-hidden space-y-2 ">{children}</p>
    </div>
  );
}
