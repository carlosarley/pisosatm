export default function KeystaticLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        /* Keystatic login button — más visible */
        [data-keystatic-login] a,
        [data-keystatic-login] button,
        div[class*="login"] a,
        div[class*="login"] button,
        main a[href*="github"],
        main button[type="submit"],
        #keystatic-app a[href*="github"],
        #keystatic-app button {
          background-color: #1a1a2e !important;
          color: #ffffff !important;
          font-size: 1.1rem !important;
          font-weight: 700 !important;
          padding: 14px 32px !important;
          border-radius: 8px !important;
          border: 2px solid #4f46e5 !important;
          box-shadow: 0 4px 16px rgba(79,70,229,0.4) !important;
          cursor: pointer !important;
          transition: all 0.2s !important;
        }
        #keystatic-app a[href*="github"]:hover,
        #keystatic-app button:hover,
        main a[href*="github"]:hover,
        main button[type="submit"]:hover {
          background-color: #4f46e5 !important;
          box-shadow: 0 6px 24px rgba(79,70,229,0.6) !important;
          transform: translateY(-1px) !important;
        }
      `}</style>
      {children}
    </>
  )
}
