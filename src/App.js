import { useEffect, useRef } from "react"
import { SpellingBee } from "spelling-bee-word-list"

import GameController from "./GameController"
import { format } from "date-fns"
import { useCookieState } from "use-cookie-state"

function App() {
  const todayString = format(new Date(), "MMMM do, yyyy")
  const { letters, validWords } = new SpellingBee().getGameForDate(new Date())
  const [previousRankTitle, setPreviousRankTitle] = useCookieState("previousRankTitle", "")
  const [darkMode, setDarkMode] = useCookieState("darkMode", "false")
  const isDark = darkMode === "true"
  const inputRef = useRef(null)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  const toggleDarkMode = () => {
    setDarkMode(isDark ? "false" : "true")
    inputRef.current?.focus()
  }

  return (
    <div className="App touch-manipulation min-h-screen bg-white text-gray-800 dark:bg-[#1b1b1b] dark:text-gray-200">
      <header className="flex flex-col text-center py-2 md:py-4 mb-6 border border-gray-200 dark:border-[#333333]">
        <div className="flex container max-w-7xl m-auto justify-between px-4">
          <div className="text-left">
            <div className="text-4xl font-bold">Free Bee</div>
            <div>{todayString}</div>
          </div>
          <div className="flex items-center gap-4">
            {previousRankTitle && <div className="font-normal text-right">
              <div className="text-nowrap">Yesterday's Best:</div>
              <div className="font-bold text-xl text-yellow-500">{previousRankTitle}</div>
            </div>}
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="p-2 rounded-full border border-gray-200 text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:border-[#3a3a3a] dark:text-gray-300 dark:hover:text-white dark:hover:bg-[#2a2a2a] transition-colors"
            >
              {isDark ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>
      <GameController letters={letters} validWords={validWords} inputRef={inputRef} />
    </div>
  )
}

export default App
