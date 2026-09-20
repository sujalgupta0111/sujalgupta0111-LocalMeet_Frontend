import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { registerUser } from "@/api/auth";
import { Button } from "@/components/mycomponents/ui";
import { validateStep } from "@/validations";
import * as ConstantText from "@/constants/pagecostants";
import AccountInfoStep from "@/components/mycomponents/auth/registration/AccountInfoStep";
import PasswordStep from "@/components/mycomponents/auth/registration/PasswordStep";
import AddressStep from "@/components/mycomponents/auth/registration/AddressStep";
import { AnimatedBorder } from "@/components/mycomponents/ui";

const initialForm = {
    firstName: "", lastName: "", username: "", email: "",phone: "",
    password: "", confirmPassword: "",
    houseNo: "", street: "", city: "", state: "", country: "", pincode: "",
};

// Configuration array makes it highly extensible
const formSteps = [
    {
        id: 1,
        heading: ConstantText.RegistrationCreateYourAccountText,
        subheading: ConstantText.RegistrationStep1SubHeading,
        Component: AccountInfoStep,
    },
    {
        id: 2,
        heading: ConstantText.RegistrationSecureYourAccountText,
        subheading: ConstantText.RegistrationStep2SubHeading,
        Component: PasswordStep,
    },
    {
        id: 3,
        heading: ConstantText.RegistrationAddYourDetailsText,
        subheading: ConstantText.RegistrationStep3SubHeading,
        Component: AddressStep,
    },
];

const formDetailsSetup = (location) => {
    const savedForm = sessionStorage.getItem("formDetails");

    if (savedForm) {
        return JSON.parse(savedForm);
    }

    return {
        ...initialForm,
        email: location.state?.email || "",
        username: location.state?.username || "",
    };
};

const inputClass = "rounded-xl border-slate-200 bg-slate-50/50 !text-slate-900 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10";

const RegistrationPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const headingRef = useRef(null);

    const [step, setStep] = useState(() => { return Number(sessionStorage.getItem("registrationStep")) || 1; });
    const [formDetails, setFormDetails] = useState(formDetailsSetup(location));

    const [errors, setErrors] = useState({});
    const [submitError, setSubmitError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);


    useEffect(() => {

        sessionStorage.setItem("registrationStep", step);
        headingRef.current?.focus();
    }, [step]);

    const updateField = (field) => (event) => {
        setFormDetails((current) => ({ ...current, [field]: event.target.value }));
        setErrors((current) => ({ ...current, [field]: "" }));
        setSubmitError("");
    };

    const handleNext = (event) => {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        const nextErrors = validateStep(step, formDetails);
        sessionStorage.setItem(
            "formDetails",
            JSON.stringify(formDetails)
        );
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length === 0) {
            setStep((current) => current + 1);
        }
    };

    const handleBack = () => {
        setStep((current) => current - 1);
        setErrors({});
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (step < formSteps.length) {
            handleNext();
            return;
        }

        // Final validation
        const stepErrors = formSteps.map((s) => validateStep(s.id, formDetails));
        const allErrors = Object.assign({}, ...stepErrors);
        setErrors(allErrors);
        setSubmitError("");

        if (Object.keys(allErrors).length > 0) {
            const firstInvalidStep = stepErrors.findIndex((err) => Object.keys(err).length > 0);
            if (firstInvalidStep !== -1) setStep(firstInvalidStep + 1);
            return;
        }

        setIsSubmitting(true);
        try {
            await registerUser(formDetails);
            sessionStorage.removeItem("formDetails");
            sessionStorage.removeItem("registrationStep");
            navigate("/"); // Redirect on success
        } catch (error) {
            const backendMessage = error.response?.data?.message;
            setSubmitError(backendMessage || error.message || "Unable to create your account.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const currentStepConfig = formSteps[step - 1];
    const ActiveComponent = currentStepConfig.Component;

    // Package all props needed by step components
    const stepProps = { formDetails, updateField, errors, inputClass };

    return (
        <main className="relative min-h-screen overflow-hidden bg-slate-50 px-4 py-8 sm:px-6">
            <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center">
                
                <section className="w-full max-w-xl rounded-3xl border border-white/50 bg-white/85 p-6 shadow-xl backdrop-blur-xl sm:p-9">

                    <div className="mb-7 flex items-center justify-between">
                        <Link to="/" className="text-sm font-semibold text-violet-600 hover:text-violet-700">Back to login</Link>
                        <span className="text-sm font-medium text-slate-400">Step {step} of {formSteps.length}</span>
                    </div>

                    <div className="mb-8">
                        {/* Progress Bar */}
                        <div className="mb-4 flex gap-2">
                            {formSteps.map((s, index) => (
                                <div key={s.id} className={`h-1.5 flex-1 rounded-full ${index + 1 <= step ? "bg-violet-600" : "bg-slate-200"}`} />
                            ))}
                        </div>

                        <h1 ref={headingRef} tabIndex="-1" className="text-3xl font-bold tracking-tight text-slate-900">
                            {currentStepConfig.heading}
                        </h1>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            {currentStepConfig.subheading}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="motion-safe:animate-[account-step-in_220ms_ease-out]">
                            {/* Dynamically render the current step */}
                            <ActiveComponent {...stepProps} />
                        </div>

                        {submitError && (
                            <div role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                                {submitError}
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex justify-between gap-3 pt-2">
                            <Button type="button" variant="outline" disabled={step === 1 || isSubmitting} leftIcon={<ArrowLeft size={17} />} onClick={handleBack}>
                                Back
                            </Button>

                            {step < formSteps.length ? (
                                <Button type="button" rightIcon={<ArrowRight size={17} />} onClick={handleNext}>
                                    Next
                                </Button>
                            ) : (
                                <Button type="submit" loading={isSubmitting} loadingText="Creating account..." rightIcon={<Check size={17} />}>
                                    Finish
                                </Button>
                            )}
                        </div>
                    </form>
                </section>
            </div>
        </main>
    );
};

export default RegistrationPage;