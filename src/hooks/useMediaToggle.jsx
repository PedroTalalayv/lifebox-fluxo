import { createContext, useContext, useState } from 'react'

const MediaContext = createContext()

export function MediaProvider({ children }) {
  const [media, setMedia] = useState('on')
  return (
    <MediaContext.Provider value={{ media, setMedia }}>
      {children}
    </MediaContext.Provider>
  )
}

export function useMedia() {
  return useContext(MediaContext)
}
