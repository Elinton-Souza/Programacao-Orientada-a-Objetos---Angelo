import { Cliente } from "./Cliente.js";

const cliente1: Cliente = new Cliente();


cliente1.nome = "João Silva";
cliente1.telefone = "999999999";
cliente1.cpf = "12345678900";

console.table(cliente1);
