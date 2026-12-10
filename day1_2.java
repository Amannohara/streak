//FIND THE MISSING NUMBER 


import java.util.*;
public class day1_2 {
    
public static void main(String[] args){
Scanner sc = new Scanner (System.in);
int n = sc.nextInt();
int[] arr = new int[n-1];
int actualsum = 0;
for(int i = 0; i<n; i++){
    arr[i] = sc.nextInt();
    actualsum += arr[i];
}
int expectedsum = n*(n+1)/2;
System.out.println(expectedsum - actualsum);
}    
}
