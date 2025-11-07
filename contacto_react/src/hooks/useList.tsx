import { useEffect, useState } from "react";
import type { ContactoDTO } from "../DTO/ContactoDTO";

export const useList=() => {
    const [contacto,setContacto]=useState<ContactoDTO[]>([]);
    const url=import.meta.env.VITE_API_URL;
    useEffect(() => {
        const fetchData = async () => {
            const response= await fetch (url);
            const data= await response.json();
            setContacto(data);
        }
        fetchData();
    }, [url]);

    return {contacto}
    
}