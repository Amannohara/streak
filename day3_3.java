// Common elements of two arrays.

import java.util.*;

public class day3_3 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Set<Integer> values = new HashSet<>();
        for (int i = 0; i < n; i++) {
            values.add(sc.nextInt());
        }

        int m = sc.nextInt();
        boolean found = false;
        for (int i = 0; i < m; i++) {
            int num = sc.nextInt();
            if (values.remove(num)) {
                System.out.println(num);
                found = true;
            }
        }

        if (!found) {
            System.out.println("no common element");
        }
        sc.close();
    }
}