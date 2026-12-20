#include<bits/stdc++.h>
using namespace std;

int main(){
    int n,target;
    cin >> n >> target ;

    vector<int>arr(n);

    for(int i=0; i<n; i++)
        cin >> arr[i];
    
        int low = 0;
        int high = n-1;

        while(low<high){
            int sum = arr[low] + arr[high];
            if(sum == target){
                cout << low << " " << high;
                return 0;
            }
            else if(sum>target){
                high --;
            } 
            else 
            low ++;

                }

                cout<< "no pair found" <<endl;

}