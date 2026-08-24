import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, MapPin } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { registerUser } from "@/api/auth";
import { Button, Input } from "@/components/ui";

const initialForm = {
  firstName: "",
  lastName: "",
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  houseNo: "",
  street: "",
  city: "",
  state: "",
  country: "",
  pincode: "",
};

const fieldLabels = {
  firstName: "First name",
  lastName: "Last name",
  username: "Username",
  email: "Email address",
  password: "Password",
  confirmPassword: "Confirm password",
  houseNo: "House number",
  street: "Street",
  city: "City",
  state: "State",
  country: "Country",
  pincode: "Pincode",
};

const validateStep = (step, form) => {
  const errors = {};
  const required = (field, message) => {
    if (!form[field].trim()) errors[field] = message;
  };

  if (step === 1) {
    required("firstName", "First name is required");
    required("username", "Username is required");
    required("email", "Email is required");
    if (form.firstName.length > 100) errors.firstName = "First name must not exceed 100 characters";
    if (form.lastName.length > 100) errors.lastName = "Last name must not exceed 100 characters";
    if (form.username && (form.username.length < 3 || form.username.length > 100)) {
      errors.username = "Username must be between 3 and 100 characters";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Invalid email format";
    }
  }

  if (step === 2) {
    required("password", "Password is required");
    required("confirmPassword", "Please confirm your password");
    if (form.password && (form.password.length < 8 || form.password.length > 100)) {
      errors.password = "Password must be between 8 and 100 characters";
    }
    if (form.confirmPassword && form.password !== form.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }
  }

  if (step === 3 && form.pincode && !/^\d{6}$/.test(form.pincode)) {
    errors.pincode = "Pincode must be 6 digits";
  }

  return errors;
};

const inputClass = "rounded-xl border-slate-200 bg-slate-50/50 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10";

