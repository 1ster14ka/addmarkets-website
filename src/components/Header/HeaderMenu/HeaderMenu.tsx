import { AiOutlineMail } from "react-icons/ai";
import { SlMenu } from "react-icons/sl";

import s from "./HeaderMenu.module.css";
import Logo from "../../ui/Logo/Logo";

const HeaderMenu = () => {
  return (
    <div className={s.menu}>
      <button className={s.iconButton} type="button" aria-label="Открыть меню">
        <SlMenu size={15} />
      </button>

      <Logo className={s.logo} />

      <button
        className={s.iconButton}
        type="button"
        aria-label="Открыть контакты"
      >
        <AiOutlineMail size={15} />
      </button>
    </div>
  );
};

export default HeaderMenu;
