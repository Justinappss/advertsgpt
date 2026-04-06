# AEO Grader - Real AI Platform Analysis Setup

## Overview

The AEO Grader now performs **REAL** analysis by querying actual AI platforms (ChatGPT, Claude, Perplexity) to provide genuine brand visibility scores and recommendations.

## How It Works

1. **User enters domain** → System extracts company information automatically
2. **Real AI queries** → System queries ChatGPT, Claude, and Perplexity with brand-specific questions
3. **Genuine scoring** → Analyzes actual AI responses to calculate visibility scores
4. **Actionable insights** → Provides real recommendations based on platform performance

## API Keys Required

To enable real AI platform analysis, you need API keys from:

### 1. OpenAI (ChatGPT) - **Required**
- Get your API key: https://platform.openai.com/api-keys
- Used for: ChatGPT brand visibility analysis
- Cost: ~$0.01-0.05 per analysis (using GPT-4)

### 2. Anthropic (Claude) - **Required**
- Get your API key: https://console.anthropic.com/settings/keys
- Used for: Claude brand recognition testing
- Cost: ~$0.01-0.03 per analysis

### 3. Perplexity - **Optional but Recommended**
- Get your API key: https://www.perplexity.ai/settings/api
- Used for: Citation-based visibility analysis
- Cost: ~$0.005-0.02 per analysis

## Setup Instructions

### Step 1: Get Your API Keys

1. **OpenAI API Key:**
   - Go to https://platform.openai.com/api-keys
   - Click "Create new secret key"
   - Copy the key (starts with `sk-...`)

2. **Anthropic API Key:**
   - Go to https://console.anthropic.com/settings/keys
   - Click "Create Key"
   - Copy the key (starts with `sk-ant-...`)

3. **Perplexity API Key (Optional):**
   - Go to https://www.perplexity.ai/settings/api
   - Generate API key
   - Copy the key

### Step 2: Add Keys to .env.local

Open the `.env.local` file in the project root and add your keys:

```bash
# AI Platform API Keys
OPENAI_API_KEY=sk-your-openai-key-here
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key-here
PERPLEXITY_API_KEY=your-perplexity-key-here
```

### Step 3: Restart the Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## What Gets Analyzed

For each brand, the system:

### ChatGPT Analysis
- Queries: "What can you tell me about [Brand]?"
- Queries: "What does [Brand] do?"
- Queries: "Who are the leading companies for [Services]?"
- Checks: Brand recognition, detailed information, industry positioning

### Claude Analysis
- Queries: "What information do you have about [Brand]?"
- Queries: "Tell me about [Brand] and what they offer"
- Checks: Knowledge base presence, brand understanding

### Perplexity Analysis
- Queries: "What is [Brand] and what do they do?"
- Checks: Search visibility, citations, real-time information

## Scoring Algorithm

Each platform is scored 0-100 based on:

- **Brand Recognition (60%)**: Is the brand mentioned in responses?
- **Detail Level (40%)**: How comprehensive is the information?

**Overall Score** = Average of all platform scores

**Status Levels:**
- 80-100: Excellent
- 60-79: Good
- 40-59: Fair
- 0-39: Poor

## Cost Estimates

Typical analysis costs:
- **Per Analysis**: $0.02-0.10
- **100 Analyses**: $2-10
- **1000 Analyses**: $20-100

Tips to reduce costs:
- Start with OpenAI + Anthropic only (skip Perplexity initially)
- Use rate limiting for high-volume usage
- Monitor API usage in dashboards

## Fallback Behavior

If API keys are not configured:
- System will show "API key not configured" message
- Platform scores will be 0
- Technical SEO analysis still works (doesn't need API keys)

## Testing

Test with well-known brands first:
- `nike.com` - Should score 80-100 across all platforms
- `apple.com` - Should score 90-100 across all platforms
- Small local business - Should score 0-40 (this is expected)

## Troubleshooting

### "API key not configured" error
- Check that .env.local exists in project root
- Verify keys are properly formatted (no quotes needed)
- Restart the dev server after adding keys

### "Failed to query [Platform]" error
- Check API key is valid
- Verify you have credits/quota remaining
- Check network connectivity

### Low scores for known brands
- This might be accurate! Many brands have poor AI visibility
- Compare with competitor scores
- Focus on recommendations to improve

## Security Notes

- **Never commit .env.local to git** (already in .gitignore)
- Keep API keys private
- Rotate keys if exposed
- Monitor API usage for unusual activity

## Support

For issues or questions:
1. Check server logs in terminal
2. Verify API keys are correct
3. Test with curl/Postman to isolate issues
4. Review API provider documentation

---

**Built with:** Next.js, OpenAI API, Anthropic API, Perplexity API
**Last Updated:** 2026-02-26
