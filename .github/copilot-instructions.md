# Copilot Instructions for Resumize

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
Resumize is a SaaS application for intelligent resume generation and analysis. It helps users analyze existing resumes and generate new ones tailored to specific job postings using local AI.

## Tech Stack
- **Frontend**: Next.js 15 with TypeScript and Tailwind CSS
- **Backend**: Next.js API Routes
- **AI**: Ollama (running locally on macOS M4)
- **File Processing**: PDF/DOCX parsing and PDF generation
- **Database**: None (session-based data only for MVP)

## Design System
- **Colors**: Neutral palette (white, light gray, soft black) with accent color (light blue or mint green)
- **Style**: Minimalist, clean, professional
- **Components**: Focus on simplicity and direct functionality

## Key Features
1. Job posting analysis and requirements extraction
2. Resume upload and parsing (PDF/DOCX)
3. AI-powered resume analysis and improvement suggestions
4. New resume generation from scratch
5. PDF export functionality

## Code Conventions
- Use TypeScript with strict typing
- Implement server components where possible
- Keep API routes simple and focused
- Use Tailwind for all styling
- Prefer functional components with hooks
- Keep state management simple (React state for MVP)

## File Structure Guidelines
- `/src/app` - Next.js app router pages and layouts
- `/src/components` - Reusable UI components
- `/src/lib` - Utility functions and AI integration
- `/src/types` - TypeScript type definitions
- `/src/app/api` - API routes for file handling and AI processing
