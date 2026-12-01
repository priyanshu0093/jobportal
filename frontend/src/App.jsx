import { createBrowserRouter, Link, RouterProvider } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import Home from './components/Home'
import Jobs from './components/Jobs'
import Browse from './components/Browse'
import Profile from './components/Profile'
import JobDescription from './components/JobDescription'
import Companies from './components/admin/Companies'
import CompanyCreate from './components/admin/CompanyCreate'
import CompanySetup from './components/admin/CompanySetup'
import AdminJobs from "./components/admin/AdminJobs"
import PostJob from './components/admin/PostJob'
import EditJob from './components/admin/EditJob'
import Applicants from './components/admin/Applicants'
import ProtectedRoute from './components/admin/ProtectedRoute'
import Navbar from './components/shared/Navbar'
import Footer from './components/shared/Footer'
import { Button } from './components/ui/button'

const NotFoundPage = () => (
  <div className='min-h-screen flex flex-col bg-[#f5f6f7] dark:bg-[#080c14]'>
    <Navbar />
    <main className='flex-1 flex flex-col items-center justify-center px-4 text-center py-20'>
      <span className='text-xs font-bold uppercase tracking-[0.2em] text-[#0068dc] dark:text-sky-400'>
        Error 404
      </span>
      <h1 className='text-7xl sm:text-8xl font-black text-slate-900 dark:text-white mt-2 font-display'>
        404
      </h1>
      <h2 className='text-2xl font-bold text-slate-900 dark:text-white mt-2'>Page Not Found</h2>
      <p className='text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md'>
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link to="/" className='mt-6'>
        <Button className='rounded-lg brand-cta px-6 py-5 font-bold'>Back to Home</Button>
      </Link>
    </main>
    <Footer />
  </div>
);

const appRouter = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  { path: "/jobs", element: <Jobs /> },
  { path: "/description/:id", element: <JobDescription /> },
  { path: "/browse", element: <Browse /> },
  { path: "/profile", element: <Profile /> },
  { path: "/admin/companies", element: <ProtectedRoute><Companies /></ProtectedRoute> },
  { path: "/admin/companies/create", element: <ProtectedRoute><CompanyCreate /></ProtectedRoute> },
  { path: "/admin/companies/:id", element: <ProtectedRoute><CompanySetup /></ProtectedRoute> },
  { path: "/admin/jobs", element: <ProtectedRoute><AdminJobs /></ProtectedRoute> },
  { path: "/admin/jobs/create", element: <ProtectedRoute><PostJob /></ProtectedRoute> },
  { path: "/admin/jobs/:id/edit", element: <ProtectedRoute><EditJob /></ProtectedRoute> },
  { path: "/admin/jobs/:id/applicants", element: <ProtectedRoute><Applicants /></ProtectedRoute> },
  { path: "*", element: <NotFoundPage /> }
]);

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden">
        <RouterProvider router={appRouter} />
      </div>
    </MotionConfig>
  )
}

export default App
