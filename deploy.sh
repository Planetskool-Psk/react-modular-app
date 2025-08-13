#!/bin/bash

# 🚀 One-Click Deployment Script
# Usage: ./deploy.sh [platform]
# Platforms: vercel, netlify, docker, aws

set -e

PLATFORM=${1:-"vercel"}
PROJECT_NAME="acme-learning-platform"

echo "🚀 Deploying ACME Learning Platform to $PLATFORM..."

# Pre-deployment checks
echo "🔍 Running pre-deployment checks..."
npm run typecheck
npm run build

case $PLATFORM in
  "vercel")
    echo "📦 Deploying to Vercel..."
    if ! command -v vercel &> /dev/null; then
      echo "Installing Vercel CLI..."
      npm install -g vercel
    fi
    vercel --prod
    ;;

  "netlify")
    echo "📦 Deploying to Netlify..."
    if ! command -v netlify &> /dev/null; then
      echo "Installing Netlify CLI..."
      npm install -g netlify-cli
    fi
    netlify deploy --prod --dir=apps/shell/dist
    ;;

  "docker")
    echo "🐳 Building Docker image..."
    docker build -t $PROJECT_NAME .
    echo "✅ Docker image built: $PROJECT_NAME"
    echo "To run locally: docker run -p 80:80 $PROJECT_NAME"
    ;;

  "aws")
    echo "☁️ Deploying to AWS S3..."
    if ! command -v aws &> /dev/null; then
      echo "Please install AWS CLI first"
      exit 1
    fi
    
    BUCKET_NAME="${PROJECT_NAME}-$(date +%s)"
    echo "Creating S3 bucket: $BUCKET_NAME"
    aws s3 mb s3://$BUCKET_NAME
    aws s3 website s3://$BUCKET_NAME --index-document index.html --error-document index.html
    aws s3 sync apps/shell/dist s3://$BUCKET_NAME --delete
    echo "✅ Deployed to: http://$BUCKET_NAME.s3-website-us-east-1.amazonaws.com"
    ;;

  *)
    echo "❌ Unknown platform: $PLATFORM"
    echo "Available platforms: vercel, netlify, docker, aws"
    exit 1
    ;;
esac

echo "✅ Deployment complete!"
