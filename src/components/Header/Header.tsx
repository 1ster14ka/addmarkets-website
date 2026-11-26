// import Logo from "../ui/Logo/Logo";
import HeaderMenu from "./HeaderMenu/HeaderMenu";

import s from "./Header.module.css";
import { useEffect, useState } from "react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");

    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting);
      },
      {
        threshold: 0,
      },
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  return (
    <header className={`${s.header} ${isScrolled ? s.scrolled : ""}`}>
      <div className={`container ${s.inner}`}>
        {/* <Logo className={s.logo} /> */}
        <HeaderMenu />

        <nav className={s.navigation}>
          <a href="#marketplaces">Маркетплейсы</a>
          <a href="#content">Контент ▾</a>
          <a href="#design">Дизайн ▾</a>
          <a href="#contacts">Контакты</a>
        </nav>

        <div className={s.actions}>
          <a href="#contacts" className={s.callback}>
            ОБРАТНЫЙ ЗВОНОК
          </a>
          <a href="tel:+48731116342" className={s.phone}>
            +48 731 116 342
          </a>
        </div>
      </div>
      {/* <HeaderMenu /> */}
    </header>
  );
};

export default Header;
