import ConsultationForm from "../../Forms/ConsultationForm";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

import s from "./Benefits.module.css";

const benefits = [
  {
    id: 1,
    text: "Мы используем все инструменты при подготовке контента, которые помогут Вашему Товару выйти в ТОПы поисковой выдачи маркетплейсов, а также Яндекс и Google",
  },
  {
    id: 2,
    text: "Мы изготовили более 10.000 карточек товара",
  },
  {
    id: 3,
    text: "Мы знаем как поднять CTR Вашей карточки Товара",
  },
  {
    id: 4,
    text: "Мы соблюдаем все условия маркетплейсов",
  },
  {
    id: 5,
    text: "Мы принимаем заказы со всей страны",
  },
  {
    id: 6,
    text: "Заказывая весь комплекс работ по контенту у нас Вы экономите в деньгах, времени и нервах, и получаете надёжного партнёра Вашего бизнеса",
  },
  {
    id: 7,
    text: "Благодаря качественно проработанному контенту, органическая выдача карточки Товара повышается на сотни процентов, что в свою очередь сэкономит Вам кругленькую сумму на покупку отзывов, рекламных компаний и других способов продвижения",
  },
];

const Benefits = () => {
  return (
    <section id="benefits" className={s.benefits}>
      <div className="container">
        <div className={s.heading}>
          <h2 className={s.title}>Почему с нами выгодно?</h2>

          <p className={s.subtitle}>
            <span className={s.addMarkets}>AddMarkets</span> - Ваш контент
            отдел.
          </p>
        </div>

        <div className={s.content}>
          <ul className={s.list}>
            {benefits.map((benefit) => (
              <li className={s.listItem} key={benefit.id}>
                <IoMdCheckmarkCircleOutline
                  className={s.icon}
                  aria-hidden="true"
                />

                <p className={s.itemText}>{benefit.text}</p>
              </li>
            ))}
          </ul>

          <div className={s.formWrapper}>
            <ConsultationForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
