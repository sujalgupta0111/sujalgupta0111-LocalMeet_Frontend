import { LoginModal } from '@/components/mycomponents/modal'
import { AnimatedBorder } from "@/components/mycomponents/ui";
import ThemeToggle from "@/components/icons/ThemeToggle";

export default function LoginPage() {

  return (

    <main className="relative min-h-screen overflow-hidden bg-background px-4 py-8 sm:px-6">
      <div className="absolute right-4 top-4 z-20">
        <ThemeToggle />
      </div>

      {/* ================= BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Violet glow */}
        <div
          className="
            absolute
            -left-32
            -top-32
            h-96
            w-96
            rounded-full
            bg-violet-300/30
            blur-3xl
          "
        />

        {/* Cyan glow */}
        <div
          className="
            absolute
            -bottom-40
            -right-32
            h-[28rem]
            w-[28rem]
            rounded-full
            bg-cyan-300/30
            blur-3xl
          "
        />

        {/* Pink glow */}
        <div
          className="
            absolute
            left-1/2
            top-1/3
            h-72
            w-72
            -translate-x-1/2
            rounded-full
            bg-fuchsia-200/20
            blur-3xl
          "
        />

        {/* Subtle grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.025]
            [background-image:linear-gradient(#64748b_1px,transparent_1px),linear-gradient(90deg,#64748b_1px,transparent_1px)]
            [background-size:40px_40px]
          "
        />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center">

        <div className="w-full max-w-md">

          {/* ================= LOGIN CARD ================= */}

          <AnimatedBorder color="purple" borderRadius="rounded-3xl">

            <LoginModal />
          </AnimatedBorder>

          {/* ================= FOOTER ================= */}
          <p className="mt-6 text-center text-xs text-muted-foreground">
            © 2026 Your Application. All rights reserved.
          </p>
        </div>
      </div>
    </main>


  );
}