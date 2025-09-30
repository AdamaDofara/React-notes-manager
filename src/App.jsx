import { Outlet } from "react-router-dom";
import { Header } from "components/Header/Header";
import { useEffect } from "react";
import { NoteAPI } from "api/note-api";
import { useDispatch } from "react-redux";
import { setNoteList } from "store/note/note";
import S from "style.module.css";
export function App() {
  const dispatch = useDispatch();

  async function fetchAll() {
    const noteList = await NoteAPI.fetchAll();
    dispatch(setNoteList(noteList));
  }
  useEffect(() => {
    fetchAll();
  }, []);
  return (
    <div className="container-fluid">
      <Header />
      <div className={S.oulet_container}>
        <Outlet />
      </div>
    </div>
  );
}
