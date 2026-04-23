import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ResumePreview from '../assets/components/ResumePreview'
import Loader from '../assets/components/Loader'
import { ArrowLeftIcon } from 'lucide-react'

const Preview = () => {
  const { resumeId } = useParams()

  const [isLoading, setIsLoading] = useState(true)
  const [resumeData, setResumeData] = useState(null)

  const loadResume = () => {
    setIsLoading(true)

    // ✅ GET DATA FROM LOCAL STORAGE
    const savedData = localStorage.getItem(`resume_${resumeId}`)

    if (savedData) {
      setResumeData(JSON.parse(savedData))
    } else {
      setResumeData(null)
    }

    setIsLoading(false)
  }

  useEffect(() => {
    loadResume()
  }, [resumeId])

  if (isLoading) return <Loader />

  if (!resumeData) {
    return (
      <div className='flex flex-col items-center justify-center h-screen'>
        <p className='text-4xl text-slate-400 font-semibold'>
          Resume not found
        </p>

        <a
          href="/app"
          className='mt-6 bg-green-500 text-white px-6 py-2 rounded-full flex items-center'
        >
          <ArrowLeftIcon className='mr-2 size-4' />
          Go to Dashboard
        </a>
      </div>
    )
  }

  return (
    <div className='bg-slate-100 min-h-screen'>
      <div className='max-w-3xl mx-auto py-10'>
        <ResumePreview
          data={resumeData}
          template={resumeData.template}
          accentColor={resumeData.accent_color}
        />
      </div>
    </div>
  )
}

export default Preview