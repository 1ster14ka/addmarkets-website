import s from "./Hero.module.css";

import img from "../../../assets/images/heroImg2x.png";

const marketplaces = [
  "AliExpress",
  "goods",
  "JOOM",
  "lamoda",
  "OZON",
  "TMALL",
  "Яндекс Маркет",
];

const Hero = () => {
  return (
    <section id="hero" className={s.hero}>
      <div className={`container ${s.inner}`}>
        <div className={s.content}>
          <h1 className={s.title}>
            <span>Продающий контент</span>
            <br />
            для маркетплейсов и интернет-магазинов
          </h1>

          <div className={s.description}>
            <p>
              <strong>Мы делаем:</strong> фотосъёмка на моделях, предметное и 3D
              фото, видео проходка / обзор товара и т. ч. с инфографикой.
            </p>

            <p>
              <strong>Пишем:</strong> SEO оптимизированные тексты — заголовки и
              описания для карточки товара.
            </p>

            <p>
              <strong>Создаём:</strong> фирменный стиль, дизайн и графику для
              карточки товара.
            </p>
          </div>

          <a href="#contacts" className={s.button}>
            Оставить заявку
          </a>
        </div>

        <div className={s.visual}>
          <img
            src={img}
            alt="Создание контента для маркетплейсов"
            className={s.image}
          />
        </div>
      </div>

      <div className={s.bottom}>
        <svg
          className={s.wave}
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 35 C160 -15 240 95 400 45 S650 5 800 45 S1050 95 1200 35 S1350 15 1440 40 L1440 100 L0 100 Z"
            fill="#D8EFFF"
          />
          <path
            d="M0 65 C150 10 250 110 410 65 S650 30 800 68 S1040 108 1200 58 S1350 45 1440 70 L1440 100 L0 100 Z"
            fill="#419ED4"
          />
        </svg>

        <div className={s.partners}>
          <div className={`container ${s.partnersInner}`}>
            {marketplaces.map((name) => (
              <span className={s.partner} key={name}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
