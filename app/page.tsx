"use client";

import { ParticlesBackground } from "@/components/particles";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export default function Home() {
  const InternetForgotDelay = 0;
  const BackgroundDelay = 1;
  const WeAreHelpingItRememberDelay = 2.5;
  return (
    <div className="relative min-h-screen bg-stone-100">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: BackgroundDelay, duration: 1 }}
      >
        <ParticlesBackground />
      </motion.div>
      {/* Header */}
      <motion.header
        className="relative z-10 px-6 py-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: BackgroundDelay, duration: 1 }}
      >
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
              className="flex items-center gap-2 text-sm font-medium text-stone-700 hover:text-stone-900"
            >
              <span>Follow Lapel on</span>
              <img src="/x.svg" alt="X" className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-10 px-6 py-20 md:px-12 md:py-32 lg:px-16 lg:py-40">
        <div className="mx-auto max-w-4xl">
          <h1 className="font-serif font-semibold leading-tighter tracking-tight text-stone-900 text-4xl">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: InternetForgotDelay, duration: 0.5 }}
            >
              The internet forgot.
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: WeAreHelpingItRememberDelay, duration: 0.5 }}
            >
              We're helping it remember.
            </motion.span>
          </h1>
          <motion.p
            className="mt-4 max-w-2xl text-lg text-stone-600 md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4, duration: 0.5 }}
          >
            Lapel brings together customer insights across your entire
            organization, enabling personalized service at scale.
          </motion.p>
          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.5, duration: 0.5 }}
          >
            <Button variant={"default"} className="">
              Get early access
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative z-10 px-6 pt-16 pb-32">
        <div className="mx-auto max-w-2xl space-y-12">
          <motion.h2
            className="font-serif text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4.8, duration: 0.5 }}
          >
            Neighborhood hospitality
            <br />
            at enterprise scale.
          </motion.h2>
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 5, duration: 0.5 }}
          >
            <p className="text-lg text-stone-700 leading-relaxed md:text-xl">
              Service used to be personal and straightforward. Offline, like at
              a neighborhood coffee shop, it still is.
            </p>
            <p className="text-lg text-stone-700 leading-relaxed md:text-xl">
              But online, it's become a numbers game: tracked, optimized, and
              disconnected from the customer on the other side.
            </p>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 5.3, duration: 0.5 }}
          >
            <p className="text-lg text-stone-700 leading-relaxed md:text-xl">
              The fundamentals haven't changed. Great service still means
              listening to people, remembering who they are, and making every
              interaction count.
            </p>
            <p className="text-lg text-stone-700 leading-relaxed md:text-xl">
              The hard part is doing it at scale. And today's tools weren't
              built for that.
            </p>
          </motion.div>

          <motion.div
            className="space-y-6 pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 5.6, duration: 0.5 }}
          >
            <p className="text-lg text-stone-900 leading-relaxed md:text-xl font-medium">
              Lapel builds infrastructure to power every customer interaction on
              the internet.
            </p>
            <p className="text-lg text-stone-700 leading-relaxed md:text-xl">
              Our platform quietly unifies data from disparate systems into a
              complete, real-time picture of every account, then turns that
              insight into coordinated action.
            </p>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 5.9, duration: 0.5 }}
          >
            <p className="text-lg text-stone-700 leading-relaxed md:text-xl">
              The result? Faster decisions, proactive engagement, and service
              that feels as personal as your favorite neighborhood shop.
            </p>
            <p className="text-lg text-stone-900 leading-relaxed md:text-xl font-medium">
              We call it hospitality at scale.
            </p>
          </motion.div>

          <motion.div
            className="space-y-8 pt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 6.2, duration: 0.5 }}
          >
            <p className="text-lg text-stone-700 leading-relaxed md:text-xl">
              Today, our team is working alongside select partners to bring
              craft and care to the entire customer journey.
            </p>
            <div className="pt-4">
              <p className="text-lg text-stone-900 leading-relaxed md:text-xl font-medium mb-6">
                We'd love to hear from you.
              </p>
              <Button variant={"default"}>Get early access</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-stone-300 px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <p className="text-sm text-stone-600">
            © 2025 Lapel. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#careers"
              className="text-sm text-stone-600 hover:text-stone-900"
            >
              Careers
            </a>
            <a
              href="https://x.com/lapel"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-sm text-stone-600 hover:text-stone-900"
            >
              <img src="/x.svg" alt="X" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
