import { describe, test, expect } from "vitest";
import { ItemCounter } from "../shopping-cart/ItemCounter";
import { fireEvent, render, screen } from "@testing-library/react";

describe('ItemCounter', () => {
    test('should render correctly with default quantity', () => {
        // Ahora aplicamos el AAA (Arrange, Act, Assert):
        const name = 'Control de Nintendo';

        render(<ItemCounter name={name} />);
        //screen.debug(); 

        expect( screen.getByText(name) ).toBeDefined();
        
        // Podemos agregar un 'not' para negar la condición, en este caso, que no sea null
        expect( screen.getByText(name) ).not.toBeNull();

    });

    test('Should render with custom quantity', ()=>{
        const name = 'Control de Nintendo';
        const quantity = 10;
        render(<ItemCounter name={name} quantity={quantity} />);
        //screen.debug();

        expect( screen.getByText(quantity) ).toBeDefined();
    });

    // !58. Disparar eventos en los tests
    test('Should increase count when +1 button is presses', ()=>{
        render(<ItemCounter name='Control de Nintendo' quantity={1} />);
        const [buttonAdd] = screen.getAllByRole('button');

        // Ahora vamos a disparar un evento, para eso importamos fireEvent de @testing-library/react
        // Usamos click porque el componente usa 'onClick'
        fireEvent.click(buttonAdd);
        expect( screen.getByText('2')).toBeDefined();
    });

    test('Should decrease count when -1 button is pressed', ()=>{
        render(<ItemCounter name='Control de Nintendo' quantity={5} />);
        const [, buttonSubtract] = screen.getAllByRole('button');
       
        fireEvent.click(buttonSubtract);
        expect(screen.getByText('4')).toBeDefined();
    });

    test('Should not decrease count when -1 button is pressed and quantity is 1', ()=>{
        render(<ItemCounter name='Control de Nintendo' quantity={1} />);
        const[, buttonSubtract] = screen.getAllByRole('button');
       
        fireEvent.click(buttonSubtract);
        expect(screen.getByText('1')).toBeDefined();
    });

    //! 59. Comprobar estilos
    test('Should change to red when count is 1', ()=>{
        const quantity = 1;
        const name = 'Test item'
        
        render(<ItemCounter name = {name} quantity={quantity}/>)

        const itemText = screen.getByText(name);
        console.log(itemText.style.color) // 'style' es un método html, color nos da el 'color' usado

        expect(itemText.style.color).toBe('red');

    });
      test('Should change to black when count is greater than 1', ()=>{
        const quantity = 2;
        const name = 'Test item'
        
        render(<ItemCounter name = {name} quantity={quantity}/>)

        const itemText = screen.getByText(name);
        console.log(itemText.style.color) // 'style' es un método html, color nos da el 'color' usado

        expect(itemText.style.color).toBe('black');

    });
});