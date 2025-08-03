import { Truck, Package, RotateCw } from "lucide-react";

export default function ShippingPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-16">
      <header className="text-center mb-12">
        <Truck className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-4 text-4xl md:text-5xl font-bold font-headline">Shipping & Returns</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Everything you need to know about how we get our pawsome products to you.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Shipping Section */}
        <div className="bg-card p-8 rounded-lg shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <Package className="h-8 w-8 text-primary" />
            <h2 className="text-2xl font-bold font-headline">Shipping Policy</h2>
          </div>
          <div className="space-y-4 text-muted-foreground">
            <p>We're excited to get your order to you! We offer shipping across India.</p>
            <div>
              <h3 className="font-semibold text-foreground">Processing Time:</h3>
              <p>All orders are processed and dispatched from our warehouse within 1-2 business days.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Shipping Times & Costs:</h3>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li><strong>Standard Shipping (Metros):</strong> 2-4 business days. Free on orders over ₹499. ₹50 for orders below.</li>
                <li><strong>Standard Shipping (Other Cities):</strong> 4-7 business days. Free on orders over ₹499. ₹50 for orders below.</li>
                <li><strong>Cash on Delivery:</strong> Available for most pincodes with an additional fee of ₹40.</li>
              </ul>
            </div>
            <p>You will receive a shipment confirmation email with a tracking number once your order has been dispatched.</p>
          </div>
        </div>

        {/* Returns Section */}
        <div className="bg-card p-8 rounded-lg shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <RotateCw className="h-8 w-8 text-primary" />
            <h2 className="text-2xl font-bold font-headline">Return & Exchange Policy</h2>
          </div>
          <div className="space-y-4 text-muted-foreground">
            <p>We want you and your pet to be completely satisfied. If something isn't right, we're here to help.</p>
            <div>
              <h3 className="font-semibold text-foreground">10-Day Returns:</h3>
              <p>You can return most new, unopened items within 10 days of delivery for a full refund. You will be responsible for the return shipping costs.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Non-Returnable Items:</h3>
              <p>For health and safety reasons, we cannot accept returns for certain items, including:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Pet food, treats, and supplements.</li>
                <li>Grooming products.</li>
                <li>Personalized or custom items.</li>
              </ul>
            </div>
             <div>
              <h3 className="font-semibold text-foreground">How to Initiate a Return:</h3>
              <p>Please visit the 'My Orders' section in your account to initiate a return or contact our support team at <a href="mailto:hello@petpalindia.com" className="text-primary hover:underline">hello@petpalindia.com</a>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
