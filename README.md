
# LinkedIn Language Requirement Detector

A lightweight Chrome extension that automatically detects whether a LinkedIn job posting requires **German**, **English**, both, or no language requirement.

## ✨ Features

* Detects **German Required**
* Detects **English Required**
* Detects **German & English Required**
* Works with LinkedIn dynamic page navigation
* Handles German compound words & umlauts
* Runs automatically when switching jobs
* Lightweight & privacy-friendly (runs locally)

## 🚀 Installation

1. Open Chrome extensions:

```
chrome://extensions/
```

2. Enable **Developer Mode**
3. Click **Load unpacked**
4. Select the project folder

## 🧪 How to Use

1. Open LinkedIn Jobs
2. Click any job posting
3. Wait 1–2 seconds
4. Badge appears at bottom-right:

* 🟢 German Required
* 🔵 English Required
* 🟣 German & English Required
* ⚪ No Language Mentioned

## 🧠 How It Works

The extension:

1. Detects LinkedIn page navigation
2. Extracts job description text
3. Normalizes text (umlauts, hyphens, spacing)
4. Uses pattern matching to detect language requirements
5. Displays the result as a floating badge

## ⚠️ Notes

* Console errors from LinkedIn are normal.
* Some jobs imply language requirements without stating them.

## 🔐 Privacy

* No tracking
* No external API calls
* Runs entirely in your browser

## 📄 License

MIT License

