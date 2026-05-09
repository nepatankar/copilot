---
description: Read this files to understand hot to fetch data in project.
---
# Data Fetching Guidelines 
This document outlines the best practices for fetching data in our Next.js project. Adhering to these guidelines will ensure consistency, maintainability, and performance across the application.  

In Next.js, always use server components for data whenever possible. This allows for better performance and SEO since data is fetched on the server side.

All helper functions in the /data directory should use Drizzle ORM for database interactions. 

Always use the helper functions in the /data directory to fetch data. Never fetch data directly in components. 
