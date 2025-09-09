package trampo;

public class Funcionario {
    String nome;
    float salario;
    String cargo;
    float valVendas;
    int vendas;
    boolean filho;

    public Funcionario(String nome, float salario, String cargo, float valVendas,int vendas, boolean filho){
    this.nome = nome;
    this.salario = salario;
    this.cargo = cargo;
    this.valVendas = valVendas;
    this.vendas = vendas;
    this.filho = filho;
    }
    public void descontar(){
        float imposto;
        float valComissao;
        float salarioFinal;
        if (salario <= 4200) {
            imposto = salario - ((salario * 9)/100);
            valComissao = (((valVendas * 5)/100) * vendas) + imposto;
            System.out.printf("Seu salario liqido é %.2f mais comissão %.2f",imposto,valComissao);
            if(filho == false){
                System.out.printf("\nVoce não tem fi seu salario é %.2f",valComissao);
            }else{
                salarioFinal = ((salario * 3)/100) + valComissao;
                System.out.printf("\nSeu salario final é com auxilho Paternidade/Maternidade %.2f ",salarioFinal);                
            }
        }if (salario >= 4200) {
            imposto = salario - ((salario * 14)/100);
            valComissao = (((valVendas * 5)/100) * vendas) + imposto;
            System.out.printf("\n%s Seu salario liqido é %.2f mais comissão %.2f",nome,imposto,valComissao);
        if(filho == false){
                System.out.printf("\nVoce não tem fi seu salario Final é %.2f",valComissao);
            }else{
                salarioFinal = (salario - ((salario * 3)/100)) + valComissao;
                System.out.printf("\nSeu %s salario final é com auxilho Paternidade/Maternidade %.2f ",nome ,salarioFinal);
                
            }
        }
        System.out.format("seu cargo é %s", cargo);
    }
}
