//MAXXIMUM CONSECUTIVE ONES 

import java.util.*;
public class day1_3 {
    public static void main(String[] args){
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
int [] arr = new int[n];
for(int i = 0; i<n; i++){
    arr[i] = sc.nextInt();
}
int count = 0;
int maxcount = 0;
    for(int num : arr){
        if (num == 1){
            count++;
        } else {
            count = 0;
        }
        if(count > maxcount)
            maxcount = count;
    }
    System.out.println(maxcount);
    }
}
