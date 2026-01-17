import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
    productName: string,
    quantity: number
};

const itemsInCart: ItemInCart[] = [
    {productName: "Nintendo Switch 2", quantity: 5},
    {productName: "Pro controller ", quantity: 4},
    {productName: "iphone 17", quantity: 9},
    {productName: "iphone 16", quantity: 9},
]

export function FirstStepApp() {
    return (
        <>
            <h1>Carrito de compras</h1>
            {itemsInCart.map( ({productName, quantity}) => (
               <ItemCounter key={productName} name = {productName} quantity = {quantity} />
            ))}
        </>
    )
}