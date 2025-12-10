interface NewsItemProps {
  title: string;
  children: React.ReactNode;
  border?: boolean;
}

export default function NewsItem({title, children, border}: NewsItemProps) {
  return (
    <div className={`py-4 ${border && "border-b border-this-grayish-blue/70"}`}>
      <span className="text-this-off-white text-lg font-semibold cursor-pointer hover:text-this-soft-orange 2xl:text-22">
        {title}
      </span>
      <p className="text-this-grayish-blue/70 text-md 2xl:text-lg">
        {children}
      </p>
    </div>
  );
};
