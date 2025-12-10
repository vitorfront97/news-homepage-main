import Image from "next/image";

export default function Main() {
  return (
    <div className="px-4 flex flex-col items-center gap-8 lg:p-0 lg:w-2/3 lg:items-start">
      <div>
        <picture>
          <source
            media="(min-width: 640px)"
            srcSet="/image-web-3-desktop.jpg"
          />
          <Image
            className="h-auto w-full"
            src="/image-web-3-mobile.jpg"
            height={0}
            width={375}
            alt=""
          />
        </picture>
      </div>
      <div className="flex flex-col items-start gap-4 lg:w-full lg:flex-row">
        <h1 className="text-this-very-dark-blue text-5xl font-extrabold lg:w-1/2">
          The Bright Future of Web 3.0?
        </h1>
        <div className="h-full flex flex-col items-start justify-between gap-4 lg:w-1/2">
          <p className="text-this-dark-grayish-blue">
            We dive into the next evolution of the web that claims to put the
            power of the platforms back into the hands of the people. But is it
            really fulfilling its promise?
          </p>
          <button className="py-2 px-12 bg-this-soft-red text-this-very-dark-blue font-semibold tracking-wider cursor-pointer transition-colors duration-200 hover:bg-this-very-dark-blue hover:text-this-grayish-blue">
            READ MORE
          </button>
        </div>
      </div>
    </div>
  );
}
