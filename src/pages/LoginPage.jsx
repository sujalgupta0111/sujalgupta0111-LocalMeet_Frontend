import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { Input, TextStreamer,Button } from '@/components/ui'
import { loginUser } from '@/api/auth'

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear previous messages
    setError("");
    setSuccess("");

    // Basic validation
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const userData = await loginUser(email, password);
      if (userData?.token) {
        localStorage.setItem("token", userData.token);
      }

      setSuccess("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      setError(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 px-4 py-8 sm:px-6">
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
          <section
            className="
              rounded-3xl
              border
              border-white  /50
              bg-white/85
              p-6
              shadow-[0_25px_80px_-25px_rgba(79,70,80,0.3)]
              backdrop-blur-xl
              sm:p-9
            "
          >

            {/* ================= LOGO ================= */}
            <div className="mb-7 flex justify-center">
              <div
                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-violet-600
                  via-indigo-600
                  to-cyan-500
                  text-1xl
                  font-bold
                  text-white
                  shadow-xl
                  shadow-violet-500/25
                  ring-8
                  ring-violet-50
                "
              >
                Hitter
              </div>
            </div>

            {/* ================= HEADER ================= */}
            <div className="mb-8 text-center">
              <h1
                className="
                  text-3xl
                  font-bold
                  tracking-tight
                  text-slate-900
                  sm:text-[32px]
                "
              >
                <TextStreamer text="Kaise hai App log" transitionTime={2000} isRepeat={true} repeatDelay={3000} />
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Sign in to continue to your account
              </p>
            </div>

            {/* ================= FORM ================= */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* EMAIL */}
              <div>
                <Input
                  label="Email address"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="
                       w-full
                       rounded-xl
                       border-slate-200
                       bg-slate-50/50
                       transition-all
                       duration-200
                       focus:border-violet-500
                       focus:bg-white
                       focus:ring-4
                       focus:ring-violet-500/10
                     "
                />
              </div>

              {/* PASSWORD */}
              <div>
                <Input
                  label="Password"
                  name="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  isPassword
                  autoComplete="current-password"
                  className="
                       w-full
                       rounded-xl
                       border-slate-200
                       bg-slate-50/50
                       transition-all
                       duration-200
                       focus:border-violet-500
                       focus:bg-white
                       focus:ring-4
                       focus:ring-violet-500/10
                     "
                />

                {/* Forgot Password */}
                <div className="mt-2 flex justify-end">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="
                         h-auto
                           min-h-0
                           p-0
                           text-xs
                           font-semibold
                           text-violet-600
                           hover:bg-transparent
                           hover:text-violet-700
                         "
                  >
                    Forgot password?
                  </Button>
</div>
              </div>

              {/* ERROR */}
              {error && (
                <div
                  role="alert"
                  className="
                       flex
                       items-center
                       gap-3
                       rounded-xl
                       border
                       border-red-100
                       bg-red-50
                       px-4
                       py-3
                       text-sm
                       font-medium
                       text-red-600
                     "
                >
                  <span className="
                       flex
                       h-6
                       w-6
                       shrink-0
                       items-center
                       justify-center
                       rounded-full
                       bg-red-100
                       text-xs
                     ">
                    !
                  </span>

                  <span>{error}</span>
                </div>
              )}

              {/* SUCCESS */}
              {success && (
                <div
                  role="status"
                  className="
                       flex
                       items-center
                       gap-3
                       rounded-xl
                       border
                       border-emerald-100
                       bg-emerald-50
                       px-4
                       py-3
                       text-sm
                       font-medium
                       text-emerald-600
                      "
                >
                  <span className="
                       flex
                       h-6
                       w-6
                       shrink-0
                       items-center
                       justify-center
                       rounded-full
                       bg-emerald-100
                       text-xs
                     ">
                    ✓
                  </span>

                  success.contain("Login successful!") && 
                </div>
              )}

              {/* LOGIN BUTTON */}
              <Button
                type="submit"
                loading={loading}
                loadingText="Signing in..."
                className="
                    group
                    relative
                    w-full
                    overflow-hidden
                    rounded-xl
                    bg-gradient-to-r
                    from-violet-600
                    via-indigo-600
                    to-indigo-600
                    py-3
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-violet-500/25
                    transition-all
                    duration-200
                    hover:-translate-y-0.5
                    hover:shadow-xl
                    hover:shadow-violet-500/30
                    active:translate-y-0
                    disabled:cursor-not-allowed
                    disabled:opacity-70
                    disabled:hover:translate-y-0
                  "
              >
                Sign in

                {!loading && (
                  <span
                    className="
                        absolute
                        inset-y-0
                        -left-full
                        w-1/2
                        rotate-12
                        bg-white/20
                        transition-all
                        duration-700
                        group-hover:left-full
                      "
                    aria-hidden="true"
                  />
                )}
              </Button>

            </form>

            {/* ================= DIVIDER ================= */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-[11px] font-medium tracking-wider text-slate-400"> OR</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* ================= REGISTER ================= */}
            <p className="text-center text-sm text-slate-500">
              Don't have an account?{" "}
                <Link
                  to="/register"
                  state={{ email, username: email }}
                  className="
                        h-auto
                           min-h-0
                           p-0
                           text-xs
                           font-semibold
                           text-violet-600
                           hover:bg-transparent
                           hover:text-violet-700font-semibold

                "
                 >
                   Create account
                 </Link>
            </p>
          </section>

          {/* ================= FOOTER ================= */}
          <p className="mt-6 text-center text-xs text-slate-400">
            © 2026 Your Application. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}