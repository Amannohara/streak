// two sum 

import java.util.*;
public class day2_1{
    public static void main(String[] args){
        Scanner s = new Scanner(System.in);
        int n = s.nextInt();
        int[] arr = new int[n];
    for(int i =0; i<n; i++){
        arr[i] = s.nextInt();
    }
int target = s.nextInt();
HashMap<Integer,Integer> map = new HashMap<>();

for(int i = 0; i <n; i++){
    int complement = target - arr[i];
    if(map.containsKey(complement)){
        System.out.println(map.get(complement) + " " + i);
        return;
    }
    map.put(arr[i], i);
}
System.out.println("no pair found");

 }
}