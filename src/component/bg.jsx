import Aurora from './Aurora';

export default function Background() {
  return (
    <div className="fixed inset-0 w-full h-full z-0">
      <Aurora
        colorStops={["#7cff67", "#B19EEF", "#5227FF"]}
        blend={0.5}
        amplitude={1.0}
        speed={1}
      />
    </div>
  )
}