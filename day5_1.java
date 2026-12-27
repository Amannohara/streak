// SUBARRAY WITH SUM 0 

import java.util.*;
public class day5_1 {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
     int n = sc.nextInt();
     int[] arr = new int[n];
    for(int i = 0; i<n; i++){
        arr[i] = sc.nextInt();
    }
HashSet<Integer> set = new HashSet<>();
int prefixSum = 0;
boolean found = false;
for(int num: arr){
    prefixSum += num;
    if(prefixSum == 0 || set.contains(prefixSum)){
        found = true;
        break;
    }
    set.add(prefixSum);
}
System.out.println(found ? "YES" : "NO");
    }
}
