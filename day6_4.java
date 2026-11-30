// VALID PALINDROME - TWO POINTER;

import java.util.*;
public class day6_4 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String str = sc.next();

        int left = 0;
        int right = str.length() - 1;

        while (left < right) {
            if (str.charAt(left) != str.charAt(right)) {
                System.out.println("not palindrome");
                return;
            }
            left++;
            right--;
        }

        System.out.println("palindrome");
    }
}
