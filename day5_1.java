// REMOVE DUPLICATES FROM SORTED ARRAY = TWO POINTER

import java.util.*;

public class day5_1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        int m = 0;
        for (int j = 1; j < n; j++) {
            if (arr[m] != arr[j]) {
                m++;
                arr[m] = arr[j];
            }
        }

        for (int k = 0; k <= m; k++) {
            System.out.print(arr[k] + " ");
        }
    }
}
