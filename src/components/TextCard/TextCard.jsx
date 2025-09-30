import { useState } from "react";
import S from "./style.module.css";
import { Trash as TrashIcon } from "react-bootstrap-icons";

export function TextCard({ title, subtitle, content, onClickTrash, onClick }) {
  const [iscardHover, setIsCardHover] = useState(false);
  const [isTrashover, setIsTrashHover] = useState(false);
  function onClickTrash_(e) {
    onClickTrash();
    e.stopPropagation();
  }
  return (
    <div
      onClick={onClick}
      className={`card ${S.container}`}
      onMouseEnter={() => setIsCardHover(true)}
      onMouseLeave={() => setIsCardHover(false)}
      style={{ borderColor: iscardHover ? "#0d6efd" : "transparent" }}
    >
      <div className="card-body">
        <div className={S.title_row}>
          <h5 className="card-title">{title}</h5>
          <TrashIcon
            onClick={onClickTrash_}
            size={20}
            onMouseEnter={() => {
              setIsTrashHover(true);
            }}
            onMouseLeave={() => setIsTrashHover(false)}
            style={{ color: isTrashover ? "#FF7373" : "#b8b8b8" }}
          />
        </div>
        <h6 className="card-subtitle mb-2 text-muted">{subtitle}</h6>
        <p className={`card-text ${S.text_content}`}>{content}</p>
      </div>
    </div>
  );
}
