import { useNavigate, useParams } from "react-router-dom";
import s from "./style.module.css";
import { useDispatch, useSelector } from "react-redux";
import { store } from "store";
import { NoteForm } from "components/NoteForm/NoteForm";
import { Trash, TrashFill } from "react-bootstrap-icons";
import { useState } from "react";
import { NoteAPI } from "api/note-api";
import { deleteNote, updateNote } from "store/note/note";

export function Note(props) {
  const [isEditable, setIsEditable] = useState(false);
  const { noteId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const note = useSelector((store) =>
    store.NOTE.noteList.find((note) => note.id == noteId)
  );

  function deleteNote_(note) {
    if (window.confirm("Supprimer la note ?")) {
      NoteAPI.deleteById(note.id);
      dispatch(deleteNote(note));
      navigate("/");
    }
  }
  async function submit(formValues) {
    const updatedNote = await NoteAPI.update({ ...formValues, id: note.id });
    dispatch(updateNote(updatedNote));
    setIsEditable(false);
  }
  return (
    <>
      {note && (
        <NoteForm
          title={isEditable ? "Edit note" : note.title}
          isEditable={isEditable}
          note={note}
          onClickEdit={() => setIsEditable(!isEditable)}
          onClickTrash={() => deleteNote_(note)}
          onSubmit={isEditable && submit}
        />
      )}
    </>
  );
}
