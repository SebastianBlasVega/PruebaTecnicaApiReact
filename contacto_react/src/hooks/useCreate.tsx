import {useState } from "react";
import type { ContactoDTO } from "../DTO/ContactoDTO";

export const useCreate=() => {
    const url=import.meta.env.VITE_API_URL;
    const [nuevoContacto,setContacto]=useState<ContactoDTO>({
        id: 0,
        nombre: '',
        foto: '',
        correo: '',
        telefono: ''
    });
    const crearContacto=async (nuevoContacto: ContactoDTO) => {
        const response= await fetch (url,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre: nuevoContacto.nombre,
                foto: nuevoContacto.foto,
                correo: nuevoContacto.correo,
                telefono: nuevoContacto.telefono
            })
        });
        const data= await response.json();
        return data;
    }
    return {crearContacto,nuevoContacto,setContacto}
}
