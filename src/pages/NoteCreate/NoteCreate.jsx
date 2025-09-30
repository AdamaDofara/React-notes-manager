import { NoteForm } from "components/NoteForm/NoteForm";
import S from "./style.module.css";
import { useDispatch } from "react-redux";
import { addNote } from "store/note/note";
import { NoteAPI } from "api/note-api";
import { useNavigate } from "react-router-dom";

export function NoteCreate(props) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  async function creatNote(formeValues) {
    const createdNote = await NoteAPI.create({
      ...formeValues,
      created_at: new Date().toLocaleDateString(),
    });
    dispatch(addNote(createdNote));
    // navigate("/");
  }
  return (
    <>
      <NoteForm title="Create a note" onSubmit={creatNote} />
    </>
  );
}
