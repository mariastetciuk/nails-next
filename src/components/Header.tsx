"use client";
import { getNavLinks } from "@/data/navList";
import Link from "next/link";
import { Zilla_Slab } from "next/font/google";
import BtnOpenMenu from "./btnComponents.tsx/BtnOpenMenu";
import { useState, useEffect } from "react";
import Image from "next/image";

const zilla = Zilla_Slab({ subsets: ["latin"], weight: ["500"] });
const Header = ({ locale }: { locale: 'cs' | 'uk' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const navLinks = getNavLinks(locale)

  const handleScroll = () => {
    if (window.scrollY >= 100) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`absolute top-0 right-0 left-0 z-10 bg-transparent text-white md:py-[15px] lg:py-[50px]`}
    >
      <div className="relative container py-1 bg flex items-center gap-[150px] justify-center">
        <Link
          href={locale === 'cs' ? '/' : '/uk'}
          className="absolute -left-[0px] -top-[10px] md:-top-[25px] md:-left-[5px] lg:-top-[45px] lg:left-[60px] "
        >
          <Image src={'/logo/logo2.png'} width={150} height={100} alt="logo1" className=" md:w-[200px] md:-[150px]"/>
        </Link>
        <nav
  className="ml-auto flex items-center gap-2 whitespace-nowrap text-sm lg:order-last lg:ml-0"
  aria-label={locale === 'cs' ? 'Výběr jazyka' : 'Вибір мови'}
>
  <Link
    href="/"
    lang="cs"
    hrefLang="cs"
    aria-current={locale === 'cs' ? 'page' : undefined}
    className={locale === 'cs' ? 'font-semibold underline' : undefined}
  >
    Čeština
  </Link>

  <span aria-hidden="true">|</span>

  <Link
    href="/uk"
    lang="uk"
    hrefLang="uk"
    aria-current={locale === 'uk' ? 'page' : undefined}
    className={locale === 'uk' ? 'font-semibold underline' : undefined}
  >
    Українська
  </Link>
</nav>
        <nav className="hidden lg:block">
          <ul className={`${zilla.className} flex gap-5 text-xl`}>
            {navLinks.map(({ title, href }) => (
              <li
                key={title}
                className=" cursor-pointer"
              >
                <Link href={href} className="transition-all duration-300 hover:border-b-2 hover:border-white focus:border-white focus:border-b-2 py-4">{title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <BtnOpenMenu locale={locale}/>
      </div>
    </header>
  );
};

export default Header;
