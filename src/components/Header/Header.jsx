import S from "./style.module.css";
import { Logo } from "components/logo";
import logo from "assets/images/logo.png";
import { ButtonPrimary } from "components/ButtonPrimary/ButtonPrimary";
import { useNavigate } from "react-router-dom";
export function Header(props) {
  const navigate = useNavigate();
  return (
    <div className={`row ${S.container}`}>
      <div className="col-xs-12 col-sm-4">
        <Logo
          title="Notomatic"
          subtitle="Manage your notes"
          image={logo}
          onClick={() => navigate("/")}
        />
      </div>

      <div className="col-xs-12 col-sm-8 text-end">
        <ButtonPrimary onClick={() => navigate("note/new")}>
          Add note +
        </ButtonPrimary>
      </div>
    </div>
  );
}
