import { RouterProvider } from 'react-router'
import { router } from './app/router'
import { LocaleProvider } from './context/locale/LocaleProvider'
import { ThemeProvider } from './context/theme/ThemeProvider'

export default function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <RouterProvider router={router} />
      </LocaleProvider>
    </ThemeProvider>
  )
}
