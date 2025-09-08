#!/bin/bash

echo "🚀 Setting up Kairo App..."

# Check if .env exists in backend
if [ ! -f "apps/backend/.env" ]; then
    echo "📝 Creating backend environment file..."
    cp apps/backend/env.example apps/backend/.env
    echo "✅ Created apps/backend/.env - Please update with your database URL and API keys"
else
    echo "✅ Backend .env already exists"
fi

# Build shared package
echo "🔨 Building shared package..."
cd packages/shared && yarn build && cd ../..

# Generate Prisma client
echo "🗄️  Generating Prisma client..."
cd apps/backend && yarn prisma:generate && cd ../..

echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update apps/backend/.env with your database URL and OpenRouter API key"
echo "2. Run 'yarn prisma:push' to set up your database schema"
echo "3. Start the backend: 'yarn dev'"
echo "4. Start the mobile app: 'yarn dev:mobile'"
echo ""
echo "📚 API Documentation will be available at: http://localhost:3000/api/docs"
