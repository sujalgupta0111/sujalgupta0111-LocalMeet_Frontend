export const validatePasswordInformation = (password) => {
    const checks = {
        minLength: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /\d/.test(password),
        specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };

    const score = Object.values(checks).filter(Boolean).length;
    let strengthDetails = null;

    // Fix: Added else if to prevent overwriting strengthDetails
    if (score <= 2) {
        strengthDetails = { score, label: "Weak", color: "bg-red-500", textColor: "text-red-600" };
    } else if (score <= 4) {
        strengthDetails = { score, label: "Medium", color: "bg-amber-500", textColor: "text-amber-600" };
    } else {
        strengthDetails = { score, label: "Strong", color: "bg-emerald-500", textColor: "text-emerald-600" };
    }

    return {
        checks,
        score,
        strengthDetails,
        isValid: score === Object.keys(checks).length,
    }

}

export const passwordMatcher = (password, newPassword) => {
    return password === newPassword;
};

