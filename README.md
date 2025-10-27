# GitInfoExtension
It covers everything from what the extension does, how to install it locally, and how to use the feature.

# Git Command Helper Extension

A quick-reference browser extension for developers that lists essential Git commands, descriptions, and provides an instant copy button for effortless workflow. Compatible with Chrome, Edge, and Firefox.

-----

## ✨ Features

  * **Comprehensive Command List:** Includes all common commands for initialization, staging, committing, branching, merging, and undoing changes.
  * **Instant Copy:** A dedicated "Copy" button for every command, allowing you to paste directly into your terminal without typing.
  * **Clean, Readable Design:** An organized and attractive interface designed for quick lookup.

-----

## 🚀 Local Installation (For Development/Testing)

Since you are testing this locally, follow these steps to load the extension in your browser using Developer Mode.

### Prerequisites

Ensure you have your extension files organized in a single folder (e.g., `GitCommandHelper`) containing:

  * `manifest.json`
  * `popup.html`
  * `popup.js`
  * `styles.css`
  * Your `icons` folder (containing `icon16.png`, `icon48.png`, `icon128.png`)

### Installation Steps

| Browser | Steps |
| :--- | :--- |
| **Google Chrome / Microsoft Edge** | 1. Open the browser and go to `chrome://extensions` (or `edge://extensions`).<br>2. Enable the **Developer mode** toggle (usually top-right or bottom-left).<br>3. Click the **Load unpacked** button.<br>4. Select your **extension folder** (`GitCommandHelper`). |
| **Mozilla Firefox** | 1. Open the browser and go to `about:debugging#/runtime/this-firefox`.<br>2. Click **Load Temporary Add-on...**.<br>3. Select the **`manifest.json`** file inside your extension folder. |

**💡 Note:** After installation, the extension icon (your GitHari logo) should appear in your browser's toolbar. If you make *any* changes to the code (`.js`, `.css`, or `.html`), you must click the **Reload** (circular arrow) button on the extension's card on the extensions page to see the updates.

-----

## 💡 How to Use

1.  Click the **GitHari icon** in your browser's toolbar.
2.  The popup window opens, displaying the **Git Command Reference** list.
3.  Find the command you need (e.g., `git commit -m "[message]"`).
4.  Click the **Copy** button associated with that command.
5.  Go to your terminal, paste the command (Ctrl+V or Cmd+V), and execute it.

-----

## 🌟 Usefulness to a Developer

This extension is built to eliminate context switching and save time:

1.  **Reduce Context Switching:** Instead of opening a search engine (Google, Stack Overflow) to find the exact syntax for a less-used command (like `git rebase` or `git stash pop`), you have them instantly accessible.
2.  **Accuracy Guaranteed:** Copying the command directly eliminates typos and syntax errors, making your workflow smoother.
3.  **Learning Aid:** It serves as a quick, personalized cheat sheet, helping new developers quickly familiarize themselves with core commands and their function (`desc`).

-----

## ⚙️ Project Structure

```
GitCommandHelper/
├── manifest.json       (Extension blueprint)
├── popup.html          (The main UI that opens in the popup)
├── popup.js            (Handles command data, UI generation, and copy logic)
├── styles.css          (Controls the look and feel, including window size/colors)
└── icons/              (Holds icon16.png, icon48.png, icon128.png)
```

-----

## 🤝 Contribution & Feedback

Feel free to suggest more commands or enhancements\!
