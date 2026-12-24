import { useRef, type ReactElement } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLockup } from "./BrandMark";

interface MobileMenuProps {
  navigation: { name: string; href: string }[];
  currentPath: string;
}

export default function MobileMenu({ navigation, currentPath }: MobileMenuProps): ReactElement {
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <div className="lg:hidden">
      <button onClick={() => menu.current?.showModal()} className="grid size-10 place-items-center" aria-label="Open menu" aria-haspopup="dialog">
        <Menu size={26} />
      </button>
      <dialog ref={menu} aria-label="Site menu" className="sky m-0 h-dvh max-h-none w-full max-w-none text-ink">
        <div className="wrap flex min-h-full flex-col">
          <div className="flex h-18 items-center justify-between">
            <a href="/" className="flex"><BrandLockup /></a>
            <button onClick={() => menu.current?.close()} className="grid size-10 place-items-center" aria-label="Close menu">
              <X size={26} />
            </button>
          </div>
          <div className="my-auto flex flex-col py-8">
            {[...navigation, {name: "Custom software", href: "/custom-software"}, {name: "Let’s talk", href: "/contact"}].map(({ name, href }) => (
              <a key={href} href={href} aria-current={currentPath === href ? "page" : undefined}
                onClick={() => menu.current?.close()}
                className="flex items-center justify-between border-b border-ink/25 py-3 text-3xl font-extrabold tracking-tight aria-[current]:underline">
                {name}{currentPath === href ? <img src="/favicon.svg" width="32" height="22" alt="" /> : <ArrowUpRight size={22} />}
              </a>
            ))}
          </div>
          <a href="mailto:contact@staticfish.co.uk" className="mb-8 font-semibold">contact@staticfish.co.uk</a>
        </div>
      </dialog>
    </div>
  );
}
