# Bedtime Story Generator 🌙✨

An AI-powered bedtime story generator that creates personalized, rhyming stories for children using OpenAI's GPT-4o-nano model.

## Features

- **Personalized Stories**: Input children's names, ages, and preferences
- **Interactive Form**: Beautiful, user-friendly interface with clickable options
- **AI-Powered**: Generates unique stories with rhymes and chapter divisions
- **Customizable**: Choose characters, themes, and story length
- **Beautiful Design**: Warm, whimsical storybook aesthetic

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure OpenAI API Key

Create a `.env.local` file in the root directory:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## How It Works

1. **Form Page** (`/`): Parents fill out a form with:
   - Children's names and ages
   - Preferred characters (dragons, animals, knights, etc.)
   - Theme to emphasize (kindness, bravery, friendship, etc.)
   - Story length (5, 10, or 15 minutes)

2. **Story Generation**: The app sends the form data to OpenAI's GPT-4o-nano model with a carefully crafted prompt that ensures:
   - Rhyming throughout the story
   - Age-appropriate content
   - Incorporation of selected characters and themes
   - Proper story structure with sections/chapters

3. **Story Display** (`/story`): The generated story is displayed with:
   - Title
   - Multiple sections with headlines
   - Numbered chapters
   - Beautiful formatting and decorations

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Model**: OpenAI GPT-5-nano (Responses API)
- **API**: OpenAI SDK (latest)

## Project Structure

```
bedtime-generator/
├── app/
│   ├── api/
│   │   └── generate-story/
│   │       └── route.ts          # API endpoint for story generation
│   ├── story/
│   │   └── page.tsx              # Story display page
│   ├── page.tsx                  # Main form page
│   ├── layout.tsx
│   └── globals.css
├── public/
├── .env.local                     # Environment variables (create this)
└── package.json
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |

## Customization

### Adding New Character Options

Edit the `characterOptions` array in `app/page.tsx`:

```typescript
const characterOptions = [
  'Friendly Dragons',
  'Talking Animals',
  // Add more here
];
```

### Adding New Themes

Edit the `themeOptions` array in `app/page.tsx`:

```typescript
const themeOptions = [
  'Kindness & Sharing',
  'Bravery & Courage',
  // Add more here
];
```

### Adjusting Story Length Options

Edit the `lengthOptions` array in `app/page.tsx`:

```typescript
const lengthOptions = [
  'Short (5 min)',
  'Medium (10 min)',
  'Long (15 min)',
];
```

## License

MIT
