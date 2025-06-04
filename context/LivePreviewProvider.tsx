'use client'

import React from 'react'
import { ContentfulLivePreviewProvider } from '@contentful/live-preview/react'

type LivePreviewProviderProps = {
  isEnabled?: boolean
  children: React.ReactNode
}

const LivePreviewProvider = ({ children, isEnabled }: LivePreviewProviderProps) => {
  return (
    <ContentfulLivePreviewProvider
      locale='en-US'
      enableInspectorMode={isEnabled}
      enableLiveUpdates={isEnabled}
    >
      {children}
    </ContentfulLivePreviewProvider>
  )
}

export default LivePreviewProvider