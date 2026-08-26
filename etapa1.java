import java.util.Arrays;

class Etapa1{

    public static int somarArray(int[] nums){

        int soma = 0;
        for(int i = 0; i < nums.length; i++){
            soma += nums[i];
        }
        return soma;
    }

    public static int[] inverterArray(int[] nums){
        int[] invertido = new int[nums.length];
        for(int i = 0; i < nums.length; i++){
            invertido[i] = nums[nums.length - 1 - i];
        }
        return invertido;
    }

    public static int[] concatenarArrays(int[] nums, int n){

        if (nums == null || nums.length == 0 || n <= 0) {
            return nums;
        }
        n = n % nums.length; 

        int[] resultado = new int[nums.length];
        int cont = 0;
        for (int i = n; i < nums.length; i++) {
            resultado[cont] = nums[i];
            cont++;
        }
        for (int i = 0; i < n; i++) {
            resultado[cont] = nums[i];
            cont++;
        }

        return resultado;
    }
    
    
    
    public static void main(String[] args) {
        
        System.out.println("Testando função somarArray");
        int[] teste1 = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
        System.out.println(somarArray(teste1));
        int[] teste2 = {1, -2, 4, -5, 6, -7, 8, -9, 10, 1};
        System.out.println(somarArray(teste2));
        int[] teste3 = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
        System.out.println(somarArray(teste3));

        System.out.println("Testando função inverterArray");
        int[] teste4 = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
        int[] resultado4 = inverterArray(teste4);
        System.out.println(Arrays.toString(resultado4));
        int[] teste5 = {10, -5, 0, 7, -2, 9, 3, 15};
        System.out.println(Arrays.toString(inverterArray(teste5)));
        int[] teste6 = {42};
        System.out.println(Arrays.toString(inverterArray(teste6)));

        System.out.println("Testando função concatenarArrays");
        int[] teste7 = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
        System.out.println(Arrays.toString(concatenarArrays(teste7, 5)));
        int[] teste8 = {100, 90, 80, 70, 60, 50, 40, 30, 20, 10};
        System.out.println(Arrays.toString(concatenarArrays(teste8, 4)));
        int[] teste9 = {7, 8, 9, 10, 11, 12};
        System.out.println(Arrays.toString(concatenarArrays(teste9, 9))); 

    }

}


