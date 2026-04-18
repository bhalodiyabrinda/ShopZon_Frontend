import { useLocation } from "react-router-dom";

function CheckoutStepper() {
  const location = useLocation();

  const stepMap = {
    "/": 1,
    "/address": 2,
    "/payment": 3,
  };

  const currentStep = stepMap[location.pathname] || 1;

  const steps = ["Cart", "Address", "Payment"];

  return (
    <div className="w-full max-w-4xl mx-auto mt-6">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = currentStep >= stepNumber;

          return (
            <div
              key={index}
              className="flex-1 flex flex-col items-center relative "
            >
              {index !== steps.length - 1 && (
                <div
                  className={`absolute top-4 left-1/2 w-full h-0.5 ${
                    currentStep > stepNumber ? "bg-indigo-600" : "bg-gray-300"
                  }`}
                />
              )}

              <div
                className={`z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 
                ${
                  isActive
                    ? "bg-indigo-600 border-indigo-600 text-white"
                    : "bg-gray-200 border-gray-300 text-gray-400"
                }`}
              >
                {stepNumber}
              </div>

              <span
                className={`mt-2 text-sm ${
                  isActive ? "text-black" : "text-gray-400"
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CheckoutStepper;
