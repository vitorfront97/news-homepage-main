import Image from "next/image";

interface menuProps {
  openMenu: boolean;
  setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Menu({ openMenu, setOpenMenu }: menuProps) {
  return (
    <div
      className={`
        w-2/3 p-8 pt-48 fixed inset-y-0 right-0 bg-this-off-white z-20
        transform transition-transform duration-300
        ${openMenu ? "translate-x-0" : "translate-x-full"}

        sm:p-4 sm:w-auto sm:static sm:inset-auto sm:transform-none sm:transition-none sm:translate-x-0
      `}
    >
      <Image
        className="h-auto w-auto absolute top-8 right-4 cursor-pointer transition-all duration-500 sm:hidden"
        onClick={() => setOpenMenu((o) => !o)}
        src="icon-menu-close.svg"
        height={0}
        width={0}
        alt={`${openMenu ? "Fechar menu" : "Menu"}`}
      />
      <ul className="flex flex-col gap-6 text-this-very-dark-blue text-[18px] sm:flex-row">
        <li className="hover:text-this-soft-red hover:cursor-pointer">Home</li>
        <li className="hover:text-this-soft-red hover:cursor-pointer">New</li>
        <li className="hover:text-this-soft-red hover:cursor-pointer">
          Popular
        </li>
        <li className="hover:text-this-soft-red hover:cursor-pointer">
          Trending
        </li>
        <li className="hover:text-this-soft-red hover:cursor-pointer">
          Categories
        </li>
      </ul>
    </div>
  );
};
