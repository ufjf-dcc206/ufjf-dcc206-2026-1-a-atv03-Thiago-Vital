import {expect, it} from "vitest";
import {getLista} from "./lista";

it("lista deve ter elementos iniciais", ()=>{
    const lista = getLista();
    expect(lista.length).toBe(3);
}
);

it("alterar a lista retornada, nao pode mexer no modulo", ()=>{
    const lista1 = getLista();
    expect(lista1.length).toBe(3);
    lista1.push("quatro");
    const lista2 = getLista();
    expect(lista2.length).toBe(3);
}
);
