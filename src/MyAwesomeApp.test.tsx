import { describe, test, expect } from "vitest";
import { MyAwesomeApp } from "./MyAwesomeApp";
import { render, screen } from "@testing-library/react";

describe('MyAwesomeApp', () => { 
    test('should render firstName and lastName', () => { 
        const {container}  =  render(<MyAwesomeApp/>)
        const h1 = container.querySelector("h1");
        const h3 = container.querySelector("h3");

        expect(h1?.innerHTML).toBe("Alonso");
        expect(h3?.innerHTML).toBe("Aedoo");
     });

     test('should render firstName and lastName - screen', () => { 
        render(<MyAwesomeApp/>);
        screen.debug();
       const h1 = screen.getByTestId("primer-h1")
        expect(h1.innerHTML).toBe("Alonso")
     })

     test("should match snapshot", () => {
        const {container} = render(<MyAwesomeApp/>);
        expect(container).toMatchSnapshot()
     })

     test("should match snapshot - screen", () => {
       render(<MyAwesomeApp/>);
       expect( screen.getByTestId("div-app")).toMatchSnapshot()
     })
 })