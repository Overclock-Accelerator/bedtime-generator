import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const formData = await request.json();
    
    // Format children data
    const children = [];
    if (formData.childName1 && formData.childAge1) {
      children.push({
        name: formData.childName1,
        age: formData.childAge1
      });
    }
    if (formData.childName2 && formData.childAge2) {
      children.push({
        name: formData.childName2,
        age: formData.childAge2
      });
    }

    // Extract length in minutes from the format "Short (5 min)"
    const lengthMatch = formData.length.match(/\d+/);
    const lengthMinutes = lengthMatch ? parseInt(lengthMatch[0]) : 10;

    // Build the prompt with the system instructions and user data
    const prompt = `Play the role of a bedtime story generator. I will provide you with the names and ages of the children, their ages, the theme of the story, the length of the story, and the characters the children enjoy. You will then generate the story within the constraint of the length of story I request. You should incorporate headers to divide the sections of the story.

I want you to incorporate as many rhymes as possible. 

I do not want you to add any additional commentary before or at the end. Just provide me with the story. 

Variable Formats
- characters will come in the form of an array.
- The children will come in the form of an object containing their name and age.
- length will be the number of minutes. 
- theme will be a string. 

Output format:
The JSON output must follow this exact structure:
{
  "title": string,
  "sections": [
    {
      "headline": string,
      "body": string
    }
  ]
}

Generate a bedtime story with the following requirements:

Children: ${JSON.stringify(children)}
Characters: ${JSON.stringify(formData.characters)}
Theme: ${formData.theme}
Length: ${lengthMinutes} minutes

Please generate the story in JSON format as specified.`;

    const response = await openai.responses.create({
      model: "gpt-5-nano",
      input: prompt,
    });

    // Parse the JSON from the response
    const storyJson = JSON.parse(response.output_text);

    return NextResponse.json({
      success: true,
      story: storyJson
    });

  } catch (error: any) {
    console.error('Error generating story:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Failed to generate story' 
      },
      { status: 500 }
    );
  }
}
