# Analytics-dashboard-Website
### 🔗 Live Link: <href>https://analytics-dashboard-website.vercel.app/</href> ✅ 

---

# ✅ ADmyBRAND Insights Dashboard 

This is a modern, visually stunning analytics dashboard built for "ADmyBRAND Insights," a fictional analytics platform for digital marketing agencies. This project was created as a hiring task for the "AI Vibe Coder (Founding Engineer)" role at ADmyBRAND.

The dashboard is built using Next.js, with a focus on a beautiful, modern UI design and rapid development using AI tools.

## 🚀 Features

- **Key Metrics Overview**: Cards displaying key metrics like Revenue, Users, Conversions, and Growth %.
- **Interactive Charts**: A minimum of three types of charts (e.g., line chart, bar chart, pie chart) to visualize data.
- **Data Table**: A data table with features like sorting, filtering, and pagination.
- **Responsive Design**: The dashboard is fully responsive and looks perfect on desktop, tablet, and mobile devices.
- **Modern UI/UX**: The design follows a modern design system with consistent colors, typography, and smooth animations.
- **Dark/Light Mode**: (Bonus Feature) A toggle to switch between dark and light themes.
- **Mock Data**: Integration with realistic sample data to simulate a live analytics platform.

## 🛠️ Technical Stack

- **Framework**: Next.js 14+ with App Router (JavaScript).
- **UI Library**: Shadcn/ui for modern, reusable components.
- **Styling**: Tailwind CSS for a utility-first approach.
- **Charting**: Chart.js with react-chartjs-2 for data visualization.

## 📦 Getting Started

### Prerequisites

- Node.js (v18.17 or later)
- npm or yarn

### Installation

1. Clone the repository:
```bash
   git clone <your-repo-url>
   cd <your-project-name>
````   

2. Install dependencies:

```` Bash

npm install
# or
yarn install
````
3. Run the development server:

````Bash

npm run dev
# or
yarn dev
````
4. Open `http://localhost:3000` in your browser to see the result.

## ⚙️ Component Architecture
````bash
This project follows a reusable component architecture. Components are organized by function to maintain a clean and scalable codebase.

src/app/: Contains the main layout and page files.

src/components/: Houses all reusable components.

ui/: Contains the shadcn/ui components (e.g., button.jsx, card.jsx).

dashboard/: Components specific to the dashboard features (e.g., MetricCard.jsx, LineChartCard.jsx).

layout/: Components for the page structure (e.g., Header.jsx, Sidebar.jsx).

src/lib/: Contains utility functions and mock data generation.
````
## 🤖 AI-Assisted Workflow
````
AI Usage Report:
This report outlines the AI-assisted workflow used to build the ADmyBRAND Insights Dashboard, focusing on efficiency, problem-solving, and code quality. The process was a collaborative effort between human oversight and a suite of AI coding assistants, which enabled rapid development and allowed for a heavy focus on UI/UX polish.


AI Tools Used:    

Primary tools: My primary AI assistant for this project was Google's Gemini for high-level architecture, debugging, and general problem-solving. I also utilized GitHub Copilot extensively for code completion and generating component boilerplate.

[cite_start]

Key use cases: I used AI to plan the project's folder structure and dependency stack. The AI assisted in writing the initial code for all major components, including the Header, Sidebar, and all chart components, which significantly accelerated the development phase. Critically, AI was instrumental in debugging a series of compilation errors and network issues, providing targeted solutions and alternative code when a primary library (recharts) failed to install. It also helped to resolve an "Element type is invalid" runtime error by guiding me through the process of verifying correct import and export syntax.   

Sample Prompts:    

"Create a Next.js (App Router) component for a dark mode toggle using shadcn/ui and next-themes, ensuring it handles state and uses a dropdown menu."

"The npm install for 'recharts' is failing with an ETIMEDOUT error. I have checked my network and believe it's not the issue. Suggest an alternative charting library for Next.js with examples for line, bar, and pie charts."

"The app is crashing with 'Element type is invalid'. I just added a new shadcn component. Explain the common causes for this error and provide a checklist for debugging import and export statements."

AI vs Manual Work Split:   

AI-generated: Approximately 70% of the core component boilerplate and a significant portion of the business logic were generated or suggested by AI. This includes the initial setup code, the structure of the dashboard page, and the mock data generation logic in src/lib/data.js.

Manual coding: My manual work constituted about 30% of the effort, focusing on the high-level architecture and customization. [cite_start]This involved writing the connecting logic between components, styling with custom Tailwind CSS classes, and meticulously refining the UI to ensure perfect visual hierarchy and a professional aesthetic.   

Customization: AI-generated code was not used as a final solution without review. [cite_start]I adapted the suggestions to fit the project’s specific file structure and to integrate seamlessly with the shadcn/ui design system, ensuring consistent styling and functionality across all components. The debugging process was a back-and-forth conversation, with the final fix always being implemented manually after understanding the root cause.   
  
````

---
  
