import { ModeToggle } from "@/components/ui/mode-toggle";
import AddPostBtn from "./AddPostBtn";
import Username from "./Username";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className=" dark:bg-card p-4 border-b border-border">
      <div className="app-container flex items-center gap-2 justify-between">
        <Link
          to={"/"}
          className="group flex items-center gap-2.5 rounded-xl py-1 pe-2 ">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-accent to-[#77ff1d] text-white ">
            <span data-icon="menu" data-icon-size="20" data-icon-stroke="2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                focusable="false">
                <line x1="4" x2="20" y1="12" y2="12"></line>
                <line x1="4" x2="20" y1="6" y2="6"></line>
                <line x1="4" x2="20" y1="18" y2="18"></line>
              </svg>
            </span>
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight">
              منشورات
            </span>
            <span
              className="block text-[10.5px] font-medium text-ink-muted"
              dir="ltr">
              React Query Practice API
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          {/* <Username /> */}
          <AddPostBtn />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
