# AI Supervisor System

A human-in-the-loop AI agent system for salon customer support, combining real-time voice communication with intelligent escalation and continuous learning.

## Overview

The AI Supervisor System is designed to handle routine customer support inquiries while keeping supervisors in control. When the AI encounters a question it can't answer, it escalates to a supervisor. The supervisor's response is saved to a knowledge base, allowing the AI to learn and improve over time.

### Key Features

- **Real-time Voice Communication**: Powered by LiveKit for low-latency voice calls
- **AI Agent Simulator**: Test how the system responds to different customer questions
- **Supervisor Dashboard**: Manage escalated requests and provide answers
- **Knowledge Base**: Continuously learn from supervisor responses
- **Text-to-Speech**: Natural voice responses using Web Speech API
- **Secure Token Generation**: Server-side token generation keeps API secrets safe

## System Architecture

\`\`\`
Customer Call
    ↓
LiveKit Voice Agent
    ↓
AI Agent (Simulator)
    ├─ Known Question? → Respond with Answer
    └─ Unknown Question? → Escalate to Supervisor
         ↓
    Supervisor Dashboard
         ↓
    Supervisor Provides Answer
         ↓
    Knowledge Base (Learn)
         ↓
    AI Agent Improves
\`\`\`

## Setup Instructions

### 1. Get LiveKit Credentials

1. Sign up at [LiveKit Cloud](https://cloud.livekit.io)
2. Create a new project
3. Copy your credentials:
   - **LiveKit URL**: `wss://your-project.livekit.cloud`
   - **API Key**: Found in project settings (15 characters)
   - **API Secret**: Found in project settings (44+ characters)

### 2. Configure Environment Variables

Click "Configure LiveKit" on the home page and enter:
- LiveKit URL
- API Key
- API Secret

These are stored securely on the server and never exposed to the client.

### 3. Connect to LiveKit

1. Click "Connect to LiveKit" button
2. Wait for connection status to show "Connected"
3. You're ready to test the system

### 4. Test the System

**Option A: Voice Agent**
- Click "Simulate Call" to test voice responses
- The AI will generate a response and speak it aloud

**Option B: AI Agent Simulator**
- Go to "AI Agent" tab
- Enter a customer question
- See how the AI responds or escalates

**Option C: Supervisor Dashboard**
- Go to "Supervisor Dashboard" tab
- View pending help requests
- Provide answers that get saved to the knowledge base

### Component Structure

\`\`\`
app/
├── page.tsx                 # Home page with tabs
├── setup/page.tsx          # LiveKit configuration
└── api/
    ├── livekit-token/      # Secure token generation
    └── setup-env/          # Environment configuration

components/
├── livekit-agent.tsx       # Voice communication
├── agent-simulator.tsx     # AI response testing
├── supervisor-dashboard.tsx # Escalation management
└── knowledge-base.tsx      # Learned answers
\`\`\`

## How to Use

### For Customers
1. Call the salon support line
2. Connect to the AI agent
3. Ask your question
4. Receive immediate response or wait for supervisor

### For Supervisors
1. Log into Supervisor Dashboard
2. View pending help requests
3. Provide answers to customer questions
4. Answers are automatically saved to knowledge base

### For Developers
1. Test AI responses using Agent Simulator
2. Monitor escalation patterns
3. Improve knowledge base coverage
4. Deploy updates to production

## Future Improvements

### Phase 1: Enhanced Voice
- **Real Speech-to-Text**: Capture actual voice input from customers
- **Voice Activity Detection**: Automatically detect when customer stops speaking
- **Multi-language Support**: Support multiple languages for international customers

### Phase 2: Advanced AI
- **GPT-4 Integration**: More intelligent responses with context awareness
- **Conversation Memory**: Remember customer history across calls
- **Confidence Scoring**: Better escalation decisions based on AI confidence

### Phase 3: Analytics & Insights
- **Call Analytics**: Track call duration, resolution rate, escalation rate
- **Question Analytics**: Identify most common customer questions
- **Supervisor Metrics**: Measure response times and customer satisfaction

### Phase 4: Integration
- **Booking System**: Check availability and make appointments
- **Payment System**: Handle pricing and payment inquiries
- **CRM Integration**: Access customer history and preferences

### Phase 5: Mobile & Offline
- **Mobile App**: Native app for supervisors to respond on-the-go
- **Push Notifications**: Alert supervisors to urgent escalations
- **Offline Support**: Queue responses when connection is unavailable

## Troubleshooting

### Connection Issues
- Verify LiveKit credentials are correct
- Check that LiveKit URL is accessible
- Ensure API Key and Secret are complete (not truncated)

### Voice Not Playing
- Check browser supports Web Speech API
- Verify audio permissions are granted
- Try a different browser if issues persist

### Escalations Not Working
- Verify supervisor dashboard is accessible
- Check that responses are being submitted
- Review knowledge base for saved answers

## Security Considerations

- **API Secret**: Never exposed to client, always kept on server
- **Token Expiration**: Tokens expire after 24 hours
- **HTTPS Only**: All communication encrypted in transit
- **Input Validation**: All user inputs validated server-side

## Performance Optimization

- **Token Caching**: Reuse tokens within expiration window
- **Lazy Loading**: Components load on demand
- **Response Compression**: Gzip compression for API responses
- **CDN Ready**: Static assets can be served from CDN

