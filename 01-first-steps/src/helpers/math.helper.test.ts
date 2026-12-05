{/*
1. Lo recomendable es que el archivo de testing tenga el mismo nombre que el archivo a probar
2. Cada archivo debe de contener almenos una prueba
*/}
import { describe, expect, test } from 'vitest';
import { plus, subtract } from './math.helper';



// //test('Descripción de la prueba)
// test('should add two positives numbers', ()=>{
//     console.log('Hola mundo');
// });


describe('Plus', ()=>{
    test('should add two positives numbers', ()=>{
    //! 1. Arrange
    const a = 1;
    const b = 2;

    //! 2. Act
    const result = plus(a, b);

    //! 3. Assertion
    expect(result).toBe(a + b)

    {/*
    //!Esta es una forma un tanto rebuscada de asegurar el resultado de las pruebas
    if(result !== 2){
        throw new Error('El resultado no es 2');
    }
    //Para corregir eso, usamos la función expect:
    expect(result).toBe(4);
    */}

    })
})

describe('subtract', ()=>{
    test('Should subtract two positive numbers', ()=>{

        const a = 11;
        const b = 5;

        const result = subtract(a, b);

        expect(result).toBe( a - b );
        
    })
})