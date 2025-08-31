export function useToast() {
  return {
    toast: ({ title, description }: { title: string; description?: string; variant?: string }) => {
      if (typeof window !== "undefined") {
        alert([title, description].filter(Boolean).join("\n"));
      }
    },
  };
}
