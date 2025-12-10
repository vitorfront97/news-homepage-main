import NewsItem from "../components/NewsItem";

export default function News() {
  return (
    <div className="mt-10 m-4 pb-6 p-4 flex flex-col justify-evenly bg-this-very-dark-blue lg:m-0 lg:w-1/3 xl:px-8">
      <div>
        <h1 className="text-this-soft-orange text-2xl font-semibold xl:text-5xl">New</h1>
      </div>
      <div className="flex flex-col">
        <NewsItem title="Hydrogen VS Electric Cars" border={true}>
          Will hydrogen-fueled cars ever catch up to EVs?
        </NewsItem>
        <NewsItem title="The Downsides of AI Artistry" border={true}>
          What are the possible adverse effects of on-demand AI image generation?
        </NewsItem>
        <NewsItem title="Is VC Funding Drying Up?">
          Private funding by VC firms is down 50% YOY. We take a look at what that means.
        </NewsItem>
      </div>
    </div>
  );
};