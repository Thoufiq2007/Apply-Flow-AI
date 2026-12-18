import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <h1 className="font-display text-4xl font-bold">Page not found</h1>
        <p className="mt-2 text-ink-500">The page you are looking for does not exist.</p>
        <Link to="/" className="mt-6 inline-block font-semibold text-brand-700 hover:underline">Go to the home page</Link>
      </div>
    </div>
  )
}
