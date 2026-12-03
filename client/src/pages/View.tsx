import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Loader2Icon } from 'lucide-react';
import type { Project } from '../types';
import { ProjectPreview } from '../components/ProjectPreview';
import api from '@/configs/axios';
import { getErrorMessage } from '@/lib/error';
import { toast } from 'sonner';

const View = () => {
  const {projectId} = useParams();
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    let cancelled = false;
    const fetchCode = async () => {
      try {
        const {data} = await api.get(`/api/project/published/${projectId}`);
        if (!cancelled) {
          setCode(data.code)
          setLoading(false)
        }
      } catch (error: unknown) {
        toast.error(getErrorMessage(error))
        console.log(error);
      }
    }
    void fetchCode()
    return () => {
      cancelled = true;
    }
  },[projectId])

  if(loading){
    return (
      <div className='flex items-center justify-center h-screen'>
        <Loader2Icon className='size-7 animate-spin text-indigo-200' />
      </div>
    )
  }

  return (
    <div className='h-screen'>
      {code && <ProjectPreview project={{current_code: code} as Project} isGenerating = {false} showEditorPanel ={false}/>}
    </div>
  )
}

export default View
