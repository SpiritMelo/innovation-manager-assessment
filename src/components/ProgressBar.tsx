type Props = {
  progress: number
}

export default function ProgressBar({ progress }: Props) {
  return (
    <div className="w-full h-1" style={{ backgroundColor: '#E5E7EB' }}>
      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Avanzamento assessment: ${progress}%`}
        style={{
          height: '4px',
          backgroundColor: '#1B2A4A',
          width: `${progress}%`,
          transition: 'width 400ms ease-out',
        }}
      />
    </div>
  )
}
