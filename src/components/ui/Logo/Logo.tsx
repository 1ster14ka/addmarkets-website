import { Link } from "react-router-dom";
import logo from "../../../assets/icons/logo.svg";
import s from "./Logo.module.css";

type Props = {
  className?: string;
};

const Logo = ({ className = "" }: Props) => {
  return (
    <Link to="/" className={`${s.logo} ${className}`}>
      <img src={logo} alt="AddMarkets" />
    </Link>
  );
};

export default Logo;
