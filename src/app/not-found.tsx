import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center px-4">
      <h1 className="text-8xl font-bold font-headline text-primary">404</h1>
      <h2 className="mt-4 text-3xl font-semibold font-headline">Page Not Found</h2>
      <p className="mt-2 max-w-md text-muted-foreground">
        Oops! It seems like you've tried to find a page that doesn't exist. Maybe the burger you're looking for is on another plate.
      </p>
      <Button asChild className="mt-6 font-headline">
        <Link href="/">Go Back to Homepage</Link>
      </Button>
    </div>
  )
}
