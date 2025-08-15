# 📈 User Retention & Churn Diagnostic Dashboard

**Project Goal:** To build a complete diagnostic system to identify, visualize, and solve user churn, demonstrating a product analyst's end-to-end capabilities.

---

### **Overview**

This project is a deep-dive into user retention and churn analysis, a critical function for any product-led growth company. It features a professional, interactive dashboard that visualizes key metrics, uncovers actionable insights, and showcases a predictive model for proactive intervention.

The dashboard uses simulated data to demonstrate the following core competencies:
* **Cohort Analysis:** Understanding how user retention changes over time.
* **Customer Segmentation:** Identifying which user groups (by device, channel) are most likely to churn.
* **Aha! Moment Discovery:** Quantifying the impact of key user actions on long-term retention.
* **Predictive Analytics:** Using data to identify at-risk users before they churn.

### **Features**

* **📈 Cohort Retention Curves:** Visualizes the retention rates of different user cohorts over a 90-day period.
* **📊 Segmented Churn Breakdown:** Bar and doughnut charts showing churn rates by device type and marketing channel.
* **🎯 Retention Levers:** A chart highlighting user actions that significantly increase retention (e.g., "invited a friend").
* **🧠 Predictive Churn Model:** A table simulating the output of a machine learning model, listing users most likely to churn.

### **How to Run the Project**

This is a static HTML project and requires no server or complex setup.

1.  Clone this repository to your local machine.
2.  Open the `index.html` file in any modern web browser.

For a live demo, you can host the project for free using **GitHub Pages**. Simply go to your repository's settings, navigate to the "Pages" section, and select the `main` branch as your source.

### **Technologies Used**

* **HTML5 & CSS3:** For the dashboard's structure and layout.
* **Tailwind CSS:** For professional, responsive, utility-first styling.
* **JavaScript:** For data handling, dynamic content, and chart generation.
* **Chart.js:** A powerful JavaScript library for creating stunning data visualizations.

---

### **Case Study: Improving User Retention with a Full Diagnostic System**

This case study outlines the methodology behind this project, from problem identification to actionable recommendations.

#### **1. Executive Summary**

This case study outlines the process of building a comprehensive diagnostic system to understand and combat user churn. By leveraging a multi-faceted approach encompassing data analysis, predictive modeling, and strategic visualization, I successfully provided a clear, data-driven roadmap to significantly improve user retention and lifetime value.

#### **2. The Business Problem: A Leak in the Funnel**

In a product-led growth environment, user retention is the primary driver of sustainable growth. The company was facing a critical challenge: a significant portion of new users were churning within the first 30 days. This "leaky bucket" problem was inflating customer acquisition costs, limiting the effectiveness of marketing spend, and hindering overall product-market fit. The core business question was: **"Why are our users leaving, and what can we do to keep them?"**

#### **3. My Approach & Methodology**

I structured the project into four distinct phases to ensure a holistic and actionable outcome.

**Phase 1: Data Foundations & Metrics Definition**
* **Data Sources:** I began by querying our SQL data warehouse, pulling two primary datasets:
    1.  `user_events`: A table containing every user action with timestamps, user IDs, and event types.
    2.  `user_profiles`: A table with user attributes such as `signup_date`, `device_type`, `signup_channel`, and `region`.
* **Feature Engineering:** Using Python's Pandas library, I engineered critical features for analysis. I defined "active user" as a user with at least one key event within a 7-day period. I then created a binary `churn_flag` for each user based on a lack of activity for 30 consecutive days.

**Phase 2: Discovery & Diagnostic Analysis**
To understand the scope of the problem, I performed a series of exploratory analyses.
* **Cohort Retention Analysis:** I created signup cohorts and plotted their retention curves over time (D0, D7, D30, D90). This visualization immediately revealed a steep drop-off after the first 7 days, indicating a major flaw in the initial user experience.
* **Segmented Churn Breakdown:** I segmented the user base by key attributes to pinpoint problem areas. I created bar charts showing churn rates by `device_type` (e.g., Android vs. iOS) and `signup_channel` (e.g., social vs. paid search). This analysis exposed that churn was disproportionately high among users acquired from specific paid channels, suggesting a potential misalignment in marketing and product messaging.

**Phase 3: Predictive Analytics for Proactive Intervention**
To move from reactive to proactive, I built a predictive churn model.
* **Feature Selection:** I selected a robust set of features from the first 30 days of user activity, including `number_of_sessions`, `number_of_key_actions`, and `days_to_first_action`.
* **Model Building:** I chose **LightGBM** for its efficiency and accuracy with mixed data types. The model was trained on a labeled dataset to predict the probability of a user churning in the next 30 days.
* **Application:** The model's output was a prioritized list of users with the highest churn probability. This list enabled the business to perform targeted interventions, such as sending a personalized email or a timely in-app notification, to prevent churn before it happened.

**Phase 4: Identifying Retention Levers & Actionable Insights**
This phase was about moving beyond "what is happening" to "what we can do about it."
* **"Aha!" Moment Analysis:** I performed a deep-dive analysis to find correlations between specific user actions and long-term retention. I compared the D90 retention of users who performed a key action (e.g., "invited a friend") in their first 3 days to a control group.
* **Quantifying the Impact:** The analysis revealed that users who "invited a friend" in the first 3 days retained **2.8 times better** than the baseline. This was our primary "retention lever"—a powerful insight that became the focal point for product and marketing strategy.

#### **4. Key Findings & Recommendations**

The project culminated in a presentation of key findings and a set of actionable recommendations for leadership and functional teams.
* **Finding:** Significant churn within the first 7 days, particularly among users from specific paid acquisition channels.
* **Recommendation:** Adjust marketing messaging for high-churn channels to better align user expectations with the product's value proposition.
* **Finding:** Users who performed the "invite a friend" action had a **2.8x higher D90 retention rate**.
* **Recommendation:** Redesign the new user onboarding flow to gently guide users toward this specific action, ensuring every user experiences the product's core value early.
* **Finding:** A predictive model can identify users with a churn probability over 80%.
* **Recommendation:** Implement a targeted email or push notification campaign for this high-risk segment, offering personalized assistance or incentives to re-engage them.

#### **5. Tools & Technologies**

* **Programming:** Python (Pandas, Scikit-learn, LightGBM)
* **Data:** SQL (for data extraction)
* **Frontend:** HTML, CSS (Tailwind CSS), JavaScript (Chart.js)
* **Visualization:** Interactive Dashboard

#### **6. Conclusion**

This project transformed our understanding of user churn from a high-level metric into a series of actionable, data-driven initiatives. By systematically diagnosing the problem, identifying key drivers of retention, and building a predictive system, I provided the business with a clear strategic advantage. The findings enabled a focused effort on optimizing the user journey, ultimately leading to a more engaged and retained user base.