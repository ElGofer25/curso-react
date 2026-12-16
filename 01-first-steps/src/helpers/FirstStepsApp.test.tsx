import { describe, expect, test, vi } from "vitest";
import { FirstStepsApp } from "../FirstStepsApp";
import { render, screen } from "@testing-library/react";

//61: Necesitamos un 'mock'
vi.mock('./shopping-cart/ItemCounter', ()=>({
    ItemCounter: () => <div data-testid = 'ItemCounter'/>,
}))


describe('FirsStepsApp', ()=>{
    //60. Firs steps app
    test('Should match snaptshot', ()=>{
        const {container} = render(<FirstStepsApp/>);

        expect(container).toMatchSnapshot();
    })
    
    //61.Componentes ficticios - Mock components
    test('Should render the correct number of ItemCounter components', ()=>{
        render(<FirstStepsApp/>);
        //screen.debug();
        const itemCounters = screen.getAllByAltTestId('ItemCounter');
        console.log(itemCounters.length);

        expect(itemCounters.length).toBe(3);

    })


})