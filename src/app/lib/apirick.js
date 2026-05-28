export const apirick = async () =>{
    try{

        //-----------------------------------------------------------------------------------------------------------------------------------------
        const rest = await fetch ("https://rickandmortyapi.com/api/character");
        const data = await rest.json();
        //-----------------------------------------------------------------------------------------------------------------------------------------
        console.log(data)




        return data  ////<--------------------------------




    } catch(error){
        console.error(error)
    }
}