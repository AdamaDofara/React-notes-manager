import { SearchBar } from "components/SearchBar/SearchBar";
import { TextCard } from "components/TextCard/TextCard";
import { NoteList } from "conatianers/NoteList/NoteList";
import { useState } from "react";
import { useSelector } from "react-redux";
import { store } from "store";
import { Link } from "react-router-dom";

export function NoteBrowse(props) {
  const [searchtext, setSearchtext] = useState("");
  const noteList = useSelector((store) => store.NOTE.noteList);
  const filteredList = noteList.filter((note) => {
    const containesTitle = note.title
      .toUpperCase()
      .includes(searchtext.trim().toUpperCase());

    const containesContent = note.content
      .toUpperCase()
      .includes(searchtext.trim().toUpperCase());
    return containesTitle || containesContent;
  });
  return (
    <>
      <div className="row justify-content-center mb-5">
        <div className="col-sm-12 col-md-4">
          <SearchBar
            placeholder="Search your notes.."
            onTextChange={setSearchtext}
          />
        </div>
      </div>
      {noteList?.length == 0 && (
        <div className="d-flex justify-content-center">
          <span>
            Vous n'avez pas de note, voulez-vous en{" "}
            <Link to="/note/new">créer une</Link>{" "}
          </span>
        </div>
      )}
      <NoteList noteListe={filteredList} />
    </>
  );
}
