import { afterEach, describe, expect, test, vi } from "vitest";
import { FirstStepsApp } from "../FirstStepsApp";
import { render, screen } from "@testing-library/react";


//62. Esperar argumentos específicos
// El guión bajo en '_props' es para que ts no se queje
const mockItemCounter = vi.fn( (_props:unknown) =>{
    return <div
            data-testid='ItemCounter'
        />
} );

// 62: Ahora creamos el mock
// La ruta es relativa a ESTE archivo (src/helpers), por eso es '../'
vi.mock('../shopping-cart/ItemCounter', () =>({
    ItemCounter: (props:unknown) => mockItemCounter(props),
}));


//61: Necesitamos un 'mock'
// vi.mock('./shopping-cart/ItemCounter', () => ({
//     ItemCounter: (props: unknown) => (
//         <div
//             data-testid='ItemCounter'
//             name={props.name}
//             quantity={props.quantity}
//         />
//     ),
// }))


describe('FirsStepsApp', ()=>{
    //62: Limpiar
    afterEach(()=>{
        vi.clearAllMocks();
    });
    //60. Firs steps app
    test('Should match snaptshot', ()=>{
        const {container} = render(<FirstStepsApp/>);

        expect(container).toMatchSnapshot();
    });
    
    //61.Componentes ficticios - Mock components
    test('Should render the correct number of ItemCounter components', ()=>{
        render(<FirstStepsApp/>);
        //screen.debug();
        const itemCounters = screen.getAllByTestId('ItemCounter');
        console.log(itemCounters.length);

        expect(itemCounters.length).toBe(3);

    });

    //62.
    test('Should render ItemCounter with correct props', ()=>{
        render(<FirstStepsApp/>)
        expect(mockItemCounter).toHaveBeenCalledTimes(3);
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: 'Nintendo Switch 2',
            quantity: 1,
        });
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: 'Pro Controller',
            quantity: 2,
        });
        expect(mockItemCounter).toHaveBeenCalledWith({
            name: 'Super Smash',
            quantity: 5,
        });
        
    });


});