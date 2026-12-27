// VALID PARENTHESES 

import java.util.*;
public class day5_3 {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        String str = sc.next();
    Stack<Character> stack = new Stack<>();
    for(char ch : str.toCharArray()){
        if(ch == '(' || ch == '{' || ch == '[' ){
stack.push(ch);
        }
        else{
            if(stack.isEmpty()){
                System.out.println("Invalid");
                return;
            }
            char top = stack.pop();

        if((ch == ')' && top  != '(') ||
           ( ch == '}' && top != '{') ||
           ( ch == ']' && top != ']')){
            System.out.println("Invalid");
            return;
           }
        }
    }
    if(stack.isEmpty())
        System.out.println("valid");
    else
        System.out.println("Invalid");
    }
}
