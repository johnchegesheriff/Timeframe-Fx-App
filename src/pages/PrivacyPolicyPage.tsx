import { Container } from '../components/ui/Container';
import { Shield } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="pt-24 pb-12 bg-gradient-to-r from-primary-900 to-primary-800 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-lg text-gray-200">
              How we collect, use, and protect your information
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-center mb-6">
                <Shield className="h-8 w-8 text-primary-600 mr-3" />
                <h2 className="text-2xl font-bold">TradeElite Privacy Policy</h2>
              </div>
              
              <div className="prose prose-blue max-w-none">
                <p className="text-gray-600">
                  Last Updated: June 1, 2025
                </p>
                
                <p className="mt-4">
                  TradeElite ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
                </p>
                
                <p>
                  Please read this Privacy Policy carefully. By accessing or using our services, you acknowledge that you have read, understood, and agree to be bound by all the terms outlined in this Privacy Policy.
                </p>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">1. Information We Collect</h3>
                
                <h4 className="text-lg font-medium mt-6 mb-2">Personal Information</h4>
                <p>
                  We may collect personal information that you voluntarily provide to us when you:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Register for an account</li>
                  <li>Subscribe to our newsletter</li>
                  <li>Request customer support</li>
                  <li>Participate in promotions or surveys</li>
                  <li>Use our trading tools and services</li>
                </ul>
                
                <p className="mt-4">
                  The personal information we collect may include:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Name, email address, and contact details</li>
                  <li>Account login credentials</li>
                  <li>Financial information (for payment processing)</li>
                  <li>Trading preferences and history</li>
                  <li>Communications with our support team</li>
                </ul>
                
                <h4 className="text-lg font-medium mt-6 mb-2">Automatically Collected Information</h4>
                <p>
                  When you access our website or services, we may automatically collect certain information, including:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>IP address and location data</li>
                  <li>Browser and device information</li>
                  <li>Operating system</li>
                  <li>Pages visited and features used</li>
                  <li>Time spent on pages</li>
                  <li>Referral sources</li>
                </ul>
                
                <h4 className="text-lg font-medium mt-6 mb-2">Cookies and Tracking Technologies</h4>
                <p>
                  We use cookies, web beacons, and similar tracking technologies to collect information about your browsing activities. These technologies help us analyze website traffic, customize content, and improve your experience.
                </p>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">2. How We Use Your Information</h3>
                
                <p>
                  We may use the information we collect for various purposes, including:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Providing, maintaining, and improving our services</li>
                  <li>Processing transactions and managing your account</li>
                  <li>Sending administrative information, updates, and marketing communications</li>
                  <li>Responding to your inquiries and providing customer support</li>
                  <li>Monitoring and analyzing usage patterns and trends</li>
                  <li>Protecting against fraud and unauthorized activities</li>
                  <li>Complying with legal obligations</li>
                </ul>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">3. Sharing Your Information</h3>
                
                <p>
                  We may share your information with:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li><strong>Service Providers:</strong> Third-party vendors who assist us in providing services (payment processors, analytics providers, customer support tools)</li>
                  <li><strong>Business Partners:</strong> Trusted partners who help us offer complementary services and features</li>
                  <li><strong>Legal Requirements:</strong> When required by law, court order, or government regulation</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                </ul>
                
                <p className="mt-4">
                  We do not sell your personal information to third parties.
                </p>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">4. Data Security</h3>
                
                <p>
                  We implement appropriate technical and organizational measures to protect your information from unauthorized access, loss, misuse, or alteration. These measures include encryption, access controls, and regular security assessments.
                </p>
                
                <p className="mt-4">
                  However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
                </p>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">5. Your Rights and Choices</h3>
                
                <p>
                  Depending on your location, you may have certain rights regarding your personal information:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Access and receive a copy of your information</li>
                  <li>Correct inaccurate or incomplete information</li>
                  <li>Request deletion of your information</li>
                  <li>Restrict or object to processing</li>
                  <li>Data portability</li>
                  <li>Withdraw consent</li>
                </ul>
                
                <p className="mt-4">
                  To exercise these rights, please contact us at privacy@tradeelite.com.
                </p>
                
                <h4 className="text-lg font-medium mt-6 mb-2">Marketing Communications</h4>
                <p>
                  You can opt out of receiving marketing communications by:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Clicking the "unsubscribe" link in our emails</li>
                  <li>Updating your preferences in your account settings</li>
                  <li>Contacting our support team</li>
                </ul>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">6. Retention of Information</h3>
                
                <p>
                  We retain your information for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. When your information is no longer needed, we will securely delete or anonymize it.
                </p>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">7. Children's Privacy</h3>
                
                <p>
                  Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
                </p>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">8. International Data Transfers</h3>
                
                <p>
                  Your information may be transferred to and processed in countries other than your country of residence. These countries may have different data protection laws. We implement appropriate safeguards to ensure your information is protected in accordance with this Privacy Policy.
                </p>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">9. Changes to This Privacy Policy</h3>
                
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
                </p>
                
                <h3 className="text-xl font-semibold mt-8 mb-4">10. Contact Us</h3>
                
                <p>
                  If you have questions or concerns about this Privacy Policy or our privacy practices, please contact us at:
                </p>
                <p className="mt-2">
                  <strong>Email:</strong> privacy@tradeelite.com<br />
                  <strong>Address:</strong> 123 Trading Street, Suite 456, New York, NY 10001<br />
                  <strong>Phone:</strong> +1 (555) 123-4567
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}