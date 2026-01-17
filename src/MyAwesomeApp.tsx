import type { CSSProperties } from "react";


const firstName = "Alonso";
const lastName = "Aedoo";
const colors: string[] = ["rojo", "verde", "azul"]
const isActive = true;
const address = {
    codigo: 213,
    calle: "Av.peru"
}

const myStile: CSSProperties = {
    backgroundColor: "green",
    borderRadius: 5,
    padding: 10,
    marginTop: 30
}

export function MyAwesomeApp() {

    return (
        <div data-testid = "div-app">
            <h1 data-testid = "primer-h1">{firstName}</h1>
            <h3>{lastName}</h3>
            <p>{colors.join(", ")}</p>
            <h1>{isActive ? "Activo": "No activo"}</h1> 
            <p>{2 + 2}</p>
            <p style={myStile}
            >{JSON.stringify(address, null)}</p>
        </div>
    )
}
