import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  LineChart, 
  BookOpen, 
  Calendar, 
  Users, 
  Shield, 
  Trophy, 
  TrendingUp,
  CheckCircle
} from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/Card';

interface TestimonialProps {
  content: string;
  author: string;
  position: string;
  company: string;
  image: string;
}

const Testimonial = ({ content, author, position, company, image }: TestimonialProps) => (
  <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
    <div className="mb-4 flex">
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
    <p className="mb-4 text-gray-600 italic">{content}</p>
    <div className="flex items-center">
      <img src={image} alt={author} className="h-10 w-10 rounded-full object-cover mr-4" />
      <div>
        <p className="font-medium text-gray-900">{author}</p>
        <p className="text-sm text-gray-500">
          {position}, {company}
        </p>
      </div>
    </div>
  </div>
);

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-950 to-primary-800 pt-32 pb-20 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')] bg-cover bg-center opacity-10"></div>
        </div>
        <Container className="relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              <span className="block">Master the Markets with</span>
              <span className="text-primary-300">Professional Tools</span>
            </h1>
            <p className="mb-8 text-lg text-gray-300 sm:text-xl">
              Elevate your trading with our comprehensive platform. Advanced analytics, personalized education, and professional tools to help you succeed in any market condition.
            </p>
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4 justify-center">
              <Link to="/register">
                <Button size="lg" variant="primary">
                  Start Trading Now
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:bg-opacity-10">
                  Explore Services
                </Button>
              </Link>
              <Link to="/courses">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:bg-opacity-10">
                  Browse Courses
                </Button>
              </Link>
            </div>
          </div>
        </Container>
        
        {/* Floating Stats */}
        <Container className="relative mt-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-white bg-opacity-10 backdrop-blur-sm p-6 text-center shadow-lg">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-700">
                <Trophy size={24} className="text-primary-200" />
              </div>
              <h3 className="mb-1 text-2xl font-bold">15,000+</h3>
              <p className="text-gray-300">Active Traders</p>
            </div>
            <div className="rounded-xl bg-white bg-opacity-10 backdrop-blur-sm p-6 text-center shadow-lg">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-700">
                <TrendingUp size={24} className="text-primary-200" />
              </div>
              <h3 className="mb-1 text-2xl font-bold">94%</h3>
              <p className="text-gray-300">Success Rate</p>
            </div>
            <div className="rounded-xl bg-white bg-opacity-10 backdrop-blur-sm p-6 text-center shadow-lg">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-700">
                <Shield size={24} className="text-primary-200" />
              </div>
              <h3 className="mb-1 text-2xl font-bold">$250M+</h3>
              <p className="text-gray-300">Monthly Trading Volume</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Trading Services</h2>
            <p className="mt-4 text-lg text-gray-600">
              Comprehensive tools and resources to support your trading journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
                  <BarChart3 size={28} className="text-primary-600" />
                </div>
                <CardTitle>Trading Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Advanced analytics and indicators to identify profitable trades with precision</p>
              </CardContent>
              <CardFooter className="justify-center">
                <Link to="/services">
                  <Button variant="outline" size="sm">Learn More</Button>
                </Link>
              </CardFooter>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
                  <BookOpen size={28} className="text-primary-600" />
                </div>
                <CardTitle>Education</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Comprehensive courses and resources from beginner to advanced trading strategies</p>
              </CardContent>
              <CardFooter className="justify-center">
                <Link to="/services">
                  <Button variant="outline" size="sm">Learn More</Button>
                </Link>
              </CardFooter>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
                  <LineChart size={28} className="text-primary-600" />
                </div>
                <CardTitle>Signal Service</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Real-time trading signals with detailed entry, exit, and risk management parameters</p>
              </CardContent>
              <CardFooter className="justify-center">
                <Link to="/services">
                  <Button variant="outline" size="sm">Learn More</Button>
                </Link>
              </CardFooter>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100">
                  <Users size={28} className="text-primary-600" />
                </div>
                <CardTitle>Mentorship</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">One-on-one guidance from professional traders to accelerate your learning</p>
              </CardContent>
              <CardFooter className="justify-center">
                <Link to="/services">
                  <Button variant="outline" size="sm">Learn More</Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-6">Tools That Set You Apart</h2>
              <p className="text-lg text-gray-600 mb-8">
                Our trading platform is designed to give you the edge in today's competitive markets. Powered by advanced technology and designed with the trader in mind.
              </p>
              
              <div className="space-y-4">
                <div className="flex">
                  <div className="mr-4 flex-shrink-0 mt-1">
                    <CheckCircle size={20} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Lot Size Calculator</h3>
                    <p className="mt-1 text-gray-600">Calculate optimal position sizes based on your risk tolerance and account size.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="mr-4 flex-shrink-0 mt-1">
                    <CheckCircle size={20} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Trading Journal</h3>
                    <p className="mt-1 text-gray-600">Track your trades, analyze performance, and identify patterns for improvement.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="mr-4 flex-shrink-0 mt-1">
                    <CheckCircle size={20} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Economic Calendar</h3>
                    <p className="mt-1 text-gray-600">Stay informed with real-time events that impact market movements.</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="mr-4 flex-shrink-0 mt-1">
                    <CheckCircle size={20} className="text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Broker Comparison</h3>
                    <p className="mt-1 text-gray-600">Find the perfect broker for your trading style and needs.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Link to="/lot-size-calculator">
                  <Button variant="primary">Try Our Tools</Button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/6771985/pexels-photo-6771985.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Trading platform visualization" 
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 rounded-lg bg-white p-6 shadow-lg md:bottom-8 md:left-8">
                <div className="flex items-center space-x-4">
                  <div className="rounded-full bg-success-100 p-3">
                    <TrendingUp size={24} className="text-success-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-600">Monthly Growth</p>
                    <p className="text-2xl font-bold text-success-600">+27.4%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Trusted by Traders Worldwide</h2>
            <p className="mt-4 text-lg text-gray-600">
              Don't just take our word for it. Here's what our community has to say.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Testimonial 
              content="TradeElite's tools have completely transformed my trading. The lot size calculator alone saved me from multiple risky positions."
              author="Michael Rodriguez"
              position="Forex Trader"
              company="Independent"
              image="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            />
            
            <Testimonial 
              content="The trading journal feature helped me identify my weaknesses and improve my win rate by 15% in just two months."
              author="Sarah Chen"
              position="Stock Trader"
              company="Alpine Capital"
              image="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            />
            
            <Testimonial 
              content="As a beginner, the educational resources and mentorship program were invaluable. Now I'm trading with confidence every day."
              author="James Wilson"
              position="Crypto Trader"
              company="Digital Assets Fund"
              image="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            />
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-800 py-16 text-white">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl">
              Ready to Elevate Your Trading?
            </h2>
            <p className="mb-8 text-lg text-gray-300">
              Join thousands of successful traders who have transformed their results with our platform.
            </p>
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4 justify-center">
              <Link to="/register">
                <Button size="lg" variant="primary" className="bg-white text-primary-800 hover:bg-gray-100">
                  Create Free Account
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:bg-opacity-10">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}