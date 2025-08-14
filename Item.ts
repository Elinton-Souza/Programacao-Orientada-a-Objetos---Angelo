export class Item {
    codigo: number = Math.floor( 1 + Math.random() * 1000 );
    nome: string = "";
    preco: number = 0;
    categoria: Categoria = Categoria.OUTROS;
}

export enum Categoria {
    ALIMENTOS = "Alimento",
    BEBIDAS = "Bebidas",
    LIMPEZA = "Limpeza",
    HIGIENE = "Higiene",
    OUTROS = "Outros"
}