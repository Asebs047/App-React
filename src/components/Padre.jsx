
import { Hijo } from "./Hijo"

export const Padre = () => {
    return(
        <> 
            <h2>Hola desde el padre</h2>
            <Hijo mensaje="Hola desde el padre" />
        </>
    )
}