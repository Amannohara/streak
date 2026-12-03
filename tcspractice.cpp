#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;

    int bits = 0;

    for (int temp = n; temp > 0; temp = temp >> 1) {
        bits++;
    }

    int result = 0;

    for (int i = 0; i < bits; i++) {
        if ((n & (1 << i)) == 0)
            result = result | (1 << i);
    }

    cout << result;

    return 0;
}