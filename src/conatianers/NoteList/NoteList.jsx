import { useDispatch, useSelector } from "react-redux";
import S from "./style.module.css";
import { useNavigate } from "react-router-dom";
import { TextCard } from "components/TextCard/TextCard";
import { NoteAPI } from "api/note-api";
import { deleteNote } from "store/note/note";
export function NoteList({ noteListe }) {
  const noteListFromRedux = useSelector((store) => store.NOTE.noteList);
  const noteList = noteListe ? noteListe : noteListFromRedux;
  const navigation = useNavigate();
  const dispatch = useDispatch();
  function deleteNote_(note) {
    if (window.confirm("Supprimer la note ?")) {
      NoteAPI.deleteById(note.id);
      dispatch(deleteNote(note));
    }
  }
  return (
    <div className="row justify-content-center">
      {noteList.map((note) => {
        return (
          <div className={S.card_container}>
            <TextCard
              title={note.title}
              subtitle={note.subtitle}
              content={note.content}
              onClickTrash={() => deleteNote_(note)}
              onClick={() => {
                navigation("/note/" + note.id);
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
