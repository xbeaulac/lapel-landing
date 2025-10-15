import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-100">
      {/* Header */}
      <header className="px-6 py-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <img src="/logo.svg" alt="Lapel" className="h-7 w-fit" />
          <nav className="flex items-center gap-8">
            <a
              href="#careers"
              className="text-sm font-medium text-stone-700 hover:text-stone-900"
            >
              Careers
            </a>
            <a
              href="https://x.com/lapel"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-stone-700 hover:text-stone-900"
            >
              Follow Lapel on X
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-20 md:px-12 md:py-32 lg:px-16 lg:py-40">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-serif font-semibold leading-tighter tracking-tight text-stone-900 text-4xl">
            Neighborhood hospitality
            <br /> at enterprise scale.
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-stone-600 md:text-xl">
            Lapel brings together customer insights across your entire
            organization, enabling personalized service at scale.
          </p>
          <div className="mt-16">
            <Button
              size="lg"
              className="bg-stone-900 px-8 py-6 text-base font-medium text-white hover:bg-stone-800"
            >
              Get in touch
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
