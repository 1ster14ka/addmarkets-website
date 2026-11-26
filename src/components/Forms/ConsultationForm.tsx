import { useState, type FormEvent } from "react";
import s from "./ConsultationForm.module.css";

const ConsultationForm = () => {
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // TODO: Подключить отправку заявки на сервер.
    setMessage("Отправка пока не подключена. Данные не отправлены.");
  };

  return (
    <form className={s.form} onSubmit={handleSubmit}>
      <div className={s.heading}>
        <h3 className={s.title}>Получить консультацию</h3>

        <p className={s.description}>
          Заполните форму и оператор "AddMarkets" свяжется с Вами в ближайшее
          время
        </p>
      </div>

      <div className={s.fields}>
        <div className={s.field}>
          <label htmlFor="consultation-name" className={s.visuallyHidden}>
            Имя
          </label>
          <input
            id="consultation-name"
            name="name"
            type="text"
            placeholder="Имя *"
            autoComplete="name"
            required
            className={s.input}
          />
        </div>

        <div className={s.field}>
          <label htmlFor="consultation-phone" className={s.visuallyHidden}>
            Телефон
          </label>
          <input
            id="consultation-phone"
            name="phone"
            type="tel"
            placeholder="Телефон *"
            autoComplete="tel"
            required
            className={s.input}
          />
        </div>

        <div className={s.field}>
          <label htmlFor="consultation-email" className={s.visuallyHidden}>
            E-mail
          </label>
          <input
            id="consultation-email"
            name="email"
            type="email"
            placeholder="E-mail"
            autoComplete="email"
            className={s.input}
          />
        </div>

        <div className={s.field}>
          <label htmlFor="consultation-website" className={s.visuallyHidden}>
            Ссылка на сайт
          </label>
          <input
            id="consultation-website"
            name="website"
            type="url"
            placeholder="Ссылка на сайт"
            className={s.input}
          />
        </div>
      </div>

      <button type="submit" className={s.submitButton}>
        Оставить заявку
      </button>

      <label className={s.agreement}>
        <input
          type="checkbox"
          name="privacyConsent"
          required
          className={s.checkbox}
        />
        <span className={s.agreementText}>
          С{" "}
          <a href="/privacy-policy" className={s.privacyLink}>
            Политикой конфиденциальности
          </a>{" "}
          ознакомлен
        </span>
      </label>

      {message && (
        <p className={s.status} role="status">
          {message}
        </p>
      )}
    </form>
  );
};

export default ConsultationForm;
