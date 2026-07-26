# Implementation Plan - Run Semester Mark Calculator on Emulator

The goal is to run the calculator application on an Android emulator.

> [!IMPORTANT]
> The current project is a **Native Android (Kotlin)** project. The `index.tsx` file created previously is **React Native**, which cannot be executed directly by this project's build system.
>
> To fulfill your request to "run this code" on the emulator, I will **translate the React Native logic and UI into Native Android (Kotlin/XML)**. This will allow the app to be built and deployed using the standard Android Studio tools already configured in this project.

## Proposed Changes

### [Resources & Styling]

#### [MODIFY] [colors.xml](file:///C:/Users/mnund/AndroidStudioProjects/SemesterMarkCalculator/app/src/main/res/values/colors.xml)
- Define the dark slate background (`#0F172A`) and purple accents (`#A855F7`).

#### [MODIFY] [themes.xml](file:///C:/Users/mnund/AndroidStudioProjects/SemesterMarkCalculator/app/src/main/res/values/themes.xml)
- Set the app theme to a dark base and use the purple color for the primary/accent colors.

### [Layout]

#### [MODIFY] [activity_main.xml](file:///C:/Users/mnund/AndroidStudioProjects/SemesterMarkCalculator/app/src/main/res/layout/activity_main.xml)
- Create a UI using a `ScrollView` and `LinearLayout`.
- Add 5 `TextInputLayout` fields for:
    - Assignment 1 (10%)
    - Assignment 2 (10%)
    - Test 1 (20%)
    - Test 2 (20%)
    - Exam (40%)
- Add a "Calculate Result" `MaterialButton` (Purple).
- Add a "Reset" button.
- Add a hidden `CardView` or layout to display the results (Percentage, Grade, Status).

### [Logic]

#### [MODIFY] [MainActivity.kt](file:///C:/Users/mnund/AndroidStudioProjects/SemesterMarkCalculator/app/src/main/java/com/example/semestermarkcalculator/MainActivity.kt)
- Implement `ViewBinding` to interact with the UI.
- Implement input validation (0-100 check).
- Implement the weighted calculation: `(A1*0.1) + (A2*0.1) + (T1*0.2) + (T2*0.2) + (Exam*0.4)`.
- Implement grade thresholds:
    - Distinction: >= 75%
    - Merit: 60-74%
    - Pass: 50-59%
    - Fail: < 50%
- Update the UI to show the result card upon calculation.

## Verification Plan

### Automated Build & Deploy
- Run `app:assembleDebug` to ensure no compilation errors.
- Use the `deploy` tool to launch the app on the active emulator.

### Manual Verification
- Enter sample marks (e.g., all 50s should result in 50% Pass).
- Enter high marks (e.g., all 80s should result in 80% Distinction).
- Verify the "Reset" button clears the inputs and hides the results.
