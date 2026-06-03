# Up-Grade: Program Development Life Cycle, Algorithms, and Flowcharts

This document outlines the software engineering and computer science documentation for the **Up-Grade** platform—a Progressive Web Application designed specifically to calculate, track, and optimize student grade points (GP & CGPA) under the Nigerian educational grading standards (NUC and NBTE).

---

## 1. Program Development Life Cycle (PDLC)

The development of the **Up-Grade** platform follows the standard five-stage **Program Development Life Cycle (PDLC)**, structured to address specific accessibility challenges in Nigerian tertiary institutions.

```
       ┌────────────────────────┐
       │ 1. PROBLEM ANALYSIS    │
       └───────────┬────────────┘
                   ▼
       ┌────────────────────────┐
       │ 2. SYSTEM DESIGN       │
       └───────────┬────────────┘
                   ▼
       ┌────────────────────────┐
       │ 3. CODING & IMPL.      │
       └───────────┬────────────┘
                   ▼
       ┌────────────────────────┐
       │ 4. TESTING & DEBUG     │
       └───────────┬────────────┘
                   ▼
       ┌────────────────────────┐
       │ 5. PWA DEPLOY & MAINT. │
       └────────────────────────┘
```

### Stage 1: Problem Analysis (Requirements & Feasibility)
*   **The Problem:** Students in Nigerian tertiary institutions (Universities under NUC and Polytechnics under NBTE) struggle to keep track of their cumulative GPAs. Calculations are often prone to errors, done manually on paper, or delayed due to school portal downtime.
*   **Target Audience Constraints:** Nigerian students often face high internet data costs and unstable network coverage.
*   **Solution Requirements:**
    *   **PWA Standalone Engine:** Must work offline under cold start scenarios using cached service-worker configurations.
    *   **Dual Grading Scales:** Automatically shift calculations between the NUC standard (5.0 CGPA Scale for Universities) and NBTE standard (4.0 CGPA Scale for Polytechnics).
    *   **Dynamic GPA Simulation:** Real-time feedback for prospective semester planning without altering historical data.

### Stage 2: System Architecture Design
*   **Frontend UI & UX:** Engineered with React 18 and styled via Tailwind CSS, utilizing a consistent typography hierarchy (Space Grotesk and Inter) and high contrast, accessible components.
*   **PWA Architectural Framework:**
    *   `manifest.json`: Provisions custom launcher credentials, background theme configurations, and responsive touch targets.
    *   `service-worker.js`: Implements safe local asset caching (`index.html`, bundle scripts, image assets, manifest files).
*   **Data Models & Types:** Described in `/src/types.ts` (e.g., `GradeItem`, `UserProfile`, `FinancialTransaction`).

### Stage 3: Coding & Implementation
*   **Language Selection:** TypeScript (verifiably safe typed structures, named imports, standard enums, static type checking).
*   **Modular Views:**
    *   `LandingView.tsx`: Entry point showcasing application PWA installation guides, dynamic landing modules, and system features.
    *   `AcademicProgressView.tsx`: Host component tracking and computing grades, displaying trend charts, and simulating CGPA performance.

### Stage 4: Testing & Quality Assurance
*   **Verification Strategy:** Automated linter passes (`tsc --noEmit`) and bundle outputs verification (`vite build`).
*   **Visual Validation:** Multi-device viewport validation (Fluid desktop responsive containers and 44px min touch ranges for responsive Android & iOS layouts).

### Stage 5: Deployment, Installation & Maintenance
*   **Production Build Bundle:** Compressed bundled distributions launched via a production static web-container or proxied full-stack Cloud Run deployment.
*   **Installation System:** Dynamic hook intercepts the `beforeinstallprompt` browser event. When on an Apple iOS device, sheathed visual instruction sheets guide the user through the Safari "Share -> Add to Home Screen" workflow.

---

## 2. Mathematical Algorithms

The calculating engine of the **Up-Grade** platform implements weighted sum calculations to compute sessional averages recursively.

### Algorithm A: Grade Point Average (GPA) Calculation

The GPA for any given semester is calculated using the weighted sum of credit units:

$$\text{GPA} = \frac{\sum_{i=1}^{n} (CU_i \times GP_i)}{\sum_{i=1}^{n} CU_i}$$

