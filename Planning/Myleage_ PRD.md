# **Product Requirements Document**

## **Project: Myleage**

## **1\. Product Overview & Objectives**

Myleage is a vehicle maintenance dashboard optimized for mobile devices. The application empowers vehicle owners to take control of their car's health through milestone tracking, service logging, and historical data visualization.

### **Core Objectives**

* Provide a scannable "health status" overview of a vehicle based on mileage and time intervals.  
* Act as an automated bookkeeper for automotive maintenance expenses and service histories.  
* Champion data ownership by keeping 100% of user data client-side, with effortless export capabilities.  
* Create an open-source ecosystem where standardized maintenance schedules for popular car models can be contributed and loaded natively.

## **2\. Target Audience & Personas**

* **The Organized Car Owner:** Wants a clean, reliable, and private ledger of their car's service history without ads, subscriptions, or creating an account.  
* **The DIY Mechanic:** Needs a fast, mobile-friendly interface to log oil changes, spark plugs, or fluid flushes on the fly in the garage.  
* **The Informed Seller:** Wants to generate a transparent, professional-looking service history report to maximize resale value to a private buyer.

## **3\. Functional Requirements (MVP Feature Matrix)**

### **3.1 Vehicle Onboarding & Pre-Configurations**

| Feature ID | Feature Name | Description | Priority |
| :---- | :---- | :---- | :---- |
| **FR-1.1** | Manual Vehicle Creation | User can manually input Year, Make, Model, and starting odometer reading. | High |
| **FR-1.2** | Pre-Configured Profiles | User can select from a dropdown list of community-maintained vehicle templates (e.g., 2018 honda civic) stored statically in the repository. Selecting a model automatically populates recommended milestone schedules. | High |

### **3.2 The Maintenance Dashboard**

| Feature ID | Feature Name | Description | Priority |
| :---- | :---- | :---- | :---- |
| **FR-2.1** | Odometer Quick-Update | A prominent component allowing the user to update their current mileage. All maintenance milestones recalculate instantly based on this number. | Critical |
| **FR-2.2** | Health Status Cards | Visual indicators showing individual system health statuses (e.g., Oil Change, Tire Rotation, Brake Fluid) color-coded by urgency (Good, Due Soon, Overdue). | Critical |

### **3.3 Service Logging & Bookkeeping**

| Feature ID | Feature Name | Description | Priority |
| :---- | :---- | :---- | :---- |
| **FR-3.1** | Log Service Event | A clean, accessible form to record a service event: Date, Mileage, Service Category (e.g., Engine Oil), Cost, Shop/DIY, and optional notes. | Critical |
| **FR-3.2** | Comprehensive Ledger | A chronological list of all performed services, with quick filtering by category and sorting by date/mileage. | High |

### **3.4 Data Portability**

| Feature ID | Feature Name | Description | Priority |
| :---- | :---- | :---- | :---- |
| **FR-4.1** | Itemized History Export | A dedicated view that formats the ledger into a clean, professional, print-ready layout allowing users to save their entire history as a PDF or print it for a buyer. | High |
| **FR-4.2** | Data Backup/Export | One-click button to download the user's entire vehicle profile and log history as a single file. | Critical |
| **FR-4.3** | Data Restore/Import | File upload input allowing users to upload a previously exported file to restore their profile onto a new device/browser. | Critical |

