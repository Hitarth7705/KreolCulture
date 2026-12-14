import { useCallback, useState } from "react";

export default function useLoginPrompt() {
  const [isOpen, setIsOpen] = useState(false);

  const [prompt, setPrompt] = useState({
    title: "Join Our Community",
    message: "Sign in to access this feature.",
  });

  const openLoginPrompt = useCallback(
    (options = {}) => {
      setPrompt({
        title:
          options.title || "Join Our Community",

        message:
          options.message ||
          "Sign in to access this feature.",
      });

      setIsOpen(true);
    },
    []
  );

  const closeLoginPrompt = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    isOpen,
    prompt,
    openLoginPrompt,
    closeLoginPrompt,
  };
}