export default function CreateAccountPage() {
  const location = useLocation();
  const navigate = useNavigate();
  // Dedicated ref for the step heading only — see fix notes on why this
  // must not be shared with an input's ref.
  const headingRef = useRef(null);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(() => ({
    ...initialForm,
    email: location.state?.email || "",
    username: location.state?.username || "",
  }));
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setSubmitError("");
  };

  const goNext = () => {
    const nextErrors = validateStep(step, form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setStep((current) => current + 1);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (step < 3) {
      goNext();
      return;
    }

    const stepErrors = [validateStep(1, form), validateStep(2, form), validateStep(3, form)];
    const nextErrors = Object.assign({}, ...stepErrors);
    setErrors(nextErrors);
    setSubmitError("");
    setSuccess("");
    if (Object.keys(nextErrors).length > 0) {
      // Jump back to the earliest step that actually has an error, so the
      // user always sees why "Finish" didn't go through.
      const firstInvalidStep = stepErrors.findIndex((stepErr) => Object.keys(stepErr).length > 0);
      if (firstInvalidStep !== -1) setStep(firstInvalidStep + 1);
      return;
    }

    setIsSubmitting(true);
    const hasAddress = ["houseNo", "street", "city", "state", "country", "pincode"].some((field) => form[field].trim());
    try {
      const response = await registerUser({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
        address: hasAddress
          ? {
              houseNo: form.houseNo.trim(),
              street: form.street.trim(),
              city: form.city.trim(),
              state: form.state.trim(),
              country: form.country.trim(),
              pincode: form.pincode.trim(),
            }
          : null,
      });
      const authResponse = response?.data;
      if (authResponse?.token) localStorage.setItem("token", authResponse.token);
      setSuccess(response?.message || "Account created successfully.");
      navigate("/");
    } catch (error) {
      // Prefer the backend's own message (e.g. from @RestControllerAdvice)
      // over the generic HTTP client error message.
      const backendMessage = error.response?.data?.message;
      setSubmitError(backendMessage || error.message || "Unable to create your account. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderInput = (field, options = {}) => (
    <Input
      label={fieldLabels[field]}
      name={field}
      value={form[field]}
      onChange={updateField(field)}
      error={errors[field]}
      className={inputClass}
      {...options}
    />
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 px-4 py-8 sm:px-6">
      <style>{`@keyframes account-step-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }`}</style>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(196,181,253,0.35),transparent_30%),radial-gradient(circle_at_90%_90%,rgba(103,232,249,0.28),transparent_32%)]" />
      <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <section className="w-full max-w-xl rounded-3xl border border-white/50 bg-white/85 p-6 shadow-[0_25px_80px_-25px_rgba(79,70,80,0.3)] backdrop-blur-xl sm:p-9">
          <div className="mb-7 flex items-center justify-between">
            <Link to="/" className="text-sm font-semibold text-violet-600 hover:text-violet-700">Back to login</Link>
            <span className="text-sm font-medium text-slate-400">Step {step} of 3</span>
          </div>
          <div className="mb-8">
            <div className="mb-4 flex gap-2" aria-label={`Step ${step} of 3`}>
              {[1, 2, 3].map((item) => <div key={item} className={`h-1.5 flex-1 rounded-full ${item <= step ? "bg-violet-600" : "bg-slate-200"}`} />)}
            </div>
            <h1 ref={headingRef} tabIndex="-1" className="text-3xl font-bold tracking-tight text-slate-900">
              {step === 1 ? "Create your account" : step === 2 ? "Secure your account" : "Add your details"}
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {step === 1 ? "Start with the basics to get your profile ready." : step === 2 ? "Choose a password you will remember." : "Address details are optional and can be skipped."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div key={step} className="motion-safe:animate-[account-step-in_220ms_ease-out]">
              {step === 1 && <div className="grid gap-5 sm:grid-cols-2">{renderInput("firstName")} {renderInput("lastName")} {renderInput("username", { autoComplete: "username" })} {renderInput("email", { type: "email", autoComplete: "email" })}</div>}
              {step === 2 && <div className="space-y-5">{renderInput("password", { isPassword: true, autoComplete: "new-password" })}<div className="flex flex-wrap gap-4 text-sm"><span className={form.password.length >= 8 && form.password.length <= 100 ? "text-emerald-600" : "text-slate-400"}><Check size={16} className="mr-1 inline" />8-100 characters</span><span className={form.password && form.password === form.confirmPassword ? "text-emerald-600" : "text-slate-400"}><Check size={16} className="mr-1 inline" />Passwords match</span></div>{renderInput("confirmPassword", { isPassword: true, autoComplete: "new-password" })}</div>}
              {step === 3 && <div className="grid gap-5 sm:grid-cols-2"><div className="sm:col-span-2 flex items-center gap-2 text-sm font-semibold text-slate-700"><MapPin size={17} /> Address (optional)</div>{renderInput("houseNo")} {renderInput("street")} {renderInput("city")} {renderInput("state")} {renderInput("country")} {renderInput("pincode", { inputMode: "numeric", maxLength: 6 })}</div>}
            </div>

            {(submitError || success) && <div role={submitError ? "alert" : "status"} className={`rounded-xl border px-4 py-3 text-sm font-medium ${submitError ? "border-red-100 bg-red-50 text-red-600" : "border-emerald-100 bg-emerald-50 text-emerald-600"}`}>{submitError || success}</div>}
            <div className="flex justify-between gap-3 pt-2">
              <Button type="button" variant="outline" disabled={step === 1 || isSubmitting} leftIcon={<ArrowLeft size={17} />} onClick={() => { setStep((current) => current - 1); setErrors({}); }}>Back</Button>
              {step < 3 ? <Button type="button" rightIcon={<ArrowRight size={17} />} onClick={goNext}>Next</Button> : <Button type="submit" loading={isSubmitting} loadingText="C reating account..." rightIcon={<Check size={17} />}>Finish</Button>}
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}