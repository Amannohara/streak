// HOUSE ROBBER 

import java.util.*;
public class day8_2 {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] house = new int[n];
    for(int i = 0; i<n; i++){
        house[i] = sc.nextInt();

    }
    if(n == 1){
        System.out.println(house[0]);
        return;
    }
    int[] dp = new int[n];

    dp[0] = house[0];
    dp[1] = Math.max(house[0], house[1]);
for(int i = 2; i<n; i++){
    dp[i] = Math.max(dp[i-1], house[i] + dp[i-2]);
}
System.out.println(dp[n-1]);
    }
}
