import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Input, TextStreamer, Button } from "@/mycomponents/ui";
import { emailValidator } from "@/validations";
import { loginUser } from "@/api/auth";
const transitionTiming = 2000;
const repeateddelay = 2000;

const LoginModal = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Reset previous messages
    setError("");
    setSuccess("");

    const trimmedEmail = email.trim();

    // Email validation
    if (!trimmedEmail) {
      setError("Please enter your email.");
      return;
    }
    // if (!emailValidator(trimmedEmail)) {
    //   setError("Please enter a valid email.");
    //   return;
    // }

    // Password validation
    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      await loginUser(trimmedEmail, password);

      setSuccess("Login successful!");

      navigate("/dashboard");
    } catch (error) {
      setError(
        error?.message || "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };
  const inputClass = "rounded-xl border-slate-200 bg-slate-50/50 !text-slate-900 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10";

  return (
    <section
      className="
        w-full max-w-md
        rounded-3xl
        border border-white/50
        bg-white/85
        p-6
        shadow-[0_25px_80px_-25px_rgba(79,70,80,0.3)]
        backdrop-blur-xl
        sm:p-9
      "
    >
      {/* Logo */}
      <div className="mb-7 flex justify-center">
        <div
          className="
            flex h-16 w-16
            items-center justify-center
            rounded-2xl
            bg-gradient-to-br
            from-violet-600
            via-indigo-600
            to-cyan-500
            text-xl font-bold text-white
            shadow-xl shadow-violet-500/25
            ring-8 ring-violet-50
          "
        >
          Hitter
        </div>
      </div>

      {/* Header */}
      <div className="mb-8 text-center">
        <h1
          className="
            text-3xl font-bold tracking-tight text-slate-900
            sm:text-[32px]
          "
        >
          <TextStreamer
            text="Kaise hai App log!"
            transitionTime={transitionTiming}
            isRepeat
            repeatDelay={repeateddelay

            }
          />
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Sign in to continue to your account
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Email */}
        <Input
          label="Email address or Username"
          name="identifier"
          type="text"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          placeholder="Enter email or username"
          autoComplete="username"
          disabled={loading}
          className={`
   w-full rounded-xl
        border-slate-200
        bg-slate-50/50
        !text-black
        transition-all duration-200
        focus:border-violet-500
        focus:bg-white
        focus:ring-4
        focus:ring-violet-500/10
    
    ${inputClass}
`}
        />

        {/* Password */}
        <div>
          <Input
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (error) setError("");
            }}
            placeholder="Enter your password"
            isPassword
            autoComplete="current-password"
            disabled={loading}
            className={`
    w-full rounded-xl
        border-slate-200
        bg-slate-50/50
        !text-black
        transition-all duration-200
        focus:border-violet-500
        focus:bg-white
        focus:ring-4
        focus:ring-violet-500/10
    ${inputClass}
`}
          />

          {/* Forgot Password */}
          <div className="mt-2 flex justify-end">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={loading}
              className="
                h-auto min-h-0
                p-0
                text-xs font-semibold
                text-violet-600
                hover:bg-transparent
                hover:text-violet-700
              "
            >
              Forgot password?
            </Button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            aria-live="polite"
            className="
              flex items-center gap-3
              rounded-xl
              border border-red-100
              bg-red-50
              px-4 py-3
              text-sm font-medium text-red-600
            "
          >
            <span
              className="
                flex h-6 w-6 shrink-0
                items-center justify-center
                rounded-full
                bg-red-100
                text-xs
              "
              aria-hidden="true"
            >
              !
            </span>

            <span>{error}</span>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div
            role="status"
            aria-live="polite"
            className="
              flex items-center gap-3
              rounded-xl
              border border-emerald-100
              bg-emerald-50
              px-4 py-3
              text-sm font-medium text-emerald-600
            "
          >
            <span
              className="
                flex h-6 w-6 shrink-0
                items-center justify-center
                rounded-full
                bg-emerald-100
                text-xs
              "
              aria-hidden="true"
            >
              ✓
            </span>

            <span>{success}</span>
          </div>
        )}

        {/* Login Button */}
        <Button
          type="submit"
          loading={loading}
          loadingText="Signing in..."
          className="
            group relative
            w-full overflow-hidden
            rounded-xl
            bg-gradient-to-r
            from-violet-600
            via-indigo-600
            to-indigo-600
            py-3
            font-semibold text-white
            shadow-lg shadow-violet-500/25
            transition-all duration-200
            hover:-translate-y-0.5
            hover:shadow-xl
            hover:shadow-violet-500/30
            active:translate-y-0
            disabled:cursor-not-allowed
            disabled:opacity-70
          "
        >
          Sign in

          {!loading && (
            <span
              className="
                absolute inset-y-0 -left-full
                w-1/2
                rotate-12
                bg-white/20
                transition-all duration-700
                group-hover:left-full
              "
              aria-hidden="true"
            />
          )}
        </Button>
      </form>

      {/* Divider */}
      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-slate-200" />

        <span className="text-[11px] font-medium tracking-wider text-slate-400">
          OR
        </span>

        <div className="h-px flex-1 bg-slate-200" />
      </div>

      {/* Register */}
      <p className="text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <Link
          to="/register"
          state={{
            email: email.trim(),
            username: email.trim(),
          }}
          className="
            font-semibold text-violet-600
            hover:text-violet-700
          "
        >
          Create account
        </Link>
      </p>
    </section>
  );
};

export default LoginModal;