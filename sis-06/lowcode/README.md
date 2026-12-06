# Google Sheets low-code version

The live configuration is the private Google Sheet named **DueDate Task List - SIS 06**:
https://docs.google.com/spreadsheets/d/13gLlOC6wVDpXW1SzySaDcGfdvO9ldR0inswdOulgV8M/edit

Enter one task title in column A and its due date in column B. The formula in column C checks
the title length, date value, and whether the date is today or later, then displays either an
added result or a specific validation error. Formula rows are prefilled through row 20.

`DueDate Task List - SIS 06.csv` is the platform CSV export. It preserves the sample inputs and
calculated results as values; CSV does not preserve the spreadsheet formulas. The live sheet is
the source for the formula configuration. The sheet remains private and uses fictional sample data.
Rows 7–18 contain the inputs for the shared test cases T2–T7 and their formula results; T8 cannot
be induced or verified faithfully with this formula-only sheet.
