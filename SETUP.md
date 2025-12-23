# Setup Instructions

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env.local` file in the root directory with:**
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. **Get your OpenAI API key:**
   - Go to https://platform.openai.com/api-keys
   - Create a new API key
   - Copy and paste it into your `.env.local` file

4. **Run the application:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   - Navigate to http://localhost:3000
   - Fill out the form
   - Generate your first bedtime story!

## Important Notes

- The `.env.local` file should **never** be committed to version control
- Make sure you have credits in your OpenAI account
- The app uses OpenAI's new **Responses API** with the `gpt-5-nano` model
- The Responses API uses `client.responses.create()` instead of the older Chat Completions API

## Troubleshooting

### "Invalid API Key" Error
- Double-check your API key in `.env.local`
- Make sure there are no extra spaces or quotes
- Restart the development server after adding the key

### Story Generation Fails
- Check your OpenAI account has available credits
- Verify you have access to the gpt-5-nano model (Responses API)
- Check the browser console and terminal for error messages

