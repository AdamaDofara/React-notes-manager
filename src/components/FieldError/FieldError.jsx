import S from "./style.module.css"

export function FieldError({msg}){
    return <span className={S.container}>{msg}</span>
}