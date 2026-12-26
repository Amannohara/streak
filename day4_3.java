// HAMMING DISTANCE

import java.util.*;
public class day4_3 {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();

    int xor = a ^ b;
    int count = 0;

    while(xor>0){
        if((xor & 1) == 1)
            count++;
    xor = xor >> 1;

    }
    System.out.println(count);
    }
}
