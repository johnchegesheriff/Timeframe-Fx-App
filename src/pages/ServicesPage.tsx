import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/Card';
import { BarChart3, BookOpen, LineChart, Users, CheckCircle, Clock, Zap, Globe, Shield, LifeBuoy } from 'lucide-react';

export default function ServicesPage() {
  const { isAuthenticated } = useAuth();

  const handlePlanSelection = (planName: string) => {
    if (!isAuthenticated) {
      // Redirect to login with plan information
      window.location.href = `/login?plan=${encodeURIComponent(planName)}`;
    } else {
      // Handle subscription logic for authenticated users
      alert(`Redirecting to payment for ${planName} plan...`);
    }
  };

  return (
    <>
      <section className="pt-24 pb-12 bg-gradient-to-r from-primary-900 to-primary-800 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Our Trading Services</h1>
            <p className="text-lg text-gray-200">
              Professional tools and resources to elevate your trading performance
            </p>
          </div>
        </Container>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Comprehensive Trading Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our suite of services is designed to support traders at every stage of their journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="flex flex-col justify-between">
              <CardHeader>
                <div className="rounded-full bg-primary-100 p-3 w-14 h-14 flex items-center justify-center mb-4">
                  <BarChart3 size={28} className="text-primary-600" />
                </div>
                <CardTitle>Trading Tools</CardTitle>
                <CardDescription>Powerful analytics for precision trading</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Advanced chart analysis</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Custom indicators & oscillators</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Risk management calculators</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Pattern recognition algorithms</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link to="/lot-size-calculator" className="w-full">
                  <Button variant="outline" className="w-full">Try Our Tools</Button>
                </Link>
              </CardFooter>
            </Card>

            <Card className="flex flex-col justify-between">
              <CardHeader>
                <div className="rounded-full bg-primary-100 p-3 w-14 h-14 flex items-center justify-center mb-4">
                  <Users size={28} className="text-primary-600" />
                </div>
                <CardTitle>Courses & Education</CardTitle>
                <CardDescription>Comprehensive learning platform</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Structured video courses</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Progress tracking & certificates</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Interactive quizzes & assignments</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Expert instructor support</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Link to="/courses" className="w-full">
                  <Button variant="outline" className="w-full">Browse Courses</Button>
                </Link>
              </CardFooter>
            </Card>

            <Card className="flex flex-col justify-between">
              <CardHeader>
                <div className="rounded-full bg-primary-100 p-3 w-14 h-14 flex items-center justify-center mb-4">
                  <LineChart size={28} className="text-primary-600" />
                </div>
                <CardTitle>Signal Service</CardTitle>
                <CardDescription>Real-time trading opportunities</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Expert-curated trading signals</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Detailed entry & exit points</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Risk management guidance</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Multiple timeframe coverage</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Subscribe</Button>
              </CardFooter>
            </Card>

            <Card className="flex flex-col justify-between">
              <CardHeader>
                <div className="rounded-full bg-primary-100 p-3 w-14 h-14 flex items-center justify-center mb-4">
                  <Users size={28} className="text-primary-600" />
                </div>
                <CardTitle>Mentorship</CardTitle>
                <CardDescription>One-on-one professional guidance</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Personalized coaching sessions</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Trading plan development</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Performance reviews</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Accountability & support</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Get Matched</Button>
              </CardFooter>
            </Card>
          </div>
        </Container>
      </section>

      {/* Tools & Features Highlight */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Tools & Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Powerful trading tools designed to give you an edge in the markets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="rounded-full bg-primary-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
                <BarChart3 size={24} className="text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lot Size Calculator</h3>
              <p className="text-gray-600 mb-4">
                Calculate optimal position sizes based on your account size and risk parameters.
              </p>
              <Link to="/lot-size-calculator">
                <Button variant="outline" size="sm">Try Now</Button>
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="rounded-full bg-primary-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
                <LineChart size={24} className="text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Trading Journal</h3>
              <p className="text-gray-600 mb-4">
                Track your trades, analyze performance patterns, and improve your strategy.
              </p>
              <Link to="/trading-journal">
                <Button variant="outline" size="sm">Try Now</Button>
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="rounded-full bg-primary-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
                <Clock size={24} className="text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Economic Calendar</h3>
              <p className="text-gray-600 mb-4">
                Stay updated with market-moving events and economic releases.
              </p>
              <Link to="/economic-calendar">
                <Button variant="outline" size="sm">View Calendar</Button>
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="rounded-full bg-primary-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
                <Zap size={24} className="text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Signal Alerts</h3>
              <p className="text-gray-600 mb-4">
                Receive notifications for high-probability trading opportunities.
              </p>
              <Button variant="outline" size="sm">Subscribe</Button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="rounded-full bg-primary-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
                <Globe size={24} className="text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Market Analysis</h3>
              <p className="text-gray-600 mb-4">
                Expert market insights and technical analysis across major instruments.
              </p>
              <Link to="/blog">
                <Button variant="outline" size="sm">Read Analysis</Button>
              </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="rounded-full bg-primary-100 p-3 w-12 h-12 flex items-center justify-center mb-4">
                <Shield size={24} className="text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Broker Comparison</h3>
              <p className="text-gray-600 mb-4">
                Compare trading brokers by spreads, commissions, platforms, and more.
              </p>
              <Link to="/brokers">
                <Button variant="outline" size="sm">Compare</Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing Plans */}
      <section className="py-16">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Pricing Plans</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that best suits your trading needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle>Basic</CardTitle>
                <CardDescription>For casual and beginner traders</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$19</span>
                  <span className="text-gray-500 ml-2">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Essential trading tools</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Basic trading journal</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Access to educational articles</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Economic calendar</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => handlePlanSelection('Basic')}
                >
                  Get Started
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-2 border-primary-600 relative">
              <div className="absolute top-0 right-0 bg-primary-600 text-white text-xs font-bold uppercase py-1 px-3 rounded-bl-lg">
                Popular
              </div>
              <CardHeader>
                <CardTitle>Premium</CardTitle>
                <CardDescription>For active traders seeking an edge</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$49</span>
                  <span className="text-gray-500 ml-2">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>All Basic features</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Advanced trading tools</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Daily trading signals</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Full video course library</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Weekly market analysis</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full"
                  onClick={() => handlePlanSelection('Premium')}
                >
                  Get Started
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-2 border-gray-200">
              <CardHeader>
                <CardTitle>Elite</CardTitle>
                <CardDescription>For professional & serious traders</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$99</span>
                  <span className="text-gray-500 ml-2">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>All Premium features</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>1-on-1 monthly coaching</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Real-time trade alerts</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Private community access</span>
                  </li>
                  <li className="flex">
                    <CheckCircle size={18} className="text-success-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>Advanced strategy building</span>
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => handlePlanSelection('Elite')}
                >
                  Get Started
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="mt-8 text-center text-sm text-gray-500">
            All plans include a 7-day free trial. Cancel anytime.
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">What Our Traders Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Success stories from traders who have elevated their performance with our services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="h-5 w-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                      />
                    </svg>
                  ))}
                </div>
                <p className="italic text-gray-600 mb-6">
                  "The trading tools completely transformed my approach to risk management. The lot size calculator alone has saved me from multiple over-leveraged positions."
                </p>
                <div className="flex items-center">
                  <img 
                    src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    alt="James Wilson" 
                    className="h-10 w-10 rounded-full object-cover mr-3" 
                  />
                  <div>
                    <p className="font-medium">James Wilson</p>
                    <p className="text-sm text-gray-500">Forex Trader, 3 years</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="h-5 w-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                      />
                    </svg>
                  ))}
                </div>
                <p className="italic text-gray-600 mb-6">
                  "The educational resources here are outstanding. I went from a complete beginner to profitable trader in just 6 months following their structured learning path."
                </p>
                <div className="flex items-center">
                  <img 
                    src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    alt="Sarah Chen" 
                    className="h-10 w-10 rounded-full object-cover mr-3" 
                  />
                  <div>
                    <p className="font-medium">Sarah Chen</p>
                    <p className="text-sm text-gray-500">Stock Trader, 1 year</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="h-5 w-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                      />
                    </svg>
                  ))}
                </div>
                <p className="italic text-gray-600 mb-6">
                  "The mentorship program changed everything for me. Having a professional trader review my strategies and provide personalized feedback was invaluable."
                </p>
                <div className="flex items-center">
                  <img 
                    src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                    alt="Michael Torres" 
                    className="h-10 w-10 rounded-full object-cover mr-3" 
                  />
                  <div>
                    <p className="font-medium">Michael Torres</p>
                    <p className="text-sm text-gray-500">Crypto Trader, 2 years</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary-800 text-white">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Trading?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of traders who have improved their performance with our professional tools and resources.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button 
                size="lg" 
                className="bg-white text-primary-800 hover:bg-gray-100"
                onClick={() => handlePlanSelection('Premium')}
              >
                Start Free Trial
              </Button>
              <Link to="/lot-size-calculator">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:bg-opacity-10">
                  Try Our Tools
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">
              Find quick answers to common questions about our services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center">
                <LifeBuoy size={18} className="text-primary-600 mr-2" />
                How do I get started?
              </h3>
              <p className="text-gray-600">
                Simply register for an account, choose your preferred plan, and you'll gain immediate access to our trading tools and resources.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center">
                <LifeBuoy size={18} className="text-primary-600 mr-2" />
                Is there a free trial?
              </h3>
              <p className="text-gray-600">
                Yes, we offer a 7-day free trial on all our plans so you can test our services before committing.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center">
                <LifeBuoy size={18} className="text-primary-600 mr-2" />
                Can I cancel my subscription?
              </h3>
              <p className="text-gray-600">
                Absolutely. You can cancel your subscription at any time without any cancellation fees.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center">
                <LifeBuoy size={18} className="text-primary-600 mr-2" />
                Do you guarantee results?
              </h3>
              <p className="text-gray-600">
                While we provide professional tools and education, trading involves risk and we cannot guarantee specific returns. Success depends on many factors including market conditions and individual discipline.
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link to="/faq">
              <Button variant="outline">View All FAQs</Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}