
export const useDelete=() => {
    const url=import.meta.env.VITE_API_URL;

    const eliminarContacto=async (id:number) => {
        const response= await fetch (`${url}/${id}`,{
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const data= await response.json();
        return data;
    }
return {eliminarContacto}
};