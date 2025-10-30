import redline from 'readline-sync'

let salario = 10000.00;
let abono = 1000.00;
let novoSalario;

salario = redline.questionInt("Digite o salario: ");
abono = redline.questionInt("Digite o abono: ");

novoSalario = salario + abono

console.log(`\n Salario: ${salario.toFixed(2)} \n Abono: ${abono.toFixed(2)} \n Novo Salario: ${novoSalario.toFixed(2)}`)