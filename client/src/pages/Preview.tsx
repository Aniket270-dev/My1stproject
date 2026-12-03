import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";
import { Loader2Icon } from "lucide-react";
import type { Project, Version } from "../types";
import { ProjectPreview } from "../components/ProjectPreview";
import api from "@/configs/axios";
import { getErrorMessage } from "@/lib/error";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";


const Preview = () => {

  const {data: session, isPending} = authClient.useSession()
  const {projectId, versionId} = useParams()   
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(true);

  console.log("projectId:", projectId);

  useEffect(()=>{
    if (isPending || !session?.user) return;
    let cancelled = false;
    const fetchCode = async () => {
      try {
        const {data} = await api.get(`/api/project/preview/${projectId}`)
        let selectedCode = data.project.current_code;
        if(versionId){
          data.project.versions.forEach((version: Version)=>{
            if (version.id === versionId) {
              selectedCode = version.code
            }
          })
        }
        if (!cancelled) {
          setCode(selectedCode);
          setLoading(false);
        }
      } catch (error: unknown) {
        toast.error(getErrorMessage(error));
        console.log(error);
      }
    }
    void fetchCode()
    return () => {
      cancelled = true;
    }
  },[session?.user, isPending, projectId, versionId])

  if(loading){
    return (
      <div className='flex items-center justify-center h-screen'>
        <Loader2Icon className='size-7 animate-spin text-indigo-200' />
      </div>
    )
  }
  return (
    <div className="h-screen">
      {code && <ProjectPreview project={{current_code: code} as Project} isGenerating = {false} showEditorPanel ={false}/>}
    </div>
  )
}

export default Preview
