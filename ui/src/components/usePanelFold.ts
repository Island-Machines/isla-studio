import {useEffect, useState} from 'preact/hooks';

/** Leave the stage clear on smaller screens. Both tools remain one click away. */
export function usePanelFold() {
  const query='(max-width:1100px)';
  const state=useState(()=>matchMedia(query).matches);
  const [,setFolded]=state;
  useEffect(()=>{
    const media=matchMedia(query);
    const resize=()=>setFolded(media.matches);
    media.addEventListener('change',resize);
    return ()=>media.removeEventListener('change',resize);
  },[]);
  return state;
}
