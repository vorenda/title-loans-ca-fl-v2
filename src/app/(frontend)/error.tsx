'use client'

import { useEffect } from 'react'
import Link from 'next/link'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <div className="error-page">
      <div className="error-content">
        <h1 className="error-code">500</h1>
        <h2 className="error-title">Something Went Wrong</h2>
        <p className="error-description">
          We apologize for the inconvenience. Our team has been notified and is working to fix the issue.
        </p>
        <div className="error-actions">
          <button onClick={reset} className="btn btn-primary">
            Try Again
          </button>
          <Link href="/" className="btn btn-outline">
            Go to Homepage
          </Link>
        </div>
        {process.env.NODE_ENV === 'development' && error.digest && (
          <p className="error-digest">Error ID: {error.digest}</p>
        )}
      </div>
    </div>
  )
}
