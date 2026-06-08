import { useCallback, useState } from 'react'
import {
  clearStoredProfile,
  loadProfileName,
  saveProfileName,
} from '../utils/storage'

type UseProfileResult = {
  profileName: string
  hasProfile: boolean
  saveProfile: (name: string) => boolean
  clearProfile: () => void
}

export const useProfile = (): UseProfileResult => {
  const [profileName, setProfileName] = useState<string>(loadProfileName)

  const saveProfile = useCallback((name: string): boolean => {
    const nextName = name.trim()

    if (nextName.length === 0) {
      return false
    }

    saveProfileName(nextName)
    setProfileName(nextName)
    return true
  }, [])

  const clearProfile = useCallback((): void => {
    clearStoredProfile()
    setProfileName('')
  }, [])

  return {
    profileName,
    hasProfile: profileName.trim().length > 0,
    saveProfile,
    clearProfile,
  }
}
