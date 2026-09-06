import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  closeRegisterDialog,
  openSignInDialog,
} from "../../store/slices/uiSlice";
import {
  registerSuccess,
  registerFailure,
  setLoading,
} from "../../store/slices/authSlice";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Alert, AlertDescription } from "../ui/alert";
import { AlertCircle, Loader, ChevronLeft, ChevronRight } from "lucide-react";
import { Progress } from "../ui/progress";
import { emailValidator } from "../../validations/emailValidator";
import {
  validatePassword,
  passwordMatcher,
} from "../../validations/passwordValidator";
import { mockAuthService } from "../../services/auth/mockAuthService";

const STEPS = {
  PERSONAL: 1,
  PASSWORD: 2,
  ADDRESS: 3,
};

const PasswordStrengthIndicator = ({ password }) => {
  const getStrength = () => {
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 25;
    return Math.min(strength, 100);
  };

  const getLabel = () => {
    const strength = getStrength();
    if (strength === 0) return "Weak";
    if (strength <= 25) return "Weak";
    if (strength <= 50) return "Fair";
    if (strength <= 75) return "Good";
    return "Strong";
  };

  const getColor = () => {
    const strength = getStrength();
    if (strength <= 25) return "bg-red-500";
    if (strength <= 50) return "bg-yellow-500";
    if (strength <= 75) return "bg-blue-500";
    return "bg-green-500";
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between">
        <span className="text-xs text-gray-600 dark:text-gray-400">
          Strength
        </span>
        <span className={`text-xs font-medium ${getColor()}`}>
          {getLabel()}
        </span>
      </div>
      <Progress value={getStrength()} className="h-2" />
    </div>
  );
};

