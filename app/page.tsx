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
              className="text-sm font-medium text-stone-700 hover:text-stone-900"
            >
              Follow Lapel on X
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
            className="mt-8 max-w-2xl text-lg text-stone-600 md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4, duration: 0.5 }}
          >
            Lapel brings together customer insights across your entire
            organization, enabling personalized service at scale.
          </motion.p>
          <motion.div
            className="mt-16"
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
    </div>
  );
}
