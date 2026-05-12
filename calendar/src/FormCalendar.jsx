
function FormCalendar({onSubmit}){
    return <form onSubmit={onSubmit}>
        <h2>Nouvel Evénement</h2>
        <input type="text" placeholder="Nom de l' événement"/>
        <input type="time" placeholder="Heure de l' événement"/>
        <input type="text" placeholder="Lieu de l' événement"/>
        <input type="submit"/>
    </form>
}


export default FormCalendar