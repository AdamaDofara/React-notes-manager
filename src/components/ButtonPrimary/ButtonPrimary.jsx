import S from "./style.module.css";

export function ButtonPrimary({ children, onClick, isDisabled }) {
  return (
    <button
      onClick={onClick}
      className={`btn btn-primary ${S.button}`}
      disabled={isDisabled}
    >
      {children}
    </button>
  );
}
