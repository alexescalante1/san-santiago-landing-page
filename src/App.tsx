import { ThemeProvider } from '@/ui/providers/ThemeProvider'
import { SmoothScroll } from '@/ui/providers/SmoothScroll'
import { LandingPage } from '@/ui/pages/LandingPage'

function App() {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <LandingPage />
      </SmoothScroll>
    </ThemeProvider>
  )
}

export default App
