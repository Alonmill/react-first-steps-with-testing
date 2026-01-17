import { useState } from "react"
import styles from "./ItemCounter.module.css";

interface Props {
    name: string,
    quantity?: number
}

export const ItemCounter = ( { name, quantity = 1}: Props ) => {

    const [contador, setContador] = useState(quantity);

    const handleAdd = () => {
        setContador(contador +1)
    }

    const handleSubtract = () => {
        if ( contador === 1) return
        setContador(contador - 1)
    }

  return (
    <section className= {styles.itemRow}>
        <span className={styles["item-text"]} style={{
            color: contador === 1 ? "red" : "black"
        }}>  {name} </span>
        <button onClick={handleAdd}>+1</button>
        <span>{contador}</span>
        <button onClick={handleSubtract}>-1</button>
    </section>
  )
}