export function RegisterDialog() {
  const dispatch = useDispatch();
  const showDialog = useSelector((state) => state.ui.showRegisterDialog);
  const loading = useSelector((state) => state.auth.loading);
  const error = useSelector((state) => state.auth.error);

  const [currentStep, setCurrentStep] = useState(STEPS.PERSONAL);
  const [fieldErrors, setFieldErrors] = useState({});

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: {
      houseNo: "",
      street: "",
      city: "",
      state: "",
      country: "India",
      pincode: "",
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("address_")) {
      const addressField = name.replace("address_", "");
      setFormData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [addressField]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateStep = (step) => {
    const errors = {};

    if (step === STEPS.PERSONAL) {
      if (!formData.firstName.trim()) {
        errors.firstName = "First name is required";
      } else if (formData.firstName.length > 100) {
        errors.firstName = "First name must not exceed 100 characters";
      }

      if (formData.lastName && formData.lastName.length > 100) {
        errors.lastName = "Last name must not exceed 100 characters";
      }

      if (!formData.username.trim()) {
        errors.username = "Username is required";
      } else if (
        formData.username.length < 3 ||
        formData.username.length > 100
      ) {
        errors.username = "Username must be between 3 and 100 characters";
      }

      if (!formData.email.trim()) {
        errors.email = "Email is required";
      } else if (!emailValidator(formData.email)) {
        errors.email = "Please enter a valid email";
      }
    } else if (step === STEPS.PASSWORD) {
      if (!formData.password) {
        errors.password = "Password is required";
      } else if (!validatePassword(formData.password)) {
        errors.password =
          "Password must be at least 8 characters with uppercase, lowercase, and number";
      }

      if (!formData.confirmPassword) {
        errors.confirmPassword = "Please confirm your password";
      } else if (!passwordMatcher(formData.password, formData.confirmPassword)) {
        errors.confirmPassword = "Passwords do not match";
      }
    } else if (step === STEPS.ADDRESS) {
      if (!formData.address.city) {
        errors.city = "City is required";
      }
      if (!formData.address.state) {
        errors.state = "State is required";
      }
      if (
        formData.address.pincode &&
        !/^\d{6}$/.test(formData.address.pincode)
      ) {
        errors.pincode = "Pincode must be exactly 6 digits";
      }
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(STEPS.ADDRESS)) {
      return;
    }

    dispatch(setLoading(true));

    try {
      const response = await mockAuthService.register({
        ...formData,
        confirmPassword: undefined,
      });

      mockAuthService.saveToken(response.data.token);
      dispatch(
        registerSuccess({
          user: response.data.user,
          token: response.data.token,
        })
      );

      dispatch(closeRegisterDialog());
      setFormData({
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        address: {
          houseNo: "",
          street: "",
          city: "",
          state: "",
          country: "India",
          pincode: "",
        },
      });
      setCurrentStep(STEPS.PERSONAL);
    } catch (err) {
      dispatch(registerFailure(err.message || "Registration failed"));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleOpenSignIn = () => {
    dispatch(closeRegisterDialog());
    dispatch(openSignInDialog());
  };

  const progressValue = (currentStep / 3) * 100;

  return (
    <Dialog
      open={showDialog}
      onOpenChange={(open) => {
        if (!open) dispatch(closeRegisterDialog());
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Account</DialogTitle>
          <DialogDescription>
            Step {currentStep} of 3 - {currentStep === STEPS.PERSONAL && "Personal Information"}
            {currentStep === STEPS.PASSWORD && "Password Setup"}
            {currentStep === STEPS.ADDRESS && "Address Information"}
          </DialogDescription>
        </DialogHeader>

        <Progress value={progressValue} className="h-2" />

        <form className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Step 1: Personal Information */}
          {currentStep === STEPS.PERSONAL && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  disabled={loading}
                  className={fieldErrors.firstName ? "border-red-500" : ""}
                />
                {fieldErrors.firstName && (
                  <p className="text-xs text-red-500">
                    {fieldErrors.firstName}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                  disabled={loading}
                  className={fieldErrors.lastName ? "border-red-500" : ""}
                />
                {fieldErrors.lastName && (
                  <p className="text-xs text-red-500">
                    {fieldErrors.lastName}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">Username *</Label>
                <Input
                  id="username"
                  name="username"
                  placeholder="johndoe"
                  value={formData.username}
                  onChange={handleChange}
                  disabled={loading}
                  className={fieldErrors.username ? "border-red-500" : ""}
                />
                {fieldErrors.username && (
                  <p className="text-xs text-red-500">
                    {fieldErrors.username}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  className={fieldErrors.email ? "border-red-500" : ""}
                />
                {fieldErrors.email && (
                  <p className="text-xs text-red-500">{fieldErrors.email}</p>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Password */}
          {currentStep === STEPS.PASSWORD && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  className={fieldErrors.password ? "border-red-500" : ""}
                />
                {formData.password && (
                  <PasswordStrengthIndicator password={formData.password} />
                )}
                {fieldErrors.password && (
                  <p className="text-xs text-red-500">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password *</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={loading}
                  className={
                    fieldErrors.confirmPassword ? "border-red-500" : ""
                  }
                />
                {fieldErrors.confirmPassword && (
                  <p className="text-xs text-red-500">
                    {fieldErrors.confirmPassword}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Address */}
          {currentStep === STEPS.ADDRESS && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="houseNo">House No.</Label>
                <Input
                  id="houseNo"
                  name="address_houseNo"
                  placeholder="123"
                  value={formData.address.houseNo}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="street">Street</Label>
                <Input
                  id="street"
                  name="address_street"
                  placeholder="Main Street"
                  value={formData.address.street}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  name="address_city"
                  placeholder="Chandausi"
                  value={formData.address.city}
                  onChange={handleChange}
                  disabled={loading}
                  className={fieldErrors.city ? "border-red-500" : ""}
                />
                {fieldErrors.city && (
                  <p className="text-xs text-red-500">{fieldErrors.city}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State *</Label>
                <Input
                  id="state"
                  name="address_state"
                  placeholder="Uttar Pradesh"
                  value={formData.address.state}
                  onChange={handleChange}
                  disabled={loading}
                  className={fieldErrors.state ? "border-red-500" : ""}
                />
                {fieldErrors.state && (
                  <p className="text-xs text-red-500">{fieldErrors.state}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="pincode">Pincode</Label>
                <Input
                  id="pincode"
                  name="address_pincode"
                  placeholder="000000"
                  value={formData.address.pincode}
                  onChange={handleChange}
                  disabled={loading}
                  className={fieldErrors.pincode ? "border-red-500" : ""}
                  maxLength="6"
                />
                {fieldErrors.pincode && (
                  <p className="text-xs text-red-500">
                    {fieldErrors.pincode}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-2 pt-4">
            {currentStep > STEPS.PERSONAL && (
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevStep}
                disabled={loading}
                className="flex-1"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            )}

            {currentStep < STEPS.ADDRESS && (
              <Button
                type="button"
                onClick={handleNextStep}
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            )}

            {currentStep === STEPS.ADDRESS && (
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                {loading ? (
                  <>
                    <Loader className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>
            )}
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{" "}
              <button
                type="button"
                onClick={handleOpenSignIn}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign In
              </button>
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default RegisterDialog;
