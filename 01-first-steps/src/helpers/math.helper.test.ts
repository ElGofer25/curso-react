{/*
1. Lo recomendable es que tenga el mismo nombre que el archivo a probar
2. Cada archivo debe de contener almenos una prueba
*/}
import { expect, test } from 'vitest';
import { plus, subtract, divide, multiply } from './math.helper';



//test('Descripción de la prueba)
test('should add two positives numbers', ()=>{
    console.log('Hola mundo');
});


test('should add two positives numbers', ()=>{
    const result = plus(1, 3);
    console.log({result});

    {/*
    //!Esta es una forma un tanto rebuscada de asegurar el resultado de las pruebas
    if(result !== 2){
        throw new Error('El resultado no es 2');
    }
    */}
    //Para corregir eso, usamos la función expect:
    expect(result).toBe(4);

})