package banquin;

public class Conta{
    private String nome;
    private float saldo;

    public Conta(String nome){
        this.nome = nome;
        this.saldo = 0;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public float getSaldo() {
        return saldo;
    }

    public void setSaldo(float saldo) {
        this.saldo = saldo;
    }
    public void depositar(float tec){
        if (tec <= 0 ) {
            System.out.printf("%s pobre coloque um valor de ser humano,",nome);            
        }else {
        saldo = saldo + tec;
        System.out.printf("%s Seu deposito foi feito , agora seu saldo é %.2f \n",nome,saldo);
        }
    }
    public void sacar(float tec){
        if (saldo == 0 ) {
            System.out.println("voce nao tem grana");         
        }else {
            if (tec > saldo ){
                System.out.printf("%s voce é pobre seu saldo é %.2f saque não efetuado",nome,saldo);
            } else{
                saldo = saldo - tec;
                System.out.printf("%s voce fez um saque, seu saldo agora é %.2f",nome,saldo);
            }
        }
    }
}

