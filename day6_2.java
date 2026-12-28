// AVERAGE OF DIGITS 

import java.util.*;
public class day6_2 {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
     int num = sc.nextInt();

     int sum = 0;
     int count = 0;
    while(num > 0){
        sum += num % 10;
        count ++;
    num /= 10;
    }
    double average = (double) sum/ count;
    System.out.printf("%.2f", average);
    }
}
