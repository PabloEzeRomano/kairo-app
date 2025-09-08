# 🚀 Quick Start Guide

## Prerequisites
- Node.js 18+
- Yarn
- PostgreSQL database (or Neon.tech account)
- OpenRouter API key

## 1. Initial Setup

The setup script has already been run! Your project is ready to go.

## 2. Configure Environment

Edit `apps/backend/.env` with your credentials:

```env
# Database (get from Neon.tech or your PostgreSQL instance)
DATABASE_URL="postgresql://username:password@localhost:5432/kairo_db?schema=public"

# JWT Secret (generate a secure random string)
JWT_SECRET="your-super-secret-jwt-key-here"

# OpenRouter API Key (get from https://openrouter.ai/)
OPENROUTER_API_KEY="your-openrouter-api-key"
```

## 3. Set Up Database

```bash
# Push the schema to your database
yarn prisma:push

# Optional: Open Prisma Studio to view your database
yarn prisma:studio
```

## 4. Start Development

### Backend (Terminal 1)
```bash
yarn dev
```
- API will be available at: http://localhost:3000
- API Documentation: http://localhost:3000/api/docs

### Mobile App (Terminal 2)
```bash
yarn dev:mobile
```
- Follow the Expo CLI instructions to open on your device/simulator

## 5. Test the Setup

1. **Backend**: Visit http://localhost:3000/api/docs to see the API documentation
2. **Mobile**: The app should show a welcome screen with onboarding flow
3. **Database**: Check Prisma Studio to see your database tables

## 🎯 What's Ready

### Backend Features
- ✅ User authentication (register/login)
- ✅ Task management (CRUD operations)
- ✅ AI integration for task suggestions
- ✅ Premium/free tier support
- ✅ Swagger API documentation

### Mobile Features
- ✅ Welcome and onboarding screens
- ✅ Authentication flow
- ✅ Internationalization (English/Spanish)
- ✅ Modern UI with navigation
- ✅ Profile management

## 🔧 Development Commands

```bash
# Backend
yarn dev                 # Start with hot reload
yarn build              # Build for production
yarn prisma:studio      # Open database GUI
yarn prisma:push        # Update database schema

# Mobile
yarn dev:mobile         # Start Expo dev server
yarn android            # Run on Android
yarn ios                # Run on iOS

# Shared
yarn workspace @kairo/shared build  # Build shared types
```

## 🆘 Troubleshooting

### Database Connection Issues
- Verify your DATABASE_URL is correct
- Ensure your database is running and accessible
- Check firewall settings if using remote database

### Mobile App Issues
- Make sure you have Expo CLI installed: `npm install -g @expo/cli`
- Clear Expo cache: `expo start --clear`
- Check that your phone and computer are on the same network

### API Issues
- Check that the backend is running on port 3000
- Verify environment variables are set correctly
- Check the console for error messages

## 📱 Testing the App

1. **Register a new user** through the mobile app
2. **Login** with your credentials
3. **Explore the interface** - try switching languages
4. **Check the API** - visit the Swagger docs to see available endpoints

## 🎉 You're Ready!

Your Kairo productivity assistant app is now set up and ready for development. Start building your features on top of this solid foundation!
