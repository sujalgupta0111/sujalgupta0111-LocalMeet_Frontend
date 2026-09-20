import { Toaster } from "sonner";

const ToasterProvider = ({ children }) => {
  return (
    <>
      <Toaster position="top-right" richColors closeButton />
      {children}
    </>
  );
};

export default ToasterProvider;