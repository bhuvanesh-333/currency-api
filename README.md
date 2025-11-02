# Currency Exchange API

This project is a Node.js backend service combined with a frontend interface that provides real-time currency exchange rates from multiple sources. It exposes three API endpoints:

- `/api/quotes`: Returns the currency quotes from different data sources.
- `/api/average`: Returns the average buy and sell prices across all sources.
- `/api/slippage`: Returns the percentage difference ("slippage") of each source's prices compared to the average.

## Features

- Real-time mock data fetching (replaceable with real scraping logic)
- Express.js based backend API
- Simple, modern frontend UI to display quotes, averages, and slippage
- Responsive and visually appealing design using CSS Grid and gradients

## Technology Stack

- Node.js and Express for the backend server
- Axios for HTTP requests (data fetching)
- Environment configuration via dotenv
- Vanilla JavaScript, HTML, CSS for the frontend UI

## Project Structure