Where:
* $n$ = Number of courses in the semester.
* $CU_i$ = Credit Units assigned to the $i$-th course.
* $GP_i$ = Grade Point corresponding to the letter grade obtained in the $i$-th course.

#### Grade-to-Point Mapping Arrays

*   **NUC Standard Grading scale (5.0 Scale):**
    *   `A` = 5 points
    *   `B` = 4 points
    *   `C` = 3 points
    *   `D` = 2 points
    *   `E` = 1 point (legacy/legacy-compatible)
    *   `F` = 0 points
*   **NBTE Standard Grading scale (4.0 Scale):**
    *   `A` = 4 points
    *   `AB` / `B+` / `B` = 3 points
    *   `BC` / `C+` / `C` = 2 points
    *   `CD` / `D+` / `D` = 1 point
    *   `F` = 0 points

#### Step-by-Step Computational Pseudocode:
```text
FUNCTION ComputeGPASemester(courseList, gradingScale):
    Initialize totalCreditUnits = 0
    Initialize totalWeightedPoints = 0
    
    // Choose grading points mapping
    IF gradingScale EQUALS 4 THEN
        activeMAP = { 'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0 }
    ELSE
        activeMAP = { 'A': 5, 'B': 4, 'C': 3, 'D': 2, 'F': 0 }
    END IF

    FOR EACH course IN courseList DO:
        points = activeMAP[course.grade]
        weightedPoints = course.credits * points
        
        totalCreditUnits = totalCreditUnits + course.credits
        totalWeightedPoints = totalWeightedPoints + weightedPoints
    END FOR

    IF totalCreditUnits EQUALS 0 THEN
        RETURN 0.00
    ELSE
         calculatedGPA = totalWeightedPoints / totalCreditUnits
         RETURN ROUND(calculatedGPA, TO 2 DECIMAL PLACES)
    END IF
END FUNCTION
```

---

### Algorithm B: Cumulative Grade Point Average (CGPA) Calculation

The CGPA accumulates multiple semesters over semesters, weighting each by its credit footprint:

$$\text{CGPA} = \frac{\sum_{j=1}^{m} \text{TotalWeightedPoints}_j}{\sum_{j=1}^{m} \text{TotalCreditUnits}_j}$$

Where $m$ is the total number of semesters recorded. This ensures that a 6-unit course has double the influence on the overall CGPA compared to a 3-unit course.

---

### Algorithm C: Academic Standing Determination

Based on the computed CGPA and the selected grading scale standard, the system dynamically returns academic standing:

```text
FUNCTION GetAcademicStanding(cgpa, gradingScale):
    IF gradingScale EQUALS 5 THEN
        IF cgpa >= 4.50 THEN RETURN ("First Class", "Outstanding records")
        ELSE IF cgpa >= 3.50 THEN RETURN ("Second Class Upper (2/1)", "Very strong sessional record")
        ELSE IF cgpa >= 2.40 THEN RETURN ("Second Class Lower (2/2)", "Satisfactory sessional progress")
        ELSE IF cgpa >= 1.50 THEN RETURN ("Third Class", "Minimal completion level")
        ELSE RETURN ("Fail / Probation", "Academic warning status")
    ELSE
        IF cgpa >= 3.50 THEN RETURN ("Distinction", "Outstanding polytechnic honors")
        ELSE IF cgpa >= 3.00 THEN RETURN ("Upper Credit", "Very strong polytechnic record")
        ELSE IF cgpa >= 2.50 THEN RETURN ("Lower Credit", "Satisfactory polytechnic progress")
        ELSE IF cgpa >= 2.00 THEN RETURN ("Pass", "Minimal diploma completion")
        ELSE RETURN ("Fail / Probation", "Academic warning status")
    END IF
END FUNCTION
```

---

## 3. System Flowcharts

Below are logical diagrams illustrating key runtime processes within the application.

### Flowchart 1: Interactive GPA Simulation Engine Logic

This flowchart shows how the system dynamically processes additions, updates, and removals of courses in the simulator panel and returns recalculations.

