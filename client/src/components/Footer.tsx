export default function Footer() {
  return (
    <footer className="mt-8 text-center text-muted-foreground text-sm">
      <p>
        This is an AI-powered tool. Information provided should not replace professional medical advice.
      </p>
      <p className="mt-1">
        © {new Date().getFullYear()} MediScan AI Assistant. All rights reserved.
      </p>
    </footer>
  );
}
