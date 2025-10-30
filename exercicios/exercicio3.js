let salarioBruto = 2000.00;
let adicionalNoturno = 500.00;
let horasExtras = 100.00;
let descontos = 200.00;
let salarioLiquido;

salarioLiquido = salarioBruto + adicionalNoturno + (horasExtras * 5) - descontos;

console.log(`\n Salario Bruto: ${salarioBruto.toFixed(2)} \n Adicional Noturno: ${adicionalNoturno.toFixed(2)} \n Horas Extras: ${horasExtras.toFixed(2)} \n Descontos: ${descontos.toFixed(2)} \n Salário Líquido: ${salarioLiquido.toFixed(2)}`);