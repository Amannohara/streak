// FIRST REPEATED CHARACTER

import java.util.*;
public class day5_4 {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        String str = sc.next();
        HashSet<Character> set = new HashSet<>();

        for(char ch : str.toCharArray()){
            if(set.contains(ch)){
                System.out.println(ch); 
                return;
            }
            set.add(ch);
        }
        System.out.println("NO REPEATED CHARACTER");
    }
}
