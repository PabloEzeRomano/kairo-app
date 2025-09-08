# Kairo App - Productivity Assistant

A full-stack productivity assistant application built with NestJS backend and React Native mobile app, featuring AI-powered task management and premium tiers.

## 🏗️ Architecture

This is a monorepo containing:

- **Backend**: NestJS API with PostgreSQL, Prisma ORM, and OpenAI integration
- **Mobile**: React Native app with Expo, TypeScript, and custom i18n
- **Shared**: Common types and interfaces

## 📁 Project Structure

```
kairo-app/
├── apps/
│   ├── backend/          # NestJS API
│   └── mobile/           # React Native app
├── packages/
│   └── shared/           # Shared types
└── package.json          # Yarn workspace config
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Yarn
- PostgreSQL database (or Neon.tech account)
- OpenRouter API key

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd ~/Projects/kairo-app
   yarn install
   ```

2. **Set up the backend:**
   ```bash
   cd apps/backend
   cp env.example .env
   # Edit .env with your database URL and API keys
   ```

3. **Set up the database:**
   ```bash
   yarn prisma:generate
   yarn prisma:push
   ```

4. **Start the backend:**
   ```bash
   yarn dev
   ```

5. **Start the mobile app:**
   ```bash
   cd apps/mobile
   yarn start
   ```

## 🔧 Configuration

### Backend Environment Variables

Create `apps/backend/.env` with:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/kairo_db?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"

# OpenAI via OpenRouter
OPENROUTER_API_KEY="your-openrouter-api-key"
OPENROUTER_BASE_URL="https://openrouter.ai/api/v1"

# App
PORT=3000
NODE_ENV=development
```

### Mobile App Configuration

The mobile app automatically detects the backend URL:
- Development: `http://localhost:3000`
- Production: Update `API_BASE_URL` in `apps/mobile/src/services/api.ts`

## 🛠️ Development

### Backend Commands

```bash
cd apps/backend

# Development
yarn dev                 # Start with hot reload
yarn build              # Build for production
yarn start:prod         # Start production build

# Database
yarn prisma:generate    # Generate Prisma client
yarn prisma:push        # Push schema to database
yarn prisma:migrate     # Run migrations
yarn prisma:studio      # Open Prisma Studio

# Testing
yarn test               # Run tests
yarn test:e2e           # Run e2e tests
```

### Mobile Commands

```bash
cd apps/mobile

yarn start              # Start Expo dev server
yarn android            # Run on Android
yarn ios                # Run on iOS
yarn web                # Run on web
```

## 📱 Features

### Backend Features

- ✅ **Authentication**: JWT-based auth with registration/login
- ✅ **User Management**: User profiles with premium/free tiers
- ✅ **Task Management**: CRUD operations with filtering and pagination
- ✅ **AI Integration**: OpenAI via OpenRouter for task suggestions and analysis
- ✅ **Database**: PostgreSQL with Prisma ORM
- ✅ **API Documentation**: Swagger/OpenAPI at `/api/docs`

### Mobile Features

- ✅ **Authentication**: Login/register with JWT tokens
- ✅ **Internationalization**: Custom i18n with English/Spanish support
- ✅ **Navigation**: Stack and tab navigation
- ✅ **Onboarding**: Welcome and onboarding flow
- ✅ **Profile Management**: User profile with language switching
- ✅ **Task Management**: Basic task screens (ready for implementation)

## 🔐 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/profile` - Get current user profile

### Users
- `GET /users` - Get all users (admin)
- `GET /users/profile` - Get user profile with stats
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Tasks
- `GET /tasks` - Get user's tasks (with filtering/pagination)
- `POST /tasks` - Create new task
- `GET /tasks/:id` - Get specific task
- `PATCH /tasks/:id` - Update task
- `PATCH /tasks/:id/toggle` - Toggle task completion
- `DELETE /tasks/:id` - Delete task

### AI Features
- `POST /ai/suggestions` - Generate task suggestions
- `POST /ai/analyze` - Analyze task and provide insights

## 🌐 Internationalization

The mobile app supports multiple languages through a custom i18n implementation:

- **English** (en) - Default
- **Spanish** (es) - Available

Language files are located in `apps/mobile/src/assets/translations.json`.

## 🎨 UI/UX

- **Design**: Clean, modern interface with iOS-style components
- **Navigation**: Bottom tabs for main sections, stack navigation for flows
- **Theming**: Consistent color scheme with primary blue (#007AFF)
- **Responsive**: Optimized for mobile devices

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- Input validation with class-validator
- CORS configuration
- Environment variable protection

## 📦 Deployment

### Backend Deployment

1. Build the application:
   ```bash
   yarn build
   ```

2. Set production environment variables
3. Deploy to your preferred platform (Railway, Heroku, etc.)

### Mobile Deployment

1. Configure production API URL
2. Build with Expo:
   ```bash
   yarn build:android  # or build:ios
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the API documentation at `http://localhost:3000/api/docs`
- Review the code comments and documentation
- Open an issue for bugs or feature requests

---

**Built with ❤️ using NestJS, React Native, and modern web technologies.**
