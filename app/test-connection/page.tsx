'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase/client';

export default function TestConnection() {
  const [status, setStatus] = useState<string>('Testing connection...');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function testConnection() {
      try {
        setStatus('Testing Supabase connection...');
        
        // Test basic connection
        const { data, error } = await supabase
          .from('profiles')
          .select('count')
          .limit(1);

        if (error) {
          throw error;
        }

        setStatus('✅ Supabase connection successful!');
        console.log('Connection test result:', data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setError(errorMessage);
        setStatus('❌ Connection failed');
        console.error('Connection test error:', err);
      }
    }

    testConnection();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Supabase Connection Test
        </h1>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Connection Status
          </h2>
          
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-700 font-medium">Status:</p>
              <p className="text-lg">{status}</p>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 font-medium">Error:</p>
                <p className="text-red-600">{error}</p>
              </div>
            )}

            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-700 font-medium">Environment Variables:</p>
              <p className="text-sm text-blue-600">
                URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Set' : '❌ Missing'}
              </p>
              <p className="text-sm text-blue-600">
                Anon Key: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing'}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Next Steps:
            </h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Check browser console for detailed error messages</li>
              <li>Verify your .env.local file has correct values</li>
              <li>Ensure Supabase project is active and accessible</li>
              <li>Check if Row Level Security (RLS) is properly configured</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 