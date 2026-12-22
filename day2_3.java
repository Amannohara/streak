// reverse each word in the sentence 

import java.util.*;
public class day2_3 {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        String sentence = sc.nextLine();
        String[] words = sentence.split(" ");
    for(String word : words){
        for(int i = word.length() -1; i>= 0; i--){
        System.out.print(word.charAt(i));
        }
        System.out.print(" ");
    }
    }
}
