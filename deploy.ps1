# 🚀 One-Click Deployment Script for Windows
# Usage: .\deploy.ps1 [platform]
# Platforms: vercel, netlify, docker, aws

param(
    [string]$Platform = "vercel"
)

$ProjectName = "acme-learning-platform"

Write-Host "🚀 Deploying ACME Learning Platform to $Platform..." -ForegroundColor Green

# Pre-deployment checks
Write-Host "🔍 Running pre-deployment checks..." -ForegroundColor Yellow
npm run typecheck
npm run build

switch ($Platform) {
    "vercel" {
        Write-Host "📦 Deploying to Vercel..." -ForegroundColor Blue
        try {
            vercel --version | Out-Null
        }
        catch {
            Write-Host "Installing Vercel CLI..." -ForegroundColor Yellow
            npm install -g vercel
        }
        vercel --prod
    }

    "netlify" {
        Write-Host "📦 Deploying to Netlify..." -ForegroundColor Blue
        try {
            netlify --version | Out-Null
        }
        catch {
            Write-Host "Installing Netlify CLI..." -ForegroundColor Yellow
            npm install -g netlify-cli
        }
        netlify deploy --prod --dir=apps/shell/dist
    }

    "docker" {
        Write-Host "🐳 Building Docker image..." -ForegroundColor Blue
        docker build -t $ProjectName .
        Write-Host "✅ Docker image built: $ProjectName" -ForegroundColor Green
        Write-Host "To run locally: docker run -p 80:80 $ProjectName" -ForegroundColor Cyan
    }

    "aws" {
        Write-Host "☁️ Deploying to AWS S3..." -ForegroundColor Blue
        try {
            aws --version | Out-Null
        }
        catch {
            Write-Host "Please install AWS CLI first" -ForegroundColor Red
            exit 1
        }
        
        $BucketName = "$ProjectName-$(Get-Date -UFormat %s)"
        Write-Host "Creating S3 bucket: $BucketName" -ForegroundColor Yellow
        aws s3 mb s3://$BucketName
        aws s3 website s3://$BucketName --index-document index.html --error-document index.html
        aws s3 sync apps/shell/dist s3://$BucketName --delete
        Write-Host "✅ Deployed to: http://$BucketName.s3-website-us-east-1.amazonaws.com" -ForegroundColor Green
    }

    default {
        Write-Host "❌ Unknown platform: $Platform" -ForegroundColor Red
        Write-Host "Available platforms: vercel, netlify, docker, aws" -ForegroundColor Yellow
        exit 1
    }
}

Write-Host "✅ Deployment complete!" -ForegroundColor Green
