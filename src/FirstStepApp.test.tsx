import { render, screen } from "@testing-library/react";
import { describe, test, expect, vi, afterEach } from "vitest";
import { FirstStepApp } from "./FirstStepApp";

const mockItemCounter = vi.fn( (props: unknown) => {
    return <div data-testid="ItemCounter"/>

})

vi.mock("./shopping-cart/ItemCounter", () => ({
    ItemCounter: (props: unknown) => mockItemCounter(props)
}));

describe("firstStepsApp", () => {
    afterEach(() => {
        vi.clearAllMocks()
    })

    test("should match snapshot", () => {
        const { container } = render(<FirstStepApp/>);
        expect(container).toMatchSnapshot()
    })

    test("should render correct number of ItemCounter components", () => {
        render(<FirstStepApp/>)
        const itemCountes = screen.getAllByTestId("ItemCounter");
        expect(itemCountes.length).toBe(4)
    });

    test('should render ItemCounter with correct props', () => { 
        render(<FirstStepApp/>);
        expect(mockItemCounter).toHaveBeenCalledTimes(4);
        expect(mockItemCounter).toHaveBeenCalledWith({
            name:"Nintendo Switch 2", quantity: 5
        })
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: "Pro controller ", quantity: 4
        })
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: "iphone 17", quantity: 9
        })
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: "iphone 16", quantity: 9
        })
     })
})