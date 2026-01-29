
SINGLISH TO SINHALA TRANSLITERATION TESTING (SWIFTTRANSLATOR)
SLIIT IT3040 - ITPM Assignment 01 (Semester 01)
======================================================================

PROJECT OVERVIEW:
-----------------
This project is an automated test suite designed to evaluate the 
Singlish-to-Sinhala conversion system available at:
https://www.swifttranslator.com/[cite: 13].

The main objective is to assess conversion accuracy, stability, and UI 
usability under various conditions[cite: 11]. The project includes
the full Playwright repository with script and configuration files[cite: 77].

TEST COVERAGE (35 SCENARIOS TOTAL):
-----------------------------------
* 24 Positive Functional Scenarios: Covers simple, compound, and complex 
  sentences, greetings, and technical terms[cite: 27].
* 10 Negative Functional Scenarios: Validates system robustness against 
  missing spaces, typographical errors, and unsupported formats[cite: 27].
* 01 UI Scenario: Verifies real-time output updating and input clearing 
  behavior[cite: 66, 392].

PREREQUISITES:
--------------
* Node.js (Latest LTS version)
* npm (Node Package Manager)

INSTALLATION:
-------------
1. Extract the zipped folder named with the registration number.
2. Open the terminal in the project directory.
3. Install dependencies:
   npm install

4. Install Firefox browser binaries:
   npx playwright install firefox

RUNNING THE TESTS:
------------------
Execute the tests in headed mode using Firefox with a single worker 
as required by the assignment instructions[cite: 68]:

npx playwright test --project=firefox --headed --workers=1

VIEWING THE REPORT:
-------------------
To see the detailed execution results after running the tests:
npx playwright show-report

SUBMISSION DETAILS:
-------------------
* Registration Number: IT23662278 [cite: 84]
* Name: Ashwin Indeewara