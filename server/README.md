# OriGen AI Backend Server

This is a Node.js/Express backend for handling lead capture and email notifications for the OriGen AI Strategy Audit modal.

## Setup Instructions

1. **Install Dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Configure Environment Variables:**
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your actual values:
   ```
   PORT=3001
   RESEND_API_KEY=your_resend_api_key_here
   RESEND_FROM_EMAIL=onboarding@origen-ai.com
   NOTIFICATION_EMAIL=founders@origen-ai.com
   ```

3. **Start the Server:**
   ```bash
   npm start
   ```

   The server will run on the port specified by the PORT environment variable (default: 3001)

## API Endpoints

### POST /api/audit-request

Accepts lead form data and sends email notification via Resend.

**Request Body:**
```json
{
  "company_name": "Example Company",
  "industry_vertical": "Healthcare",
  "monthly_volume": "₹1L-₹5L",
  "primary_bottleneck": "Manual data entry takes too long",
  "communication_channel": "contact@example.com",
  "submitted_at": "2026-04-16T10:20:00.000Z",
  "source": "strategy_audit_modal"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Lead captured successfully"
}
```

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "OriGen AI Backend is running"
}
```

## Email Template

The backend sends a professionally formatted HTML email to the configured notification email with all lead details, including:
- Company name and industry
- Monthly volume
- Primary challenge
- Contact information
- Submission timestamp
- Source tracking

## Frontend Integration

The frontend IntakeModal is configured to send data to the API endpoint specified by the VITE_API_URL environment variable (default: http://localhost:3001):
```
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const backendEndpoint = `${BASE_URL}/api/audit-request`;
```

After a successful submission, the modal shows a success message and redirects the user to Calendly for booking.

## Troubleshooting

If the server doesn't start:
1. Ensure Node.js is installed (v14 or higher)
2. Run `npm install` to install dependencies
3. Check that port 3001 is not already in use
4. Verify your Resend API key is valid

## Dependencies

- express: Web framework
- cors: Cross-origin resource sharing
- dotenv: Environment variable management
- resend: Email service integration
