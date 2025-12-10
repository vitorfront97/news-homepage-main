import Image from "next/image";

interface newsRankProps {
  src: string;
  alt: string;
  numberRank: string;
  title: string;
  children: React.ReactNode;
};

export default function NewsRankItem({src, alt, numberRank, title, children}: newsRankProps) {
  return (
    <div className="flex flex-row gap-4 items-start">
      <Image
          className="object-cover lg:h-auto lg:w-1/3 xl:w-[132px]"
          src={src}
          height={0}
          width={92}
          alt={alt}
        />
      <div className="flex flex-col gap-1 lg:h-full xl:justify-between">
        <span className="text-this-soft-red text-2xl font-bold xl:text-4xl">{numberRank}</span>
        <span className="text-this-very-dark-blue text-lg font-bold xl:text-xl">
          {title}
        </span>
        <p className="text-this-dark-grayish-blue text-md lg:text-sm xl:text-lg">
          {children}
        </p>
      </div>
    </div>
  );
}
