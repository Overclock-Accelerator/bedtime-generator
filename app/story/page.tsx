'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface StorySection {
  headline: string;
  body: string;
}

interface Story {
  title: string;
  sections: StorySection[];
}

export default function StoryPage() {
  const router = useRouter();
  const [story, setStory] = useState<Story | null>(null);

  useEffect(() => {
    const storyData = localStorage.getItem('generatedStory');
    if (storyData) {
      setStory(JSON.parse(storyData));
    } else {
      // If no story found, redirect back to form
      router.push('/');
    }
  }, [router]);

  if (!story) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white py-8 shadow-lg">
        <h1 className="text-4xl font-bold text-center">Bed Time Story Generator</h1>
      </div>

      {/* Story Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Story Title */}
        <div className="bg-white rounded-2xl shadow-lg p-10 mb-8 border-4 border-purple-200">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
            {story.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
        </div>

        {/* Story Sections */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-8">
          <div className="space-y-10">
            {story.sections.map((section, index) => (
              <div key={index} className="relative">
                {/* Section Number Badge */}
                <div className="absolute -left-4 md:-left-8 top-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  {index + 1}
                </div>
                
                {/* Section Content */}
                <div className="pl-8 md:pl-12">
                  <h3 className="text-2xl font-bold text-purple-700 mb-4">
                    {section.headline}
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {section.body}
                  </p>
                </div>

                {/* Decorative Stars */}
                {index < story.sections.length - 1 && (
                  <div className="flex justify-center my-8">
                    <div className="flex gap-2 text-yellow-400 text-2xl">
                      ✨ ⭐ ✨
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Ending Decoration */}
          <div className="mt-12 text-center">
            <div className="text-4xl mb-4">🌙 💫 🌟</div>
            <p className="text-xl font-semibold text-purple-600">The End</p>
            <p className="text-gray-600 mt-2 italic">Sweet dreams, little one! 💜</p>
          </div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => router.push('/')}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
        >
          Create Another Story
        </button>
      </div>
    </div>
  );
}
