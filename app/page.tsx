import Navbar from "./widgets/Navbar";
import Main from "./widgets/Main";
import News from "./widgets/News";
import NewsRank from "./widgets/NewsRank";

export default function Home() {
  return (
    <div className="pb-12">
      <Navbar />
      <div className="lg:px-32 lg:flex lg:flex-row lg:justify-center gap-8">
        <Main />
        <News />
      </div>
      <NewsRank />
    </div>
  );
}
