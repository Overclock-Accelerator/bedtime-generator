'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    childName1: '',
    childAge1: '',
    childName2: '',
    childAge2: '',
    characters: [] as string[],
    theme: '',
    length: '',
  });

  const characterOptions = [
    'Friendly Dragons',
    'Talking Animals',
    'Brave Knights',
    'Magic Fairies',
    'Space Explorers',
    'Underwater Friends',
  ];

  const themeOptions = [
    'Kindness & Sharing',
    'Bravery & Courage',
    'Friendship',
    'Problem Solving',
    'Creativity',
    'Gratitude',
  ];

  const lengthOptions = [
    'Short (5 min)',
    'Medium (10 min)',
    'Long (15 min)',
  ];

  const toggleCharacter = (character: string) => {
    setFormData(prev => ({
      ...prev,
      characters: prev.characters.includes(character)
        ? prev.characters.filter(c => c !== character)
        : [...prev.characters, character],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.childName1 || !formData.childAge1) {
      alert('Please enter at least one child\'s name and age');
      return;
    }
    if (formData.characters.length === 0) {
      alert('Please select at least one character type');
      return;
    }
    if (!formData.theme) {
      alert('Please select a theme');
      return;
    }
    if (!formData.length) {
      alert('Please select a story length');
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/generate-story', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        // Store the generated story
        localStorage.setItem('generatedStory', JSON.stringify(data.story));
        router.push('/story');
      } else {
        alert('Failed to generate story: ' + data.error);
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while generating the story');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white py-8 shadow-lg">
        <h1 className="text-4xl font-bold text-center">Bed Time Story Generator</h1>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md mx-4 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-500 mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Creating Your Story...</h2>
            <p className="text-gray-600">Sprinkling magic dust and rhymes ✨</p>
          </div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto px-6 py-12">
        {/* Question 1: Children's Names and Ages */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
            Question 1:
          </h2>
          <p className="text-lg text-gray-700 text-center mb-6">
            What are your children&apos;s names and ages?
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Child's name"
                value={formData.childName1}
                onChange={(e) => setFormData({ ...formData, childName1: e.target.value })}
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-800"
                required
              />
              <input
                type="text"
                placeholder="Age"
                value={formData.childAge1}
                onChange={(e) => setFormData({ ...formData, childAge1: e.target.value })}
                className="w-24 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-800"
                required
              />
            </div>
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Child's name (optional)"
                value={formData.childName2}
                onChange={(e) => setFormData({ ...formData, childName2: e.target.value })}
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-800"
              />
              <input
                type="text"
                placeholder="Age"
                value={formData.childAge2}
                onChange={(e) => setFormData({ ...formData, childAge2: e.target.value })}
                className="w-24 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none text-gray-800"
              />
            </div>
          </div>
        </div>

        {/* Question 2: Characters */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
            Question 2:
          </h2>
          <p className="text-lg text-gray-700 text-center mb-6">
            What characters do your children enjoy?
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {characterOptions.map((character) => (
              <button
                key={character}
                type="button"
                onClick={() => toggleCharacter(character)}
                className={`py-4 px-6 rounded-xl border-2 transition-all font-medium ${
                  formData.characters.includes(character)
                    ? 'bg-purple-500 text-white border-purple-500 shadow-lg scale-105'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                {character}
              </button>
            ))}
          </div>
        </div>

        {/* Question 3: Theme */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
            Question 3:
          </h2>
          <p className="text-lg text-gray-700 text-center mb-6">
            What theme do you want to emphasize?
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {themeOptions.map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => setFormData({ ...formData, theme })}
                className={`py-4 px-6 rounded-xl border-2 transition-all font-medium ${
                  formData.theme === theme
                    ? 'bg-purple-500 text-white border-purple-500 shadow-lg scale-105'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </div>

        {/* Question 4: Length */}
        <div className="bg-white rounded-2xl shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
            Question 4:
          </h2>
          <p className="text-lg text-gray-700 text-center mb-6">
            How long do you want the story to be?
          </p>
          <div className="grid grid-cols-3 gap-4">
            {lengthOptions.map((length) => (
              <button
                key={length}
                type="button"
                onClick={() => setFormData({ ...formData, length })}
                className={`py-4 px-6 rounded-xl border-2 transition-all font-medium ${
                  formData.length === length
                    ? 'bg-purple-500 text-white border-purple-500 shadow-lg scale-105'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                {length}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Generating Story...' : 'Submit Request'}
        </button>
      </form>
    </div>
  );
}
