import s from "./Services.module.css";

import modelsImg from "../../../assets/images/services/models.svg";
import designImg from "../../../assets/images/services/design.svg";
import flatlayImg from "../../../assets/images/services/flatlay.svg";
import photoImg from "../../../assets/images/services/image-photo.svg";
import mannequinImg from "../../../assets/images/services/mannequin.svg";
import photo360Img from "../../../assets/images/services/photo-360.svg";
import productImg from "../../../assets/images/services/product.svg";
import seoImg from "../../../assets/images/services/seo.svg";
import videoImg from "../../../assets/images/services/video.svg";

const services = [
  {
    id: 1,
    title: "Фото на моделях",
    price: 200,
    image: modelsImg,
    lineWidth: 28,
  },
  {
    id: 2,
    title: "Предметная фотосъёмка",
    price: 150,
    image: productImg,
    lineWidth: 25,
  },
  { id: 3, title: "Видео", price: 790, image: videoImg, lineWidth: 73 },
  {
    id: 4,
    title: "Дизайн карточек товара и инфографика",
    price: 200,
    image: designImg,
    lineWidth: 40,
  },
  { id: 5, title: "Текст + SEO", price: 90, image: seoImg, lineWidth: 20 },
  { id: 6, title: "Фото 360", price: 250, image: photo360Img, lineWidth: 33 },
  {
    id: 7,
    title: "Фотосъёмка в раскладку",
    price: 150,
    image: flatlayImg,
    lineWidth: 45,
  },
  {
    id: 8,
    title: "Фото на невидимом манекене",
    price: 150,
    image: mannequinImg,
    lineWidth: 35,
  },
  {
    id: 9,
    title: "Имиджевая фотосъёмка",
    price: 500,
    image: photoImg,
    lineWidth: 60,
  },
];

const Services = () => {
  return (
    <section id="services" className={s.services}>
      <div className="container">
        <div className={s.heading}>
          <h2 className={s.title}>Наши услуги</h2>
        </div>

        <div className={s.grid}>
          {services.map((service) => (
            <article className={s.card} key={service.id}>
              <div className={s.cardContent}>
                <p className={s.price}>
                  <span className={s.priceFrom}>от</span>
                  <strong className={s.priceValue}>{service.price}</strong>
                  <sup className={s.currency}>₽</sup>
                </p>

                <div className={s.priceLine}>
                  <span
                    className={s.priceLineFill}
                    style={{ width: `${service.lineWidth}%` }}
                  />
                </div>

                <h3 className={s.cardTitle}>{service.title}</h3>
              </div>

              <div className={s.imageWrapper}>
                <img
                  src={service.image}
                  alt=""
                  className={s.cardImage}
                  loading="lazy"
                />
              </div>
            </article>
          ))}

          <div className={s.action}>
            <a href="#benefits" className={s.button}>
              Заказать расчёт стоимости
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
