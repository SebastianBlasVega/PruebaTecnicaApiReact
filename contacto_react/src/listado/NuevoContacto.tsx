import type { ContactoDTO } from "../DTO/ContactoDTO";
import { useCreate } from "../hooks/useCreate";
import { useEffect, useState } from "react";
import { useEdit } from "../hooks/useEdit";
interface ContactoProp {
  contacto?: ContactoDTO;
}

const NuevoContacto = ({ contacto }: ContactoProp) => {
  const { nuevoContacto, crearContacto } = useCreate();
  const {editarContacto} = useEdit();
  
  const [contactoForm, setContactoForm] = useState<ContactoDTO>({
    id: 0,
    nombre: "",
    foto: "",
    correo: "",
    telefono: "",
  })

  useEffect(() => {
    if (contacto) {
      setContactoForm(contacto);
    }

    return () => {
      setContactoForm({
        id: 0,
        nombre: "",
        foto: "",
        correo: "",
        telefono: "",
      });

    };

  }, [contacto])


  
  const enviarFormulario = async (e: React.FormEvent) => {
    e.preventDefault();

    if(contacto){
        await editarContacto(contactoForm);
        alert("Contacto editado");
        return;
    }else{
          await crearContacto(contactoForm);
    alert("Contacto creado");

    }

  };
   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setContactoForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <form onSubmit={enviarFormulario}>
      <input
        type="text"
        name="nombre"
        onChange={handleChange}
        placeholder="nombre"
        value={contactoForm.nombre}
      />
      <input
        type="text"
        name="foto"
        onChange={handleChange}
        placeholder="foto"
        value={contactoForm.foto}
      />
      <input
        type="text"
        name="correo"
        onChange={handleChange}
        placeholder="correo"
        value={contactoForm.correo}
      />
      <input
        type="text"
        name="telefono"
        onChange={handleChange}
        placeholder="telefono"
        value={contactoForm.telefono}
      />
      <button type="submit">Guardar</button>
    </form>
  );

};
export default NuevoContacto;
