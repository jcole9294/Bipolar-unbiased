export default function CrisisBanner() {
  return (
    <div className="bg-red-50 border-b border-crisis py-2.5 text-center text-sm">
      If you&apos;re in crisis, call or text{" "}
      <a href="tel:988" className="text-crisis font-semibold hover:underline">
        988
      </a>{" "}
      (Suicide &amp; Crisis Lifeline) or text HOME to{" "}
      <a href="sms:741741" className="text-crisis font-semibold hover:underline">
        741741
      </a>{" "}
      (Crisis Text Line)
    </div>
  );
}
