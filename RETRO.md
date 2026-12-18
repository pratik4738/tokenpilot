# Retrospective draft

## 1. Hardest bug
The first test run failed before executing tests because the installed Vitest release could not load its native binding. Installing Vitest 3.2.4 allowed the test suite to run. More investigation and the author's own observations are needed for the full retrospective.

## 2. Decision reversed
The initial plan assumed the PDF reader was unavailable. Installing pypdf made the assignment text available and confirmed the requirements. The author should expand this with a personal account of the decision.

## 3. Intake prompt evolution
The initial extraction prompt requires null for missing numeric values. A description such as “a long system prompt” must not become an invented token count. A real failing model response and its fix have not yet been recorded.

## 4. AI tools
Codex assisted with implementation, documentation and checks. Generated code and calculations require verification. A test runner startup failure was caught by executing the tests. The author should record their own assessment before submission.

## 5. Self-rating
Pending the author's ratings and one sentence each for discipline, code quality, design sense, problem-solving and product thinking.

