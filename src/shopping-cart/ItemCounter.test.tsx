import { describe, test, expect} from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ItemCounter } from "./ItemCounter";


describe('ItemCounter', () => { 
    test('should render with default values', () => { 
        const name = "test 1"
        render(<ItemCounter name = {name}/>);
       
        expect(screen.getByText(name)).toBeDefined();
        expect(screen.getByText(name)).not.toBeNull();
     });

     test('should render with custom quantity', () => { 
        const name = "test 1"
        const quantity = 11
        render(<ItemCounter name = {name} quantity={quantity}/>);
       
        expect(screen.getByText(quantity)).toBeDefined();
     });

     test("should increase count when +1 button is pressed", () => {
        render(<ItemCounter name="nose" quantity={1}/>)

        const [ buttonAdd ] = screen.getAllByRole("button");

        fireEvent.click(buttonAdd);
        expect(screen.getByText("2")).toBeDefined();  //buscar el texto 2 en la pantalla
      
     });

     test("should decrease count when -1 buttin is pressed", () => {
         render(<ItemCounter name="test" quantity={5}/>);
         const [, buttonSubtract] = screen.getAllByRole("button");

         fireEvent.click(buttonSubtract);
         expect(screen.getByText("4")).toBeDefined();
     });

     test("should not decrease count when -1 button is pressed and quantity 1", () => {
       render(<ItemCounter name="test" quantity={1}/>);
       const [, buttonSubtract] = screen.getAllByRole("button");
       
       fireEvent.click(buttonSubtract);
       expect(screen.getByText("1")).toBeDefined();
     });

     test("should  change to red when count is 1", () => {
      const name = "test 1";
      render(<ItemCounter name={name} quantity={1}/>);
      const itemText = screen.getByText(name);

      expect(itemText.style.color).toBe("red")
     })


     test("should change to black when count is greater that 1", () => {
      const name = "test 1";
      render(<ItemCounter name={name} quantity={2}/>);

      const itemText = screen.getByText(name);
      expect(itemText.style.color).toBe("black")
     })
 })