// MERGE TWO SORTED ARRAYS 

import java.util.*;
public class day3_1 {
public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
int m = sc.nextInt();

int[] arr1 = new int [n];
int[] arr2 = new int[m];
int[] result = new int[n+m];

for(int i = 0; i<n; i++){
    arr1[i] = sc.nextInt();
}
for(int i = 0; i<m; i++){
    arr2[i] = sc.nextInt();

}
int i = 0, j=0 , k =0;

while(i<n && j<m){
    if(arr1[i] <= arr2[j]){
        result[k++] = arr1[i++];
    }
    else{
        result[k++] = arr2[j++];
    }
}
    while(i<n){
        result[k++] = arr2[j++];
    }
    while(j<m){
        result[k++] = arr2[j++];
    }
    for(int x : result)
        System.out.print(x + " ");


}    
}
