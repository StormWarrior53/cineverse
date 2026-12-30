import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">

      <h1 className="mb-4 text-8xl font-black text-violet-500">
        404
      </h1>

      <h2 className="mb-3 text-3xl font-bold">
        Страницата не е намерена
      </h2>

      <p className="mb-8 text-gray-400">
        Изглежда, че тази страница не съществува.
      </p>

      <Link
        to="/"
        className="rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
      >
        Към началната страница
      </Link>

    </main>
  )
}

export default NotFound