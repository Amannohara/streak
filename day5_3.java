// CHARACTER FREQUENCY

import java.util.*;
public class day5_3 {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        String str = sc.next();
    HashMap<Character , Integer> map = new HashMap<>();
for(int i = 0; i<str.length(); i++){
    char ch = str.charAt(i);
    if(map.containsKey(ch)){
        map.put(ch , map.get(ch) +1);
    }
    else{
        map.put(ch,1);
    }
}
for(char key : map.KeySet()){
    System.out.println(Key + " " + map.get(Key));
}

    }
}
