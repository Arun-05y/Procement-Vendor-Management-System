# ProcurEA – Enterprise Procurement & Vendor Management System

ProcurEA is a full-stack, enterprise-oriented web application designed to streamline and automate the complete procurement lifecycle. It provides a centralized platform for managing vendors, purchase requisitions, Request for Quotations (RFQs), vendor bidding, purchase orders, delivery tracking, invoicing, payments, and procurement analytics.

The application is developed using **Java 17, Spring Boot 3.2.3, React 18, Vite, and MySQL 8.0**, with secure authentication, role-based access control, and Docker-based deployment.

---

## 🎯 Project Objective

To design and develop a centralized procurement management platform that automates purchasing workflows, improves vendor selection, enhances transparency in procurement operations, and enables efficient tracking of procurement activities through an integrated web-based solution.

## 📌 Key Features

- **Vendor Management:** Vendor onboarding, profile management, document uploads, verification, and performance evaluation.
- **Purchase Requisitions:** Multi-item purchase requests with multi-level approval workflows.
- **RFQ & Quotation Management:** RFQ generation, vendor invitations, quotation submissions, and side-by-side bid comparisons.
- **AI-Assisted Vendor Recommendations:** Weighted algorithmic recommendations based on pricing, delivery time, and vendor ratings.
- **Purchase Order Management:** Purchase order creation, issuance, and tracking.
- **Delivery Tracking:** Shipment updates, delivery status monitoring, and confirmation.
- **Invoicing & Payments:** Invoice verification, three-way matching, payment processing records, and transaction logging.
- **Analytics & Reporting:** Procurement dashboards, spending analysis, cost trends, savings insights, and PDF report generation.
- **Security & Auditing:** JWT authentication, role-based access control, and audit trails.

## 🛠️ Technology Stack

**Backend**
- Java 17
- Spring Boot 3.2.3
- Spring Security 6
- Spring Data JPA and Hibernate
- MySQL Connector/J
- JWT Authentication
- Maven
- SpringDoc OpenAPI / Swagger

**Frontend**
- React 18
- Vite
- JavaScript
- HTML5 and CSS3
- Lucide React
- React Router DOM
- Axios

**Database & Deployment**
- MySQL 8.0
- Docker
- Docker Compose
- Ubuntu Linux
- Amazon EC2
- AWS Amplify
- Amazon VPC and EC2 Security Groups
- ngrok (temporary HTTPS tunneling)

## ☁️ Cloud Deployment

The application uses a cloud-based deployment architecture:

- **AWS Amplify:** Hosts and deploys the React frontend.
- **Amazon EC2:** Hosts the Spring Boot backend on an Ubuntu Linux server.
- **Docker Compose:** Runs the backend and MySQL database containers.
- **MySQL 8.0:** Stores vendor, procurement, quotation, purchase order, and related application data.
- **ngrok:** Provides temporary HTTPS connectivity to the backend API.

## 💡 Expected Outcome

The system aims to reduce manual procurement activities, simplify vendor evaluation, improve purchasing transparency, minimize workflow delays, and provide centralized visibility into procurement operations.

## 👨‍💻 Author

**Arun Y**

GitHub: https://github.com/Arun-05y

**Project:** ProcurEA – Enterprise Procurement & Vendor Management System
