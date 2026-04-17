require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Resend } = require('resend');

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY);

// Middleware
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:5173',
    'http://localhost:5173',
    'http://localhost:3000'
  ],
  credentials: true
}));
app.use(express.json());

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'OriGen AI Backend is running' });
});

// POST route for audit request
app.post('/api/audit-request', async (req, res) => {
  try {
    const { 
      company_name, 
      industry_vertical, 
      monthly_volume, 
      primary_bottleneck, 
      communication_channel,
      submitted_at,
      source 
    } = req.body;

    // Validate required fields
    if (!company_name || !industry_vertical || !monthly_volume || !communication_channel) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields' 
      });
    }

    // Send email notification using Resend
    const emailData = {
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@origen-ai.com',
      to: process.env.NOTIFICATION_EMAIL || 'founders@origen-ai.com',
      subject: `🚀 New High-Ticket Lead: ${company_name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New High-Ticket Lead - OriGen AI</title>
        </head>
        <body style="font-family: Arial, sans-serif; background-color: #050505; color: #ffffff; margin: 0; padding: 20px;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #0a0a0a; border: 1px solid #00FF96; border-radius: 12px; padding: 30px; box-shadow: 0 0 20px rgba(0, 255, 150, 0.1);">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #00FF96; margin: 0; font-size: 28px; font-weight: bold;">🚀 NEW HIGH-TICKET LEAD</h1>
              <p style="color: #ffffff; margin: 10px 0 0 0; opacity: 0.7;">OriGen AI Strategy Audit Request</p>
            </div>

            <div style="background-color: #121212; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
              <h2 style="color: #00FF96; margin: 0 0 15px 0; font-size: 18px;">Company Details</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; color: #6b6b8a; font-size: 14px;">Company Name</td>
                  <td style="padding: 10px 0; color: #ffffff; font-size: 14px; font-weight: bold;">${company_name}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; color: #6b6b8a; font-size: 14px;">Industry</td>
                  <td style="padding: 10px 0; color: #ffffff; font-size: 14px;">${industry_vertical}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; color: #6b6b8a; font-size: 14px;">Monthly Volume</td>
                  <td style="padding: 10px 0; color: #00FF96; font-size: 14px; font-weight: bold;">${monthly_volume}</td>
                </tr>
              </table>
            </div>

            <div style="background-color: #121212; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
              <h2 style="color: #00FF96; margin: 0 0 15px 0; font-size: 18px;">Challenge</h2>
              <p style="color: #ffffff; margin: 0; font-size: 14px; line-height: 1.6;">${primary_bottleneck || 'Not specified'}</p>
            </div>

            <div style="background-color: #121212; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
              <h2 style="color: #00FF96; margin: 0 0 15px 0; font-size: 18px;">Contact Information</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; color: #6b6b8a; font-size: 14px;">Communication Channel</td>
                  <td style="padding: 10px 0; color: #ffffff; font-size: 14px; font-weight: bold;">${communication_channel}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; color: #6b6b8a; font-size: 14px;">Submitted At</td>
                  <td style="padding: 10px 0; color: #ffffff; font-size: 14px;">${submitted_at || new Date().toISOString()}</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; color: #6b6b8a; font-size: 14px;">Source</td>
                  <td style="padding: 10px 0; color: #ffffff; font-size: 14px;">${source || 'Strategy Audit Modal'}</td>
                </tr>
              </table>
            </div>

            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #6b6b8a; font-size: 12px; margin: 0;">This lead has been captured and will be redirected to Calendly for booking.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await resend.emails.send(emailData);

    console.log(`[SUCCESS] Lead captured: ${company_name} (${industry_vertical})`);

    res.status(200).json({ 
      success: true, 
      message: 'Lead captured successfully' 
    });

  } catch (error) {
    console.error('[ERROR] Failed to process audit request:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 OriGen AI Backend running on port ${PORT}`);
  console.log(`📧 Email notifications enabled: ${process.env.RESEND_API_KEY ? 'YES' : 'NO'}`);
});
