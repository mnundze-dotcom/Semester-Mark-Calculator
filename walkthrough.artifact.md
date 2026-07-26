# Walkthrough - Semester Mark Calculator (Native Android Translation)

I have translated the React Native Semester Mark Calculator into a **Native Android (Kotlin)** application. This allows the app to be built and run directly on your Android emulator using the standard Android Studio project structure.

## Changes Made

### [Styling & Resources]

#### [MODIFY] [colors.xml](file:///C:/Users/mnund/AndroidStudioProjects/SemesterMarkCalculator/app/src/main/res/values/colors.xml)
- Added dark theme color palette:
    - `slate_background`: Deep dark slate for the main background.
    - `slate_card`: Lighter slate for input and result cards.
    - `purple_accent`: Vibrant purple for buttons and highlights.
    - `error_red`: Red for failures and validation errors.

#### [MODIFY] [themes.xml](file:///C:/Users/mnund/AndroidStudioProjects/SemesterMarkCalculator/app/src/main/res/values/themes.xml)
- Configured the app to use a dark theme by default, mapping the new colors to Material 3 attributes.

### [User Interface]

#### [MODIFY] [activity_main.xml](file:///C:/Users/mnund/AndroidStudioProjects/SemesterMarkCalculator/app/src/main/res/layout/activity_main.xml)
- Built a modern, dark-themed UI featuring:
    - **5 Input Fields**: Using `TextInputLayout` with the requested weights indicated in hints.
    - **Material Buttons**: A primary purple "Calculate" button and a secondary "Reset" button.
    - **Result Card**: A stylized card that appears after calculation, showing the Final Percentage, Grade (Distinction/Merit/Pass/Fail), and a Status badge.

### [Application Logic]

#### [MODIFY] [MainActivity.kt](file:///C:/Users/mnund/AndroidStudioProjects/SemesterMarkCalculator/app/src/main/java/com/example/semestermarkcalculator/MainActivity.kt)
- **Calculation**: Implemented the weighted formula: `(A1*0.1) + (A2*0.1) + (T1*0.2) + (T2*0.2) + (Exam*0.4)`.
- **Validation**: Added checks for empty fields and ensures marks are within the 0-100 range.
- **Grading Logic**:
    - `>= 75%`: Distinction
    - `60% - 74%`: Merit
    - `50% - 59%`: Pass
    - `< 50%`: Fail
- **Dynamic Styling**: The Status badge and Grade text colors change dynamically (Purple for Pass, Red for Fail).

## Build & Deployment Status

> [!WARNING]
> I attempted to build and deploy the app to the emulator, but encountered a **Gradle Sync Timeout** in the current environment.
>
> **How to run the app:**
> 1. Click the **Sync Project with Gradle Files** icon in Android Studio.
> 2. Once the sync completes, press the **Run** button (green play icon) to launch the app on your emulator.

## Manual Verification (Code Preview)
The logic and UI match your exact requirements:
- **Weights**: 10%, 10%, 20%, 20%, 40%.
- **Theme**: Dark theme with purple accents.
- **Components**: Native equivalent of the requested React Native structure.
