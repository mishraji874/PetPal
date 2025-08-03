import { ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <ShieldCheck className="mx-auto h-16 w-16 text-primary" />
          <h1 className="mt-4 text-4xl md:text-5xl font-bold font-headline">Privacy Policy</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Your privacy is important to us. Last updated: October 26, 2023
          </p>
        </header>

        <div className="space-y-8 text-muted-foreground prose prose-lg max-w-none">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Information We Collect</h2>
            <p>
              We collect information to provide better services to all our users. We collect information in the following ways:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>
                <strong>Information you give us.</strong> For example, when you create an account, we ask for personal information, like your name, email address, telephone number, or credit card.
              </li>
              <li>
                <strong>Information we get from your use of our services.</strong> We collect information about the services that you use and how you use them, like when you watch a video on YouTube, visit a website that uses our advertising services, or view and interact with our ads and content.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. How We Use Information We Collect</h2>
            <p>
              We use the information we collect from all of our services to provide, maintain, protect and improve them, to develop new ones, and to protect PetPal India and our users. We also use this information to offer you tailored content – like giving you more relevant search results and ads.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Information We Share</h2>
            <p>
              We do not share personal information with companies, organizations and individuals outside of PetPal India unless one of the following circumstances applies:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>
                <strong>With your consent.</strong> We will share personal information with companies, organizations or individuals outside of PetPal India when we have your consent to do so.
              </li>
              <li>
                <strong>For external processing.</strong> We provide personal information to our affiliates or other trusted businesses or persons to process it for us, based on our instructions and in compliance with our Privacy Policy and any other appropriate confidentiality and security measures.
              </li>
              <li>
                <strong>For legal reasons.</strong> We will share personal information with companies, organizations or individuals outside of PetPal India if we have a good-faith belief that access, use, preservation or disclosure of the information is reasonably necessary to meet any applicable law, regulation, legal process or enforceable governmental request.
              </li>
            </ul>
          </section>
          
           <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Security</h2>
            <p>
              We work hard to protect PetPal India and our users from unauthorized access to or unauthorized alteration, disclosure or destruction of information we hold. In particular: We encrypt many of our services using SSL. We review our information collection, storage and processing practices, including physical security measures, to guard against unauthorized access to systems.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
