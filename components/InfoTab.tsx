import React from 'react';

export default function InfoTab() {
  return (
    <div className="p-4 max-w-mobile mx-auto pb-safe">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">ℹ️</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Info
        </h2>
        <p className="text-gray-600">
          Berliner PRO helps you master German vocabulary with a focus on local culture.
        </p>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-2">About</h3>
          <p className="text-gray-700">
            This app is designed to make learning German engaging and effective through interactive exercises and quizzes.
          </p>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-2">Features</h3>
          <ul className="list-disc pl-5 text-gray-700 space-y-1">
            <li>Vocabulary cards with 3D flip effect</li>
            <li>Multiple choice quizzes</li>
            <li>Progress tracking</li>
            <li>Level-based learning (A1-C1)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}