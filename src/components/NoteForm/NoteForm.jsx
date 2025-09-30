import { ButtonPrimary } from "components/ButtonPrimary/ButtonPrimary";
import S from "./style.module.css";
import { PencilFill, Trash, TrashFill } from "react-bootstrap-icons";
import { useState } from "react";
import { ValidatorService } from "services/forme-validators";
import { FieldError } from "components/FieldError/FieldError";
const VALIDATORS = {
  title: (value) => {
    return ValidatorService.min(value, 3) || ValidatorService.max(value, 20);
  },
  content: (value) => {
    return ValidatorService.min(value, 3);
  },
};

export function NoteForm({
  isEditable = true,
  title,
  onSubmit,
  onClickTrash,
  onClickEdit,
  note,
}) {
  const [formValues, setFormValues] = useState({
    title: note ? note.title : "",
    content: note?.content,
  });
  const [formErrors, setFormErrors] = useState({
    title: note?.title ? undefined : "", //Si on a une note avec un title alors pas d'erreur sinon il y'a une erreur
    content: note?.content ? undefined : "",
  });
  function hasErrors() {
    return Object.values(formErrors).some((error) => error != undefined);
  }
  function validate(fieldName, fieldValue) {
    setFormErrors({
      ...formErrors,
      [fieldName]: VALIDATORS[fieldName](fieldValue),
    });
  }

  function updateFormvalues(e) {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
    validate(e.target.name, e.target.value);
  }
  const actionIcon = (
    <>
      <div className="col-1">
        {onClickEdit && <PencilFill onClick={onClickEdit} className={S.icon} />}
      </div>
      <div className="col-1">
        {onClickTrash && (
          <TrashFill onClick={onClickTrash} className={S.icon} />
        )}
      </div>
    </>
  );
  const titleInput = (
    <div className="mb-5">
      <label className="form-labe">Title</label>
      <input
        onChange={updateFormvalues}
        type="text"
        name="title"
        className="form-control"
        value={formValues.title}
      />
      <FieldError msg={formErrors.title} />
    </div>
  );
  const contentInput = (
    <div className="mb-5">
      <label className="form-labe">Content</label>
      <textarea
        onChange={updateFormvalues}
        type="text"
        name="content"
        className="form-control"
        row="5"
        value={formValues.content}
      />
      <FieldError msg={formErrors.content} />
    </div>
  );
  const submitButton = (
    <>
      <div className={S.submit_btn}>
        <ButtonPrimary
          isDisabled={hasErrors()}
          onClick={(e) => {
            onSubmit(formValues);
          }}
        >
          Submit
        </ButtonPrimary>
      </div>
    </>
  );

  return (
    <form className={S.container}>
      <div className="row justify-content-space-between">
        <div className="col-10">
          <h2 className="mb-3">{title}</h2>
        </div>
        {actionIcon}
      </div>
      <div className={`mb-3 ${S.title_input_container}`}>
        {isEditable && titleInput}
      </div>
      <div className="mb-3">
        {isEditable ? contentInput : <pre>{note.content}</pre>}
      </div>
      {onSubmit && submitButton}
    </form>
  );
}
