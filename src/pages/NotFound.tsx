import { Container } from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import MachineIcon from '@/components/shared/MachineIcon'

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center bg-obsidian text-white">
      <Container className="flex flex-col items-center py-32 text-center">
        <MachineIcon icon="part" className="h-20 w-20 text-orange opacity-60" />
        <p className="mt-6 font-mono text-sm uppercase tracking-widest text-silver">Error 404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">This page isn&apos;t in the catalog</h1>
        <p className="mt-4 max-w-md text-silver">
          The page you&apos;re looking for may have been moved or no longer exists. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex gap-4">
          <Button to="/">Back to Home</Button>
          <Button to="/products" variant="outline" className="border-white/25 text-white hover:border-orange">
            Browse Products
          </Button>
        </div>
      </Container>
    </div>
  )
}
