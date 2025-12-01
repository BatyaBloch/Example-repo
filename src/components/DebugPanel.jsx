import { useState } from 'react'
import './DebugPanel.css'
import { testGooglePlacesAPI, testActivityPhotos } from '../utils/debugGooglePlaces'
import { getGooglePlacesApiKey } from '../utils/localStorage'
import { isApiKeyConfigured } from '../utils/googlePlacesApi'

function DebugPanel({ activities, onClose }) {
  const [testing, setTesting] = useState(false)
  const [results, setResults] = useState(null)
  const [testingActivity, setTestingActivity] = useState(null)

  const handleTestAPI = async () => {
    setTesting(true)
    setResults(null)
    
    try {
      const apiKey = getGooglePlacesApiKey()
      const isConfigured = isApiKeyConfigured()
      
      const testResults = {
        apiKeyConfigured: isConfigured,
        apiKeyPresent: !!apiKey,
        apiKeyPreview: apiKey ? `${apiKey.substring(0, 10)}...${apiKey.substring(apiKey.length - 4)}` : 'None',
        testResult: null,
        error: null
      }
      
      if (isConfigured) {
        try {
          const apiWorks = await testGooglePlacesAPI()
          testResults.testResult = apiWorks
        } catch (error) {
          testResults.error = error.message
          testResults.testResult = false
        }
      }
      
      setResults(testResults)
    } finally {
      setTesting(false)
    }
  }

  const handleTestActivity = async (activity) => {
    setTestingActivity(activity)
    setResults(null)
    
    try {
      const photos = await testActivityPhotos(activity)
      setResults({
        activity: activity.title,
        photosFound: photos.length,
        photoUrls: photos
      })
    } catch (error) {
      setResults({
        activity: activity.title,
        error: error.message
      })
    } finally {
      setTestingActivity(null)
    }
  }

  return (
    <div className="debug-panel-overlay" onClick={onClose}>
      <div className="debug-panel" onClick={(e) => e.stopPropagation()}>
        <div className="debug-panel-header">
          <h2>🔍 Google Places API Debug</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        
        <div className="debug-panel-content">
          <div className="debug-section">
            <h3>API Configuration</h3>
            <button 
              onClick={handleTestAPI} 
              disabled={testing}
              className="button"
              style={{ marginBottom: '1rem' }}
            >
              {testing ? 'Testing...' : 'Test Google Places API'}
            </button>
            
            {results && results.apiKeyConfigured !== undefined && (
              <div className="debug-results">
                <p><strong>API Key Configured:</strong> {results.apiKeyConfigured ? '✅ Yes' : '❌ No'}</p>
                <p><strong>API Key Present:</strong> {results.apiKeyPresent ? '✅ Yes' : '❌ No'}</p>
                {results.apiKeyPreview && (
                  <p><strong>API Key Preview:</strong> {results.apiKeyPreview}</p>
                )}
                {results.testResult !== null && (
                  <p><strong>API Test Result:</strong> {results.testResult ? '✅ Working!' : '❌ Failed'}</p>
                )}
                {results.error && (
                  <p style={{ color: 'red' }}><strong>Error:</strong> {results.error}</p>
                )}
              </div>
            )}
          </div>

          <div className="debug-section">
            <h3>Test Activity Photos</h3>
            <p style={{ fontSize: '0.875rem', color: '#666', marginBottom: '0.5rem' }}>
              Click on an activity below to test photo fetching:
            </p>
            <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #dee2e6', borderRadius: '4px', padding: '0.5rem' }}>
              {activities && activities.length > 0 ? (
                activities.slice(0, 10).map(activity => (
                  <button
                    key={activity.id}
                    onClick={() => handleTestActivity(activity)}
                    disabled={testingActivity === activity}
                    className="button"
                    style={{ 
                      display: 'block', 
                      width: '100%', 
                      marginBottom: '0.25rem',
                      fontSize: '0.8125rem',
                      padding: '0.375rem 0.5rem'
                    }}
                  >
                    {testingActivity === activity ? 'Testing...' : activity.title}
                  </button>
                ))
              ) : (
                <p style={{ color: '#666' }}>No activities available</p>
              )}
            </div>
            
            {results && results.activity && (
              <div className="debug-results" style={{ marginTop: '1rem' }}>
                <p><strong>Activity:</strong> {results.activity}</p>
                {results.photosFound !== undefined && (
                  <p><strong>Photos Found:</strong> {results.photosFound}</p>
                )}
                {results.photoUrls && results.photoUrls.length > 0 && (
                  <div>
                    <p><strong>Photo URLs:</strong></p>
                    {results.photoUrls.map((url, idx) => (
                      <a 
                        key={idx} 
                        href={url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ display: 'block', fontSize: '0.75rem', wordBreak: 'break-all', marginTop: '0.25rem' }}
                      >
                        {url}
                      </a>
                    ))}
                  </div>
                )}
                {results.error && (
                  <p style={{ color: 'red' }}><strong>Error:</strong> {results.error}</p>
                )}
              </div>
            )}
          </div>

          <div className="debug-section">
            <h3>Instructions</h3>
            <ol style={{ fontSize: '0.875rem', lineHeight: '1.6' }}>
              <li>Click "Test Google Places API" to verify your API key works</li>
              <li>If the test fails, check:
                <ul>
                  <li>API key is correct in Settings</li>
                  <li>Places API is enabled in Google Cloud Console</li>
                  <li>Places Photo API is enabled</li>
                </ul>
              </li>
              <li>Click an activity to test photo fetching for that specific place</li>
              <li>Check the browser console (F12) for detailed logs</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DebugPanel

