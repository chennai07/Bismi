import { useState } from 'react'

type Props = {
  src: string
  alt: string
  className?: string
  fill?: boolean
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
}

export default function ApplianceImage({ src, alt, className = '', fill = false, loading = 'lazy', fetchPriority = 'auto' }: Props) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className={`${fill ? 'absolute inset-0' : 'relative'} overflow-hidden ${!loaded && !failed ? 'image-skeleton' : 'bg-[#e5ebf3]'} ${className}`}>
      {!failed && <img src={src} alt={alt} loading={loading} fetchPriority={fetchPriority} onLoad={() => setLoaded(true)} onError={() => setFailed(true)} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`} />}
      {failed && <div role="img" aria-label={`${alt} image unavailable`} className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_70%_35%,#dce7f7,#e9edf3_65%)]"><span className="max-w-[13rem] px-5 text-center text-xs font-semibold tracking-wide text-[#64748B]">{alt}</span></div>}
    </div>
  )
}