```
                  ┌─────────────────────────┐
                  │ Start Simulator Session │
                  └────────────┬────────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Retrieve active     │
                    │ `gradeScale` (4/5)  │
                    └──────────┬──────────┘
                               │
                               ▼
                   ┌───────────────────────┐
                   │ User enters Course    │
                   │ Name, Credits & Grade │
                   └───────────┬───────────┘
                               │
                               ▼
                     /───────────────────\
                    <  Add Course Event?  >
                     \───────────────────/
                               │
                     ┌─────────┴─────────┐
                     │ Yes               │ No (Remove event)
                     ▼                   ▼
           ┌──────────────────┐    ┌─────────────────────┐
           │ Append course to │    │ Remove course ID    │
           │ `simulatedList`  │    │ from `simulatedList`│
           └─────────┬────────┘    └─────────┬───────────┘
                     │                       │
                     └─────────┐   ┌─────────┘
                               │   │
                               ▼   ▼
               ┌─────────────────────────────────┐
               │ Compute Cumulative Sum of:      │
               │   - Total Credits               │
               │   - Credits * Grade Points Value│
               └────────────────┬────────────────┘
                                │
                                ▼
                       /─────────────────\
                      <   Credits > 0?    >
                       \─────────────────/
                         │             │
                    Yes  │             │ No
                         ▼             ▼
           ┌─────────────────────┐ ┌───────────────────┐
           │ GPA = Total Points  │ │ Set GPA = 0.00    │
           │      / Total Credits│ └─────────┬─────────┘
           └──────────┬──────────┘           │
                      │                      │
                      └────────┐    ┌────────┘
                               │    │
                               ▼    ▼
                   ┌───────────────────────┐
                   │ Update UI Display     │
                   │ (`calculatedSimGPA`)  │
                   └───────────┬───────────┘
                               │
                               ▼
                  /─────────────────────────\
                 <  User clicks "Apply"?     >
                  \─────────────────────────/
                    │                     │
                Yes │                     │ No
                    ▼                     ▼
          ┌─────────────────────┐ ┌───────────────────┐
          │ Save CGPA to Global │ │ Wait for course   │
          │ User Profile State  │ │ simulation edit   │
          └───────────┬─────────┘ └───────────────────┘
                      │
                      ▼
                   [ End ]
```

---

### Flowchart 2: Progressive Web App (PWA) Lifecycle Action flow

Illustrates how the installation prompt resolves visually across different consumer systems.

```
                       ┌─────────────────────────┐
                       │ User visits Up-Grade App│
                       └────────────┬────────────┘
                                    │
                                    ▼
                         /─────────────────────\
                        <  Is App Installed?    >
                         \─────────────────────/
                           │                 │
                      No   │                 │ Yes
                           ▼                 ▼
                /─────────────────────\   ┌───────────────────────┐
               <  Check Browser Agent  >  │ Hide Install Prompt   │
                \─────────────────────/   │ Launch in Standalone  │
                  /          │        \   └───────────────────────┘
                 /           │         \
         Android/Chrome  Apple/iOS   Other Desktop
               /             │           \
              ▼              ▼            ▼
      ┌──────────────┐┌──────────────┐┌──────────────┐
      │ Cache event  ││ Detect state ││ Provide clean│
      │ beforeinstall││ via UA agent││ icon/URL bar │
      │ prompt       ││              ││ install trigger
      └──────┬───────┘└──────┬───────┘└──────┬───────┘
             │               │               │
             └───────────────┼───────────────┘
                             │
                             ▼
              /─────────────────────────────\
             <  User clicks "Install App"?   >
              \─────────────────────────────/
                │            │             │
                │ Android    │ iOS         │ Other Desktop
                ▼            ▼             ▼
         ┌─────────────┐┌────────────┐┌─────────────┐
         │ Prompt      ││ Open iOS   ││ Open Desktop│
         │ standard    ││ PWA Guide ││ PWA Guide  │
         │ system asks ││ Modal with ││ Modal showing
         │ for consent ││ sequential ││ URL bar icon│
         └──────┬──────┘│ share steps│└──────┬──────┘
                │       └────────────┘       │
                ▼                            ▼
         ┌─────────────┐              ┌─────────────┐
         │ If YES, launch             │ Click "Done"│
         │ shortcut on │              │ and complete│
         │ launcher    │              │ manual steps│
         └─────────────┘              └─────────────┘
```
