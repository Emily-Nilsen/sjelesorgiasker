import { useIntakeClosed } from '@/lib/intakeStatus'

export function IntakeBanner() {
  const closed = useIntakeClosed()

  if (!closed) {
    return null
  }

  return (
    <div className="bg-fuchsia-600 text-white">
      <div className="mx-auto max-w-5xl px-4 py-3 text-center text-sm sm:px-6 sm:text-base">
        <p>
          <span className="font-semibold">Ventetid og inntaksstopp:</span> Vi
          har noe ventetid og inntaksstopp nå før jul og i jula, og tar
          dessverre ikke imot nye forespørsler om sjelesorgsamtaler i perioden
          17. desember – 3. januar. Velkommen tilbake fra 4. januar.
        </p>
      </div>
    </div>
  )
}
