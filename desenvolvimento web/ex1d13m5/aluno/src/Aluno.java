public class Aluno {
    String nome;
    int matricula;
    float nota1;
    float nota2;
    float nota3;

    public Aluno(String nome,float nota1,float nota2,float nota3){
        //Metodo construtor.
        this.nome = nome;
        this.matricula = 20;
        this.nota1 = nota1;
        this.nota2 = nota2;
        this.nota3 = nota3;
        
    }
    void calcularNota(){
        float media = (nota1 + nota2 + nota3) / 3;
        System.out.printf("A media do aluno %s é %.2f ",nome,media);
                                                //${}
        if ( media >= 6 ){
            System.out.printf("\nO aluno %s passou",nome,matricula);
            
        }
    }
    public String getNome() {
        return nome;
    }
    public void setNome(String nome) {
        this.nome = nome;
    }
}
