# MedAR - Medical Information and Tutorial Application

MedAR is a comprehensive web application that provides users with personalized medical information and interactive health education through a dual-focused approach:

1. **Medicine Scanner & AI Assistant**: Upload or capture images of medication labels to extract medicine names and receive AI-powered information about usage, side effects, and more.

2. **Interactive Medical Tutorials**: Access step-by-step guides for critical medical procedures and wellness techniques with integrated video demonstrations.

## Features

### Medicine Information System

- **OCR Technology**: Extract medicine names from images using Tesseract.js
- **AI-Powered Responses**: Get detailed information about medications via Google's Gemini AI
- **Interactive Chat Interface**: Ask follow-up questions about your medication
- **Image Capture**: Take photos directly from your device's camera or upload existing images

### Medical Tutorials Section

- **CPR Tutorial**: Step-by-step instructions with video demonstration
- **Burn Wound Treatment**: Comprehensive guide for treating burns of varying severity
- **Defibrillator Usage**: Detailed AED operation instructions with video guidance
- **Guided Meditation**: Interactive breathing exercise with visual timer for anxiety relief
- **AR Experience (Beta)**: Interactive augmented reality visualizations including:
  - Basic Bandage Tutorial: Learn proper bandaging techniques in AR
  - Basic Anatomy for Kids: Explore human body systems in 3D space

## Technology Stack

### Frontend
- React.js with TypeScript
- Tailwind CSS with shadcn/ui components
- Wouter for routing
- TanStack Query for data fetching
- Custom hooks for camera integration and dark mode

### Backend
- Express.js server
- PostgreSQL database with Drizzle ORM
- Google Gemini AI integration
- Tesseract.js for OCR functionality

### Data Architecture
- RESTful API design
- PostgreSQL database for conversation and message storage
- TypeScript interfaces for type safety

## Getting Started

### Prerequisites
- Node.js (version 18+)
- PostgreSQL database
- Google Gemini API key

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd medar
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the root directory
   - Add the following variables:
     ```
     DATABASE_URL=<your-postgresql-connection-string>
     GEMINI_API_KEY=<your-gemini-api-key>
     ```

4. Initialize the database:
   ```
   npm run db:push
   ```

5. Start the development server:
   ```
   npm run dev
   ```

6. Access the application at `http://localhost:5000`

## Usage

### Medicine Information

1. Navigate to the Home page
2. Upload a photo of a medicine label or capture one with your camera
3. View the extracted medicine name and description
4. Ask questions about the medicine through the chat interface

### Medical Tutorials

1. Navigate to the Tutorials page
2. Select the desired tutorial (CPR, Burn Treatment, Defibrillator, Meditation, or AR)
3. Follow the step-by-step instructions and watch the demonstration videos
4. For the meditation guide, use the interactive timer for guided breathing exercises
5. For the AR (beta) experience, allow camera access when prompted and follow on-screen instructions

## API Endpoints

- `POST /api/medicine/upload`: Upload medicine image for OCR processing
- `POST /api/medicine/ask`: Ask questions about a specific medicine
- `GET /api/medicine/conversation/:id`: Retrieve chat history for a specific conversation

## Project Structure

```
/
├── client/                 # Frontend code
│   ├── public/             # Static assets
│   └── src/
│       ├── components/     # UI components
│       ├── hooks/          # Custom React hooks
│       ├── lib/            # Utility functions
│       └── pages/          # Page components
├── server/                 # Backend code
│   ├── controllers/        # Request handlers
│   ├── services/           # Business logic
│   ├── index.ts            # Server entry point
│   └── routes.ts           # API route definitions
└── shared/                 # Shared code
    └── schema.ts           # Database schema and types
```

## Safety Disclaimer

This application is designed for educational purposes only. In case of emergency, always contact emergency services. The medical information provided is not a substitute for professional medical advice, diagnosis, or treatment.

## License

This project is licensed under the MIT License - see the LICENSE file for details.