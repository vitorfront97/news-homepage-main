import NewsRankItem from "../components/NewsRankItem";

export default function NewsRank() {
  return (
    <div className="p-4 flex flex-col gap-8 lg:mt-12 lg:px-8 lg:flex-row lg:gap-0 xl:px-32 xl:gap-4">
      <NewsRankItem
        src="/image-retro-pcs.jpg"
        alt="Computador antigo"
        numberRank="01"
        title="Reviving Retro PCs"
      >
        What happens when old PCs are given modern upgrades?
      </NewsRankItem>
      <NewsRankItem
        src="/image-top-laptops.jpg"
        alt="Teclado de notebook moderno"
        numberRank="02"
        title="Top 10 Laptops of 2022"
      >
        Our best picks for various needs and budgets.
      </NewsRankItem>
      <NewsRankItem
        src="/image-gaming-growth.jpg"
        alt="Mão manuseando um joystick"
        numberRank="03"
        title="The Growth of Gaming"
      >
        How the pandemic has sparked fresh opportunities.
      </NewsRankItem>
    </div>
  );
}
