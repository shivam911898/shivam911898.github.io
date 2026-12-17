# Shivam Studio Tools

Five small, browser-based tools by Shivam Kumar Yadav. Each one turns a business rule into an editable estimate that can be copied or printed.

[Open the portfolio](https://shivam911898.github.io/)

| Demo | Try this |
| --- | --- |
| [Room booking](https://shivam911898.github.io/#homestays) | Increase the advance beyond the stay total to see the refund due. |
| [Catering](https://shivam911898.github.io/#catering) | Change 135 guests to 145. The 150-plate minimum keeps the total unchanged. |
| [Print shop](https://shivam911898.github.io/#print-shops) | Double the quantity and compare the cost per copy after setup and discount. |
| [Wedding coverage](https://shivam911898.github.io/#photography) | Compare 300, 301 and 307 photos to see the extra sheets round up. |
| [Venue comparison](https://shivam911898.github.io/#workshops) | Switch attendance from 35 to 20 and watch the cheaper venue change. |

## Implementation

The single HTML file uses vanilla JavaScript, CSS Grid and native form validation. A shared renderer reads each tool’s input schema and calculation function. The URL fragment selects a tool without exposing form values. Drafts persist across tab switches and clear on refresh. All examples are fictional and use Indian rupees.

## Run locally

Open `index.html` in a browser. No installation, API key or backend is required. Run `node calculators.test.cjs` from the repository root to check the calculation examples and boundary cases.

Built with AI assistance from OpenAI Codex. The automated tests cover pricing logic. They do not exercise the print dialog or clipboard permissions.
