# COMP3074 Assignment 2: React Native Pay Calculator

**Student:** Ariana Cruz, **Student ID:** 101346000

A React Native (Expo) app that calculates regular pay, overtime pay, total pay and tax.
It has two screens, **Main** (the calculator) and **About** (name and student ID), connected by a navigation drawer.

## Features

- **Navigation drawer** (React Navigation) with *Pay Calculator* and *About* items
- **About screen** showing full name and student ID, plus a *Back to Calculator* button
- **Inputs:** hours worked, hourly rate ($), tax rate (%)
- **Outputs:** Pay, Overtime pay, Total pay, Tax
- **Validation:** empty, non-numeric or negative values (and tax over 100%) show an error under the field instead of crashing

## Pay rules

| Hours worked | Pay | Overtime pay |
|---|---|---|
| 40 or less | `hours × rate` | `0` |
| More than 40 | `40 × rate` | `(hours − 40) × rate × 1.5` |

- `total pay = pay + overtime pay`
- `tax = total pay × tax rate` (tax rate is entered as a percentage, e.g. `13` means 13%)

**Example:** 45 hours at $20/h with 13% tax gives Pay $800.00, Overtime $150.00, Total $950.00, Tax $123.50.

## Running on the Android Emulator

**Requirements:** Node.js 20 or later, Android Studio with an emulator (tested on a Pixel 6 AVD).

```bash
git clone https://github.com/cozyyyaria/COMP3074_Assignment2.git
cd COMP3074_Assignment2
npm install
npx expo start --go --android
```

`--go` runs the app in **Expo Go**, and `--android` opens it on the running emulator.
The first time, Expo installs Expo Go on the emulator.

**Troubleshooting:** if the app shows *"Cannot read property 'bytecode' of undefined"*, the dev server was started before the packages were installed. Stop it with Ctrl+C and restart with a clean cache:

```bash
npx expo start --go --android -c
```

## Tests

The calculation and validation logic are pure functions with unit tests (Node's built-in test runner, no extra libraries):

```bash
npm test
```

## Project structure

```
App.js                     Navigation: drawer with Main and About screens
screens/
  MainScreen.js            Inputs, Calculate button, validation errors, results card
  AboutScreen.js           Name, student ID, Back to Calculator button
utils/
  payCalculator.js         calculatePay(): the pay/overtime/total/tax rules
  validateInputs.js        validateInputs(): text input -> numbers or error messages
__tests__/                 Unit tests for the two utils files
```

## Emulator demo checklist

1. Launch the app on the Android Emulator.
2. Enter hours, hourly rate and tax rate.
3. **40 hours or fewer:** e.g. 35 h, $20, 10% gives Pay $700.00, Overtime $0.00, Total $700.00, Tax $70.00.
4. **More than 40 hours:** e.g. 45 h, $20, 13% gives Pay $800.00, Overtime $150.00, Total $950.00, Tax $123.50.
5. Open the drawer (☰), then tap **About** to show the name and student ID.
6. Go back to Main with **Back to Calculator** (or the drawer's *Pay Calculator* item).
7. *(Optional)* Leave a field empty or type letters to show the validation messages.

## Built with

Expo SDK 58 · React Native 0.88 · React Navigation 7 (drawer)
