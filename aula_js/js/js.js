function extrairRaiz(){
    var numero = calc.tela.value;
    var resultado = Math.sqrt(numero);
    calc.tela.value = resultado;
}
function apagarUm(){
    var numero = calc.tela.value;
    calc.tela.value = numero.substring(0, (numero.length-1));
}

function verSoma(){
    var numero1;
    var numero2;
    var soma;
    numero1=window.prompt("Digite o primeiro número");
    numero2=window.prompt("Digite o segundo número");
    numero1= parseInt(numero1);
    numero2= parseInt(numero2);
    soma=numero1+numero2;
    alert("o resultado da soma de "+numero1+" e "+numero2+" é "+soma);
}
function verSub(){
    var numero1;
    var numero2;
    var soma;
    numero1=window.prompt("Digite o primeiro número");
    numero2=window.prompt("Digite o segundo número");
    numero1= parseInt(numero1);
    numero2= parseInt(numero2);
    soma=numero1-numero2;
    alert("o resultado da razão de "+numero1+" e "+numero2+" é "+soma);
}
function verMult(){
    var numero1;
    var numero2;
    var soma;
    numero1=window.prompt("Digite o primeiro número");
    numero2=window.prompt("Digite o segundo número");
    numero1= parseInt(numero1);
    numero2= parseInt(numero2);
    soma=numero1*numero2;
    alert("o resultado da multiplicação de "+numero1+" e "+numero2+" é "+soma);
}
function verDiv(){
    var numero1;
    var numero2;
    var soma;
    numero1=window.prompt("Digite o primeiro número");
    numero2=window.prompt("Digite o segundo número");
    numero1= parseInt(numero1);
    numero2= parseInt(numero2);
    soma=numero1/numero2;
    alert("o resultado da divisão de "+numero1+" e "+numero2+" é "+soma);
}
    function verResto(){
        var numero1;
        var numero2;
        var resultado;
        numero1=window.prompt("Digite o primeiro número");
        numero2=window.prompt("Digite o segundo número ");
        numero1=parseInt(numero1);
        numero2=parseInt(numero2);
        resultado = numero1 % numero2;
        alert(numero1+" % "+numero2+" = "+resultado);
    }
    function calcMedia(){
        var nota1;
        var nota2;
        var media;
        var resultado;
        do{
        nota1 = prompt("Digite o primeiro número ");
        if(nota1<=0 || nota1>10){
            alert("ERRO! NOTA INVALIDA");
        }
        }while(nota1<=0 || nota1>10);
        do{
            nota2 = prompt("Digite o segundo número ");
            if(nota2<=0 || nota2>10){
                alert("ERRO! NOTA INVALIDA");
            }
            }while(nota2<=0 || nota2>10);
        nota1 = parseFloat(nota1);
        nota2 = parseFloat(nota2);
        media=(nota1+nota2)/2;

        if (media>=6){
            resultado = "Aprovado";
        }else{
            resultado = "Reprovado";
        }
        alert("Nota 1: "+nota1+"\nNota 2: "+nota2+"\nMédia: "+media+"\nResultado: "+resultado);
    }
        
    function Exercicio01(){
        var nome;
        var quantidade;
        var valor;
        var valortotal;
        nome = prompt("Digite o nome do produto");
	do{
	if(quantidade<=0){
	alert("QUANTIDADE INVÁLIDA");
	}
        quantidade = prompt("Digite a quantidade do produto");
	}while(quantidade<=0);
	do{
	if(valor<=0){
	alert("QUANTIDADE INVÁLIDA");
	}
        valor = prompt("Digite o valor do produto");
	}while(valor<=0);
        quantidade = parseInt(quantidade);
        valor=parseFloat(valor);
        valortotal=valor*quantidade;
        alert("Nome: "+nome+"\nQuantidade: "+quantidade+"\n Valor: "+valor+"R$\nValor Final "+valortotal+"R$");
    }
    function Exercicio02(){
        var nome;
        var quantidade;
        var valor;
        var valortotal;
        nome = prompt("Digite o nome do produto");
        do{
	if(quantidade<=0){
	alert("QUANTIDADE INVÁLIDA");
	}
        quantidade = prompt("Digite a quantidade do produto");
	}while(quantidade<=0);
        do{
	if(valor<=0){
	alert("QUANTIDADE INVÁLIDA");
	}
        valor = prompt("Digite o valor do produto");
	}while(valor<=0);
        quantidade = parseInt(quantidade);
        valor=parseFloat(valor);
        valortotal=valor*quantidade;
        alert("Nome: "+nome+"\nQuantidade: "+quantidade+"\n Valor: "+valor+"R$\nValor Final "+valortotal+"R$\n5% de Desconto "+valortotal*0.95+"R$\n10% de Juros: "+valortotal*1.10+"R$");
    }
    function Exercicio03(){
        var salario;
        var gratificacao;
        var imposto;
        var salarioliquido;
        do{
            if(salario<1){
                alert("ERRO! SALÁRIO INVÁLIDO");
            }
        salario = prompt("Digite o salário do funcionáio");
        }while(salario<1);
        salario = parseFloat(salario);
        gratificacao=salario*0.05;
        imposto=salario*0.07;
        salarioliquido=salario+gratificacao-imposto;

        alert("Salário bruto: "+salario+"R$\nSalário líquido: "+salarioliquido.toFixed(2)+"R$");
    }
    function Exercicio04(){
        var menu;
        var preco;
        var litros;
        var precofinal;
        var nome;
        do{
        menu=prompt("1 GNV - 2.10\n2 Etanol - 2.98\n3 Gasolina Comum - 4\n4 Gasolina Aditivada - 4.40");

        if(menu<1 || menu>4){
            alert("ERRO NO CÓDIGO TENTE NOVAMENTE");
        }
        if(menu==1){
            preco=2.10;
            nome="GNV";
        }else if(menu==2){
                preco=2.98;
                nome="Etanol";
        }else if(menu==3){
                    preco=4;
                    nome="Gasolina Comum";
        }else{
                   
                        preco=4.40;
                        nome="Gasolina Aditivada";
        
        }
    }while(menu<1 || menu>4);
    preco=parseFloat(preco);
    litros=parseFloat (prompt("Digite a quantidade de litros")) ;
    precofinal=litros*preco;
    alert("Código: "+menu+"\nProduto: "+nome+"\nValor: "+preco+"R$\nLitros: "+litros+"\nPreço Final: "+precofinal.toFixed(2)+"R$");
    }
    
    function Exercicio05(){
        var nome;
        var altura;
        var peso;
        var imc;

        nome= prompt("Digite seu nome");
        do{
            if(altura<=0 || altura>=3){
                alert("Altura INVÁLIDA TENTE NOVAMENTE");
            }
        altura= prompt("Digite sua altura");
        }while(altura<=0 || altura>=3);
            do{
                if(peso<=0 || peso>=300){
                    alert("Peso INVÁLIDO TENTE NOVAMENTE");
                }
            peso= prompt("Digite seu peso");
            }while(peso<=0 || peso>=300);
            altura=parseFloat(altura);
            peso=parseFloat(peso);
            imc=peso/Math.pow(altura,2);
            if(imc<=18.5){
                situacao="Magreza";
            }else if(imc>=18.6 && imc<=24.9){
                situacao="Saudável";
            }else if(imc>=25 && imc<=29.9){
                situacao="Sobrepeso";
            }else if(imc>=30 && imc<=34.99){
                situacao="Obesidade classe I";
            }else if(imc>=35 && imc<=39.9){
                situacao="Obesidade classe II";
            }else{
                situacao="Obesidade classe III"
            }
            alert("Nome: "+nome+"\nAltura: "+altura+"m\nPeso: "+peso+"kg\nIMC: "+imc.toFixed(2)+"\nSituação: "+situacao);
    }
    function Exercicio06(){
        var nome;
        var salario;
        var aumento;
        var novosalario;
        nome=prompt("Digite o nome do funcionário");
        do{
            if(salario<=0){
                alert("ERRO NO SALÁRIO DIGITE NOVAMENTE");
            }
        salario=prompt('Digite o salário do funcionário');
        }while(salario<=0);
        salario=parseFloat(salario);
        if(salario<=1500){
            aumento=1.15;
        }else if(salario>1500 || salario<=3000){
            aumento=1.08;
        }else if(salario>3000 || salario<=5800){
            aumento=1.05;
        }else{
            aumento = 1;
        }
        novosalario=aumento*salario;
        alert("Nome: "+nome+"\nSalário atual: "+salario+"R$"); if(salario<5800){
                 alert("\nSalário com aumento: "+novosalario.toFixed(2)+"R$");
    }else{
        alert("Seu salário não terá aumento");
    }
}
    function Exercicio07(){
        var a;
        var b;
        var c;
        var resposta1;
        var resposta2;
        var delta;
        var cont=0;
        a = prompt("Digite o valor de A");
        b = prompt("Digite o valor de B");
        c = prompt("Digite o valor de C");
        a=parseFloat(a);
        b=parseFloat(b);
        c=parseFloat(c);
        delta=Math.pow(b,2)-4*a*c;
        if (delta<1){
            delta=-delta;
            cont++;
            if(cont==1){
                resposta1=-b/2*a+"+"+Math.sqrt(delta)/2*a;
                resposta2=-b/2*a+"-"+Math.sqrt(delta)/2*a;
            }
        }else{
        resposta1=(-b+Math.sqrt(delta))/2*a;
        resposta2=(-b-Math.sqrt(delta))/2*a;
        }
        if(cont==0){
        alert("A: "+a+"\nB: "+b+"\nC: "+c+"\nResultado 1: "+resposta1+"\nResultado 2: "+resposta2);
        }else{
            alert("A: "+a+"\nB: "+b+"\nC: "+c+"\nResultado 1: "+resposta1+"i\nResultado 2: "+resposta2+"i");
        }
    }
    function Exercicio01Laco(){
        var nome;
        nome=prompt("Digite seu nome");
        for(var cont=1 ; cont <= 6 ; cont++){
            alert(nome+"\n");
        }
    }
    function Exercicio02Laco(){
        var nota = [0,0,0];
        var media;
        var conceito;
        do{
        if(nota[0]<0 || nota[0]>10){
            alert("ERRO NA NOTA, DIGITE NOVAMENTE");
        }
        nota[0]=parseFloat(prompt("Digite a primeira nota"));
    }while(nota[0]<0 || nota[0]>10);
        do{
            if(nota[1]<0 || nota[1]>10){
                alert("ERRO NA NOTA, DIGITE NOVAMENTE");
            }
        nota[1]=parseFloat(prompt("Digite a segunda nota"));
        }while(nota[1]<0 || nota[1]>10);
        do{
            if(nota[2]<0 || nota[2]>10){
                alert("ERRO NA NOTA, DIGITE NOVAMENTE");
            }
        nota[2]=parseFloat(prompt("Digite a terceira nota"));
        }while(nota[2]<0 || nota[2]>10);


        media=(nota[0]+nota[1]+nota[2])/3;
        if (media<=4.9){
            conceito=("D");
        }
        else if (media<=6.9){
            conceito=("C");
        }
        else if (media<=8.9){
            conceito=("B");
        }
        else {
            conceito=("A");
        }
        alert("Nota 1 : "+nota[0]+"\nNota 2: "+nota[1]+"\nNota 3: "+nota[2]+"\nMédia: "+media.toFixed(2)+"\nConceito: "+conceito)
}
    function Exercicio03Laco(){
        var pedro=1.50;
        var paulo=1.10;
        var cont=0;
        while(paulo<pedro){
            pedro+=0.02;
            paulo+=0.03;
            cont++;
        }
            alert("Paulo alcançará Pedro em "+cont+" anos");
    }