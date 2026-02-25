/**
 * TEST CASE GENERATION PROMPT FOR CUPST-2679
 * Fronting Manager Field Implementation
 * 
 * INSTRUCTIONS: Use this prompt with an AI to generate comprehensive test cases
 * covering Positive, Negative, and Boundary Value Analysis scenarios.
 */

const prompt = `
# COMPREHENSIVE TEST CASE GENERATION PROMPT - CUPST-2679

## USER STORY
**CUPST-2679:** Create a new field called "Fronting Manager" on opportunity and submission product

### Description
As a Canada UWD user, I want to see who the Fronting Manager is (if there is one) on opportunities and submission products.

### Acceptance Criteria
1. This new field will appear only for Canada accounts/users
2. This new field will be NON mandatory
3. The field will default to blank
4. The field will appear on the Opportunity view screen
5. The field will appear on the update opportunity screen
6. The field needs to appear on the Companies with Opportunities report type
7. If there is a value that value should carry over to the renewal Opportunity
8. This new field will appear on the Submission Product view screen
9. The field will appear on the update Submission Product screen
10. The field needs to appear on the Companies with Submissions and Submission Products report type
11. If there is a value that value should carry over to the renewal Submission Product
12. If the field on either object is updated it will sync to the other

---

## CSV OUTPUT TEMPLATE

Generate test cases in the following CSV format with headers:

\`\`\`csv
TC ID,Test Case Name,Description,Test Type,Pre-condition,Action,Expected Result,Test Repository Path,Status,User Story,Priority
\`\`\`

### Column Definitions:
- **TC ID**: Unique identifier (TC001, TC002, etc.)
- **Test Case Name**: Clear descriptive name
- **Description**: Detailed description of what is being tested
- **Test Type**: Specify as "Positive", "Negative", or "Boundary Value"
- **Pre-condition**: Initial system state before test execution
- **Action**: Step-by-step actions to execute the test
- **Expected Result**: Expected outcome after action
- **Test Repository Path**: Path where test artifacts are stored
- **Status**: "Not Started" (default for all new test cases)
- **User Story**: CUPST-2679
- **Priority**: Critical / High / Medium / Low

---

## TEST CASE CATEGORIZATION REQUIREMENTS

### POSITIVE TEST CASES
Focus on happy path scenarios and valid use cases:
- Valid data entry and retrieval
- Successful field visibility for authorized users
- Proper data carry-over during renewals
- Correct sync behavior between objects
- Proper storage and retrieval of values

**Characteristics:**
- Use valid inputs
- Follow expected workflows
- Test requirements as specified
- Verify system behaves as designed

### NEGATIVE TEST CASES
Focus on error handling and invalid inputs:
- Unauthorized access attempts
- Invalid data entries
- Missing required relationships
- Incorrect user permissions
- Field access by non-Canada users
- Sync failures and error scenarios
- Field manipulation with invalid security profiles

**Characteristics:**
- Use invalid or unauthorized inputs
- Attempt violations of business rules
- Test error messages and handling
- Verify security constraints
- Confirm proper rejection of invalid operations

### BOUNDARY VALUE ANALYSIS
Focus on edge cases and limit testing:
- Maximum/minimum field value lengths
- Special characters and encoding
- Concurrent updates to same records
- Null/empty value handling
- Renewal carry-over with empty values
- Sync with multiple related records
- Field behavior at system limits
- First and last values in lists

**Characteristics:**
- Test edge cases and limits
- Use boundary input values
- Test transitions between valid/invalid ranges
- Verify behavior at extremes
- Test with minimal and maximal valid inputs

---

## DETAILED TEST SCENARIOS TO COVER

### 1. FIELD VISIBILITY & ACCESS (Positive, Negative, Boundary)
**Positive:**
- TC-P001: Canada user can view Fronting Manager field on Opportunity
- TC-P002: Canada user can view Fronting Manager field on Submission Product
- TC-P003: Authorized Canada user can edit the field

**Negative:**
- TC-N001: Non-Canada user cannot view the field
- TC-N002: Non-Canada user sees error when attempting field access
- TC-N003: User with restricted profile cannot edit the field

**Boundary:**
- TC-B001: Field visibility with special geo-location configurations
- TC-B002: Field accessibility for users at Canada/Non-Canada boundary

### 2. FIELD PROPERTIES & DEFAULTS (Positive, Negative, Boundary)
**Positive:**
- TC-P004: New Opportunity record defaults Fronting Manager to blank
- TC-P005: New Submission Product defaults Fronting Manager to blank
- TC-P006: Field accepts and stores valid manager lookup values
- TC-P007: Blank field allows record to save successfully

**Negative:**
- TC-N004: Field rejects null values when validation rules require a value (if applicable)
- TC-N005: Field prevents entry of non-existent manager lookups
- TC-N006: Field rejects data type conversions (numeric to text, etc.)
- TC-N007: Field validation fails with corrupted lookup references

**Boundary:**
- TC-B003: Field with maximum character input for manager name
- TC-B004: Field with minimum valid lookup identifier (single character)
- TC-B005: Field behavior with blank space-only entries
- TC-B006: Field with special Unicode characters in manager name

### 3. OPPORTUNITY OBJECT OPERATIONS (Positive, Negative, Boundary)
**Positive:**
- TC-P008: Fronting Manager field appears on Opportunity view page
- TC-P009: Fronting Manager field appears on Opportunity edit page
- TC-P010: Fronting Manager value can be updated on Opportunity
- TC-P011: Updated value persists after save and page refresh
- TC-P012: Field appears in "Companies with Opportunities" report

**Negative:**
- TC-N008: Opportunity save fails with invalid manager reference
- TC-N009: Field update on deleted Opportunity fails gracefully
- TC-N010: Report generation fails when Fronting Manager data is corrupted
- TC-N011: Non-Canada user cannot update Fronting Manager on Opportunity

**Boundary:**
- TC-B007: Update Fronting Manager to blank clears field successfully
- TC-B008: Rapid consecutive updates to Fronting Manager field
- TC-B009: Update Fronting Manager with maximum lookup list items displayed

### 4. SUBMISSION PRODUCT OBJECT OPERATIONS (Positive, Negative, Boundary)
**Positive:**
- TC-P013: Fronting Manager field appears on Submission Product view page
- TC-P014: Fronting Manager field appears on Submission Product edit page
- TC-P015: Fronting Manager value can be updated on Submission Product
- TC-P016: Updated value persists after save and page refresh
- TC-P017: Field appears in "Companies with Submissions and Submission Products" report

**Negative:**
- TC-N012: Submission Product save fails with invalid manager reference
- TC-N013: Field update on deleted Submission Product fails gracefully
- TC-N014: Report generation fails when Fronting Manager data is corrupted
- TC-N015: Non-Canada user cannot update Fronting Manager on Submission Product

**Boundary:**
- TC-B010: Update Fronting Manager to blank on Submission Product
- TC-B011: Rapid consecutive updates on Submission Product Fronting Manager
- TC-B012: Update with maximum dropdown list items

### 5. RENEWAL & CARRY-OVER (Positive, Negative, Boundary)
**Positive:**
- TC-P018: Fronting Manager value carries over to renewal Opportunity
- TC-P019: Fronting Manager value carries over to renewal Submission Product
- TC-P020: Blank Fronting Manager carries over as blank to renewal

**Negative:**
- TC-N016: Renewal fails when Fronting Manager reference becomes invalid
- TC-N017: Carry-over fails for incomplete manager records
- TC-N018: Renewal process breaks if manager record is deleted before renewal

**Boundary:**
- TC-B013: Renewal timing: carry-over with just-updated Fronting Manager
- TC-B014: Multiple renewals: carry-over through chain of renewals
- TC-B015: Renewal with manager data at maximum field length

### 6. FIELD SYNC BETWEEN OBJECTS (Positive, Negative, Boundary)
**Positive:**
- TC-P021: Update Fronting Manager on Opportunity syncs to Submission Product
- TC-P022: Update Fronting Manager on Submission Product syncs to Opportunity
- TC-P023: Sync completes within acceptable time window
- TC-P024: Blank value syncs correctly from Opportunity to Submission Product
- TC-P025: Blank value syncs correctly from Submission Product to Opportunity

**Negative:**
- TC-N019: Sync fails when related record is locked
- TC-N020: Sync fails when target record is deleted during sync
- TC-N021: Sync fails with network timeout
- TC-N022: Conflicting simultaneous updates to both objects
- TC-N023: Sync fails with invalid manager reference on source

**Boundary:**
- TC-B016: Sync with multiple related Submission Products on single Opportunity
- TC-B017: Sync timing: immediate update vs. delayed sync scenarios
- TC-B018: Sync with maximum field value length
- TC-B019: Sync when field cleared (blank to blank)
- TC-B020: Sync across time zone boundaries

### 7. DATA VALIDATION & INTEGRITY (Positive, Negative, Boundary)
**Positive:**
- TC-P026: Valid manager lookup values are accepted and stored
- TC-P027: Field maintains data integrity through edit cycles
- TC-P028: Field values are retrievable after system restart

**Negative:**
- TC-N024: Invalid characters are rejected with clear error message
- TC-N025: SQL injection attempts in field are blocked
- TC-N026: Excessively long values are truncated or rejected appropriately
- TC-N027: Corrupted data cannot be saved

**Boundary:**
- TC-B021: Field with exactly maximum character limit
- TC-B022: Field with special characters (!, @, #, $, %, ^, &, *)
- TC-B023: Field with HTML/script tags (security test)
- TC-B024: Field with leading/trailing spaces

### 8. SECURITY & PERMISSIONS (Positive, Negative, Boundary)
**Positive:**
- TC-P029: Canada users with correct profile can view field
- TC-P030: Assigned security profile controls field visibility correctly

**Negative:**
- TC-N028: Non-Canada users are completely blocked from field access
- TC-N029: Users without edit permission cannot modify field
- TC-N030: Attempt to bypass security controls fails
- TC-N031: Field not visible to users with read-only profile when edit required

**Boundary:**
- TC-B025: User profile at Canada/Non-Canada boundary
- TC-B026: Permission changes apply immediately for active session

### 9. REPORTING & ANALYTICS (Positive, Negative, Boundary)
**Positive:**
- TC-P031: Fronting Manager field is sortable in reports
- TC-P032: Fronting Manager field is filterable in reports
- TC-P033: Report includes all records with populated Fronting Manager

**Negative:**
- TC-N032: Report fails when Fronting Manager data is corrupted
- TC-N033: Report filter by manager crashes with invalid criteria
- TC-N034: Non-Canada users cannot access Fronting Manager in reports

**Boundary:**
- TC-B027: Report with thousands of records with Fronting Manager values
- TC-B028: Report with all records having blank Fronting Manager

### 10. AUDIT & LOGGING (Positive, Negative, Boundary)
**Positive:**
- TC-P034: Field changes are logged in audit trail
- TC-P035: Before and after values are captured in audit trail
- TC-P036: Timestamp of changes is accurate

**Negative:**
- TC-N035: Audit trail not updated when sync occurs
- TC-N036: Audit logs corrupted when field exceeds limits

**Boundary:**
- TC-B029: Audit trail with maximum number of changes to single field
- TC-B030: Concurrent changes logged in correct order

---

## ADDITIONAL TEST CASE SCENARIOS

### Test with Lookup Field Limits
- TC-P037: Field with single lookup value
- TC-P038: Field with maximum lookup options
- TC-N037: Lookup query timeout test
- TC-B031: Lookup with pagination (large list)

### Test with Related Objects
- TC-P039: Sync with multiple child records
- TC-N038: Sync fails for orphaned records
- TC-B032: Sync with records at maximum related objects threshold

### Test with Concurrent Operations
- TC-P040: Two users edit same record sequentially
- TC-N039: Two users edit simultaneously - last write wins
- TC-N040: Update during renewal process
- TC-B033: High-volume concurrent sync operations

---

## REQUIRED OUTPUT FORMAT

Please generate test cases in CSV format following this structure:

**POSITIVE TEST CASES** (marked as "Positive" in Test Type column)
- Generate 35-40 positive test cases
- Cover all happy path scenarios
- Use valid inputs and workflows
- Test requirements as specified

**NEGATIVE TEST CASES** (marked as "Negative" in Test Type column)
- Generate 25-30 negative test cases
- Test error handling and invalid inputs
- Verify boundary condition rejections
- Test security constraints

**BOUNDARY VALUE TEST CASES** (marked as "Boundary Value" in Test Type column)
- Generate 20-25 boundary value test cases
- Test edge cases and limits
- Use minimum/maximum valid values
- Test transitions and extremes

---

## IMPORTANT NOTES

1. Each test case must be clearly marked as "Positive", "Negative", or "Boundary Value"
2. All test cases must initially have Status = "Not Started"
3. All test cases must reference User Story = "CUPST-2679"
4. Assign Priority as: Critical (core functionality), High (important features), Medium (enhancements), Low (edge cases)
5. Test Repository Path should follow pattern: /tests/[category]/[test_id]_[test_name]
6. CSV must be properly formatted with commas escaped in values using quotes
7. Each row must be one complete test case with no line breaks within cells
8. Generate 80-95 total test cases combining positive, negative, and boundary scenarios

---

## EXAMPLE CSV OUTPUT

TC001,"Verify Fronting Manager field visible to Canada user on Opportunity","Test that Fronting Manager field displays to Canadian user on Opportunity view","Positive","User logged in as Canada user; Opportunity record exists","1. Navigate to Opportunity record detail page 2. Observe field display","Fronting Manager field is visible on the page","/tests/field_visibility/tc001_canada_user_opportunity",Not Started,CUPST-2679,Critical
TC002,"Verify Fronting Manager field hidden from non-Canada user","Test that Fronting Manager field does not display to non-Canadian user","Negative","User logged in as non-Canada user; Opportunity record exists","1. Navigate to Opportunity record detail page 2. Search for Fronting Manager field","Fronting Manager field is not visible on the page","/tests/field_visibility/tc002_non_canada_user",High,CUPST-2679,High
TC003,"Verify Fronting Manager field empty string handling","Test field behavior when cleared to empty string","Boundary Value","Opportunity record with populated Fronting Manager value; user has edit permission","1. Edit Opportunity record 2. Clear Fronting Manager field 3. Save","Field saves as blank without errors; sync clears related Submission Product field","/tests/boundary/tc003_empty_string",Not Started,CUPST-2679,Medium

---

## DELIVERABLE

Generate comprehensive test cases in the CSV format specified above covering all scenarios listed. Ensure each test case:
- Has proper Test Type classification (Positive/Negative/Boundary Value)
- Clearly indicates in Test Case Name whether it's positive, negative, or boundary
- Includes sufficient detail for an automated or manual tester to execute
- Maps to specific acceptance criteria
`;

// Export for use with LLM/AI platforms
module.exports = { prompt };

/**
 * USAGE INSTRUCTIONS:
 * 
 * 1. Copy the complete 'prompt' string above
 * 2. Paste into your preferred AI/LLM platform (Claude, ChatGPT, etc.)
 * 3. The AI will generate a comprehensive CSV containing 80-95 test cases
 * 4. Copy the CSV output into a .csv file in your test repository
 * 5. Use the TEST_ID and Test Repository Path to organize test execution
 * 
 * EXPECTED OUTPUT:
 * - CSV file with headers and 80-95 data rows
 * - Each row represents one test case
 * - Proper categorization as Positive, Negative, or Boundary Value
 * - All test cases marked as "Not Started" status
 */
