import { describe, test, expect } from "vitest"
import { subtract, add, multiply, divide } from "./math.helper"

describe("sumar", () => {
    test("suma de dos numeros", () => {
        const resultado = add(3, 6);
        expect(resultado).toBe(9);
    })
})

describe("restar", () => {
    test("restar dos numeros", () => {
        const a = 10;
        const b = 20;

        const resultado = subtract(a, b);

        expect(resultado).toBe(a - b);
    });

    test("restar negativos", () => {
        const a = -28;
        const b = -23;

        const resultado = subtract(a, b);
        
        expect(resultado).toBe(a - b)
    })
})

describe('multiplicar', () => { 
    test('multiplicar por cero', () => { 
        const a = 20;

        const resultado = multiply(a, 0);
        expect(resultado).toBe(0)
     });

     test("multiplicar por 2 numeros", () => {
        const a = 2;
        const b = 8;

        const resultado = multiply(a, b);
        expect(resultado).toBe(a * b)
     })
 })