# ☕ ChaiCSS (Rosted-CSS)

**Write classes. Get styles instantly. Zero build steps.**

ChaiCSS is a lightweight, utility-first CSS engine built entirely in JavaScript. Unlike frameworks that require a compiler (PostCSS/Vite), ChaiCSS is a **Runtime Engine**. It scans your DOM in real-time, interprets your `chai-` utility classes, and "patches" styles directly into the browser.

---

## ⚡ Why ChaiCSS?

* 🚀 **Zero Build Tools:** No `npm install`, no `npx tailwindcss`, no `node_modules`.
* ⚡ **Instant Deployment:** Works directly in the browser as a single `<script>`.
* 🧠 **Smart Runtime:** Uses `MutationObserver` to automatically style new elements added to the page dynamically.
* 🎯 **Technical Simplicity:** Perfect for rapid prototyping, Chrome extensions, and lightweight web apps.

---

## 🔥 Quick Start

To see the system in action, use the following structure in your `index.html`:

[PASTE THE HTML EXAMPLE CODE BLOCK HERE]

---

## 📦 Installation

### 1. Manual Setup
Download `script.js` and include it at the end of your `<body>` tag:

```html
<script src="./script.js"></script>̨
```


## 🛠 How It Works

ChaiCSS operates on a **Scan-Parse-Apply** lifecycle to ensure your styles are "deployed" correctly without a build step:

1.  **The Scanner:** It identifies every element in your HTML containing the `chai-` prefix.
2.  **The Parser:** It breaks down complex class names (e.g., `chai-p-20`) into a valid CSS property (`padding`) and its corresponding value (`20px`).
3.  **The Applier:** It injects the interpreted style directly into the element's `style` object in the CSSOM.
4.  **The Pulse (Observer):** Using a `MutationObserver`, the engine watches for "Hot Reloads" or any DOM changes, styling new elements the millisecond they are added.

---

## ⚙️ Supported Utilities

| Prefix | CSS Property | Example | Result |
| :--- | :--- | :--- | :--- |
| **p-** | padding | `chai-p-20` | `padding: 20px` |
| **m-** | margin | `chai-m-10` | `margin: 10px` |
| **bg-** | background-color | `chai-bg-red` | `background: red` |
| **text-** | color | `chai-text-white` | `color: white` |
| **rounded-** | border-radius | `chai-rounded-5` | `border-radius: 5px` |
| **align-** | text-align | `chai-align-center` | `text-align: center` |

---

## 🌱 Roadmap

Our goal is to make **ChaiCSS** a fully functional "System Reset" for web styling. Upcoming patches include:

- [ ] **Unit Multipliers:** Implementing a scaling system (e.g., `p-4` = `16px`).
- [ ] **Breakpoints:** Adding responsive support via prefixes (e.g., `sm:`, `md:`, `lg:`).
- [ ] **Hover States:** Simulating CSS pseudo-classes using JavaScript event listeners.
- [ ] **Theme Config:** Allowing developers to inject custom color palettes into the engine.

---

## 🤝 Contributing

Pull requests are welcome! If you want to contribute to the "Deployment" of this library:

1.  **Fork** the Project.
2.  **Create** your Feature Branch (`git checkout -b feature/NewUtility`).
3.  **Commit** your Changes (`git commit -m 'Add new utility patch'`).
4.  **Push** to the Branch (`git push origin feature/NewUtility`).
5.  **Open** a Pull Request.

⭐ Support
If you like this project, give it a ⭐️ on GitHub!

Made with ☕ by Prakash Jha
