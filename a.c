#include <stdio.h>
#include <string.h>

#define MAX_USERS 5
#define MAX_EXAMS 3


typedef struct {
    char username[20];
    char password[20];
    int isTeacher; 
} User;

int login(User users[], int *currentUser);
void conductExam(int examChoice);
void takeExam(int examChoice);
int main() {
    
    User users[MAX_USERS] = {
        {"admin", "admin123", 1}, 
        {"student1", "password1", 0}, 
        {"student2", "password2", 0},
        {"student3", "password3", 0}, 
        {"student4", "password4", 0}  
    };
    
    int currentUser = -1;  
    int choice, examChoice;

    
    if (!login(users, &currentUser)) {
        printf("Login failed! Exiting...\n");
        return 0;
    }

    
    if (users[currentUser].isTeacher) {
        printf("\nWelcome, Teacher %s!\n", users[currentUser].username);
        printf("You can conduct the following exams:\n");
        printf("1. Exam 1\n2. Exam 2\n3. Exam 3\n");
        printf("Please select an exam to conduct (1-3): ");
        scanf("%d", &examChoice);
        if (examChoice >= 1 && examChoice <= MAX_EXAMS) {
            conductExam(examChoice);
        } else {
            printf("Invalid choice!\n");
        }
    } else {
        printf("\nWelcome, Student %s!\n", users[currentUser].username);
        printf("You can take the following exams:\n");
        printf("1. Exam 1\n2. Exam 2\n3. Exam 3\n");
        printf("Please select an exam to take (1-3): ");
        scanf("%d", &examChoice);
        if (examChoice >= 1 && examChoice <= MAX_EXAMS) {
            takeExam(examChoice);
        } else {
            printf("Invalid choice!\n");
        }
    }

    return 0;
}


int login(User users[], int *currentUser) {
    char username[20], password[20];

    printf("Enter username: ");
    scanf("%s", username);
    printf("Enter password: ");
    scanf("%s", password);

    for (int i = 0; i < MAX_USERS; i++) {
        if (strcmp(users[i].username, username) == 0 && strcmp(users[i].password, password) == 0) {
            *currentUser = i;
            return 1; 
        }
    }
    return 0; 
}


void conductExam(int examChoice) {
    printf("You are conducting Exam %d.\n", examChoice);
    
    printf("Exam %d conducted successfully!\n", examChoice);
}


void takeExam(int examChoice) {
    printf("You are taking Exam %d.\n", examChoice);
    
    printf("Exam %d completed successfully!\n", examChoice);
}
