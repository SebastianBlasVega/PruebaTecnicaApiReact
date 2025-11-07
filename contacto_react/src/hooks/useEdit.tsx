import type { ContactoDTO } from "../DTO/ContactoDTO";
import { useState } from "react";

export const useEdit = () => {
    const url = import.meta.env.VITE_API_URL;
    const [editContacto,setContacto]=useState<ContactoDTO>({
            id: 0,
            nombre: '',
            foto: '',
            correo: '',
            telefono: ''
        });

    const editarContacto = async (contacto: ContactoDTO) => {
        const response = await fetch(`${url}/${contacto.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contacto)
        });
        return response.json();
    }
return { editContacto,editarContacto,setContacto }
}
