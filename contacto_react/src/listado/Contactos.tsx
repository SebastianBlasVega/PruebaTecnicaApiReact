import { useList } from "../hooks/useList";
import { useDelete } from "../hooks/useDelete";
import type { ContactoDTO } from "../DTO/ContactoDTO";
import { useEffect } from "react";

interface ContactoState {
    cambiarSeleccionado: (contacto: ContactoDTO) => void;
}

const Contactos = (contactoState: ContactoState) => {
    const { contacto} = useList();
    const { eliminarContacto } = useDelete();
    const handleDelete = async (id: number) => {
        await eliminarContacto(id);
        alert("Contacto eliminado");
    }   

    useEffect(() => {
        console.log(contacto);
    }, [contacto]);

    const handleEdit = (contacto: ContactoDTO) => {
        contactoState.cambiarSeleccionado(contacto);
    }
    return (
        <div>
            <h1>Lista de Contactos</h1>
            <ul>
                {contacto.map((c) => (
                    <li key={c.id}>
                        {c.id},{c.nombre},{c.correo},{c.telefono}
                        <img src={c.foto} width="100" height="100"/>
                        <button onClick={() => handleDelete(c.id)}>Eliminar</button>
                        <button onClick={()=> handleEdit(c)}>Editar</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Contactos;
