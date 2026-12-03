#include <stdio.h>

int main() {
    int n, i, maxIndex = 0;
    
    printf("Enter number of employees: ");
    scanf("%d", &n);

    char name[n][50];   
    float sal[n];       

    for (i = 0; i < n; i++) {
        printf("\nEnter name of employee %d: ", i + 1);
        scanf("%s", name[i]);   
        printf("Enter salary of %s: ", name[i]);
        scanf("%f", &sal[i]);
    }

    for (i = 1; i < n; i++) {
        if (sal[i] > sal[maxIndex]) {
            maxIndex = i;
        }
    }

    printf("\nHighest Paid Employee:\n");
    printf("Name: %s\n", name[maxIndex]);
    printf("Salary: %.2f\n", sal[maxIndex]);

    return 0;
}


