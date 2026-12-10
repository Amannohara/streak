// SECOND LARGEST ELEMENT 

import java.util.*;
public class day1_1{

    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        int n  = sc.nextInt();
        int[] arr = new int[n];
    for(int i = 0; i<n; i++){
        arr[i] = sc.nextInt();
    };
int largest = Integer.MIN_VALUE;
int secondlargest = Integer.MIN_VALUE;

for(int  num: arr){
    if(num> largest){
        secondlargest = largest;
        largest = num;
    }
    else if(num > secondlargest && num!= largest)
        secondlargest = num;
}
if (secondlargest == Integer.MIN_VALUE){
    System.out.println(-1);
}
else 
    System.out.println(secondlargest);
    }
}
