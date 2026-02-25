# Test Case Generation Prompt for CUPST-2679

## User Story
**CUPST-2679:** Create a new field called "Fronting Manager" on opportunity and submission product

## Objective
Generate comprehensive test cases for the Fronting Manager field implementation across Opportunity and Submission Product objects in the Canada Underwriting Production Support (UWD) system.

## Template Format
Use the following format for each test case:
```
TC ID: [Sequential ID - TC001, TC002, etc.]
Test case Name: [Clear, concise name]
Description: [Detailed description of what is being tested]
Pre-condition: [State of system before test execution]
Action: [Steps to execute the test]
Expected Result: [What should happen after the action]
Test Repository Path: [Path to test files]
Status: [Not Started / In Progress / Completed]
User Story: CUPST-2679
Priority: [Critical / High / Medium / Low]
```

## Acceptance Criteria to Test
1. **Field Location & Visibility:**
   - Field appears only for Canada accounts/users
   - Field appears on Opportunity view screen
   - Field appears on update Opportunity screen
   - Field appears on Submission Product view screen
   - Field appears on update Submission screen
   - Field appears on "Companies with Opportunities" report type
   - Field appears on "Companies with Submissions and Submission Products" report type

2. **Field Properties:**
   - Field is non-mandatory
   - Field defaults to blank/empty value
   - Field properly stores and retrieves data

3. **Data Carry-over & Sync:**
   - Value carries over to renewal Opportunity
   - Value carries over to renewal Submission Product
   - Field syncs between Opportunity and Submission Product when either is updated
   - Sync maintains data integrity and consistency

## Test Categories

### Category 1: Field Visibility & Access
- Test that Canada users can see the field on required screens
- Test that non-Canada users cannot see or access the field
- Test field visibility in different page layouts

### Category 2: Field Properties & Defaults
- Test field is non-mandatory (can save records without populating)
- Test field defaults to blank
- Test field accepts valid input values
- Test field data type and format

### Category 3: Opportunity Object
- Test field on Opportunity view page
- Test field on Opportunity edit/update page
- Test field in "Companies with Opportunities" report
- Test field in reporting filters and sorting

### Category 4: Submission Product Object
- Test field on Submission Product view page
- Test field on Submission Product edit/update page
- Test field in "Companies with Submissions and Submission Products" report
- Test field in reporting filters and sorting

### Category 5: Renewal & Carry-over
- Test value carries over from original Opportunity to renewal Opportunity
- Test value carries over from original Submission Product to renewal Submission Product
- Test carry-over with null/blank values
- Test carry-over with populated values

### Category 6: Field Sync
- Test that updating Fronting Manager on Opportunity syncs to related Submission Product
- Test that updating Fronting Manager on Submission Product syncs to related Opportunity
- Test sync with multiple related records
- Test sync validation and error handling

### Category 7: Negative & Edge Cases
- Test field behavior with invalid data
- Test field behavior with special characters
- Test concurrent updates to synced records
- Test field access with different security profiles

## Additional Instructions
- Generate 25-35 comprehensive test cases covering all acceptance criteria
- Ensure test cases are independent and can be executed in any order
- Include positive and negative test scenarios
- Focus on user experience and data integrity
- Test both direct user actions and system-generated actions (renewals)
- Include edge cases and boundary conditions
- Assign appropriate priority levels (Critical for core functionality, High for important features, Medium for enhancements, Low for edge cases)
- Mark all test cases as "Not Started" status initially

## Output Format
Generate test cases as individual entries using the template format above. Each test case should be numbered sequentially and cover a specific aspect of the functionality.
