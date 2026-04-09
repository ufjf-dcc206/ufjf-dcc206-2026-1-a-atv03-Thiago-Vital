import {expect, it} from "vitest";
import {getLista} from "./lista";
import { iniciaLista } from "./lista";
import { limpaLista } from "./lista";

it("lista deve ter elementos iniciais", ()=>{
    iniciaLista();
    const lista = getLista();
    expect(lista.length).toBe(3);
}
);

it("alterar a lista retornada, nao pode mexer no modulo", ()=>{
    iniciaLista();
    const lista1 = getLista();
    expect(lista1.length).toBe(3);
    lista1.push("quatro");
    const lista2 = getLista();
    expect(lista2.length).toBe(3);
}
);

it("deve ter zero elementos apos limpar a lista", ()=>{
    iniciaLista();
    const lista1 = getLista();
    expect(lista1.length).toBe(3);
    limpaLista();
    const lista2 = getLista();
    expect(lista2.lenght).toBe();
}
);