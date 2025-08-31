# New Hollywood Salon Website

Welcome to the New Hollywood Salon website project! This project is designed to provide an online presence for New Hollywood Salon, showcasing its services, pricing, and contact information.

## Project Structure

The project is organized as follows:

```
new-hollywood-salon-website
├── public
│   └── index.html          # Main HTML file for the website
├── src
│   ├── assets              # Static assets (images, fonts, stylesheets)
│   ├── components          # React components for various sections of the website
│   │   ├── Pricing.tsx     # Component displaying pricing information
│   │   ├── Contact.tsx     # Component displaying contact information
│   │   ├── AppointmentForm.tsx # Component for booking appointments
│   │   └── Hours.tsx       # Component displaying operating hours
│   ├── pages               # React components for different pages
│   │   ├── Home.tsx        # Homepage component
│   │   └── About.tsx       # About page component
│   ├── utils               # Utility functions
│   │   └── emailSender.ts   # Function to send appointment booking emails
│   ├── App.tsx             # Main application component
│   └── types               # TypeScript types and interfaces
│       └── index.ts        # Type definitions
├── package.json            # npm configuration file
├── tsconfig.json           # TypeScript configuration file
└── README.md               # Project documentation
```

## Features

- **Pricing Information**: View the pricing for various services offered at New Hollywood Salon in PKR.
- **Contact Information**: Easily find the salon's address, phone number, and email.
- **Appointment Booking**: Users can fill out a form to book appointments, which will be sent to the salon's email.
- **Operating Hours**: Check the salon's operating hours for planning your visit.

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd new-hollywood-salon-website
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Open your browser and go to `http://localhost:3000` to view the website.

## Contact Information

- **Address**: Shop#5 NEW HOLLYWOOD SALON near stadium ghang road
- **Phone**: 03354187855
- **Email**: ikrammudasar4@gmail.com

## Operating Hours

- **Monday to Sunday**: 10:00 AM - 9:30 PM

Feel free to contribute to the project by submitting issues or pull requests!