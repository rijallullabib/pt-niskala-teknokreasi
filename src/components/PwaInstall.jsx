import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageProvider'

export default function PwaInstall() {
  const [prompt, setPrompt] = useState(null)
  const { ui } = useLang()

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault()
      setPrompt(e)
    }
    const onInstalled = () => setPrompt(null)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (!prompt) return null

  return (
    <button
      className="install"
      type="button"
      onClick={async () => {
        prompt.prompt()
        await prompt.userChoice
        setPrompt(null)
      }}
    >
      {ui.installApp}
    </button>
  )
}
