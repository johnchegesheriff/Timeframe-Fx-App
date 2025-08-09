import { useState } from 'react';
import { Container } from '../components/ui/Container';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export default function FaqPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});

  const toggleItem = (index: number) => {
    setOpenItems((prevOpenItems) => ({
      ...prevOpenItems,
      [index]: !prevOpenItems[index],
    }));
  };

  const faqItems: FaqItem[] = [
    {
      question: "What is TradeElite?",
      answer: "TradeElite is a comprehensive trading platform that provides tools, education, and resources for traders of all levels. We offer trading analytics, lot size calculators, trading journals, educational content, and more to help you improve your trading performance and achieve your financial goals.",
      category: "general"
    },
    {
      question: "Is TradeElite suitable for beginners?",
      answer: "Yes, TradeElite is designed for traders of all experience levels. We offer comprehensive educational resources, beginner-friendly tools, and clear guides to help new traders understand the markets and develop effective trading strategies. Our mentorship program is also particularly helpful for beginners.",
      category: "general"
    },
    {
      question: "What markets can I trade with TradeElite?",
      answer: "TradeElite supports multiple markets including forex, stocks, cryptocurrencies, commodities, and indices. Our tools and resources are adaptable to different market conditions and trading styles.",
      category: "general"
    },
    {
      question: "How do I use the Lot Size Calculator?",
      answer: "Our Lot Size Calculator helps you determine the appropriate position size based on your risk management parameters. Simply enter your account size, risk percentage (typically 1-2%), entry price, and stop loss level. The calculator will determine the optimal lot size to ensure you're risking the correct amount of your account on each trade.",
      category: "tools"
    },
    {
      question: "How does the Trading Journal work?",
      answer: "The Trading Journal allows you to log and track all your trades in one place. You can record entry and exit prices, trade direction, lot size, profit/loss, and add notes about your strategy. The journal also provides analytics to help you identify patterns in your trading, understand your strengths and weaknesses, and improve your overall performance.",
      category: "tools"
    },
    {
      question: "How often is the Economic Calendar updated?",
      answer: "Our Economic Calendar is updated in real-time to provide the latest information on financial events and announcements that may impact the markets. It includes details on the expected impact level, previous figures, forecasts, and actual results once they're released.",
      category: "tools"
    },
    {
      question: "How do I choose a broker?",
      answer: "Selecting the right broker depends on your specific trading needs, account size, and preferred markets. Our Broker Comparison tool helps you compare important factors like regulation, trading costs, available markets, platform features, customer support, and account types. We recommend considering regulated brokers with transparent fee structures and reliable execution.",
      category: "brokers"
    },
    {
      question: "Are the broker recommendations biased?",
      answer: "We strive to provide objective broker information based on multiple criteria that matter to traders. While we may have affiliate relationships with some brokers, our recommendations are based on thorough research and genuine quality assessment. We clearly disclose when links are affiliate links.",
      category: "brokers"
    },
    {
      question: "What payment methods are accepted?",
      answer: "TradeElite accepts various payment methods including credit/debit cards, PayPal, bank transfers, and select cryptocurrencies. The available payment options may vary depending on your location and the specific service you're purchasing.",
      category: "billing"
    },
    {
      question: "Can I cancel my subscription?",
      answer: "Yes, you can cancel your subscription at any time from your account settings. If you cancel before your billing cycle ends, you'll still have access to the subscribed features until the end of the current billing period. We don't offer prorated refunds for partial months.",
      category: "billing"
    },
    {
      question: "Is my personal information secure?",
      answer: "We take data security very seriously. TradeElite uses industry-standard encryption and security practices to protect your personal information. We don't sell your data to third parties and only collect information necessary to provide our services. For more details, please review our Privacy Policy.",
      category: "security"
    },
    {
      question: "Do you offer trading signals?",
      answer: "Yes, we offer a premium trading signal service with detailed entry, exit, and risk management parameters. Our signals are generated through a combination of expert analysis and algorithmic systems, and are delivered via email, SMS, or directly within our platform. Performance statistics for our signals are transparently published on our website.",
      category: "services"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'general', name: 'General' },
    { id: 'tools', name: 'Trading Tools' },
    { id: 'brokers', name: 'Brokers' },
    { id: 'billing', name: 'Billing & Payments' },
    { id: 'security', name: 'Security' },
    { id: 'services', name: 'Services' }
  ];

  const filteredFaqs = faqItems.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <section className="pt-24 pb-12 bg-gradient-to-r from-primary-900 to-primary-800 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-lg text-gray-200 mb-8">
              Find answers to the most common questions about TradeElite
            </p>
            
            <div className="relative max-w-xl mx-auto">
              <div className="absolute inset-y-0 left-3 flex items-center">
                <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                placeholder="Search for questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full rounded-full border-0 py-3 pl-10 pr-4 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Categories */}
            <div className="lg:w-1/4">
              <div className="bg-gray-50 rounded-lg p-4 sticky top-24">
                <h3 className="text-lg font-semibold mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={cn(
                        "block w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors",
                        selectedCategory === category.id
                          ? "bg-primary-100 text-primary-800"
                          : "hover:bg-gray-100 text-gray-700"
                      )}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* FAQ Items */}
            <div className="lg:w-3/4">
              <div className="space-y-4">
                {filteredFaqs.length > 0 ? (
                  filteredFaqs.map((item, index) => (
                    <div 
                      key={index} 
                      className="border border-gray-200 rounded-lg overflow-hidden bg-white transition-all duration-200"
                    >
                      <button
                        className="flex w-full items-center justify-between px-6 py-4 text-left"
                        onClick={() => toggleItem(index)}
                      >
                        <span className="text-lg font-medium">{item.question}</span>
                        <span>
                          {openItems[index] ? (
                            <ChevronUp className="h-5 w-5 text-gray-500" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-500" />
                          )}
                        </span>
                      </button>
                      
                      <div 
                        className={cn(
                          "px-6 transition-all duration-200 overflow-hidden",
                          openItems[index] ? "max-h-96 pb-6" : "max-h-0"
                        )}
                      >
                        <p className="text-gray-600">{item.answer}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-xl text-gray-600 mb-4">No results found</p>
                    <p className="text-gray-500 mb-6">
                      We couldn't find any FAQs matching your search criteria.
                    </p>
                    <Button onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}>
                      Reset Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-16 bg-primary-50 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-primary-800 mb-3">Still have questions?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              If you couldn't find the answer to your question, our support team is here to help. Reach out to us anytime.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button variant="primary">Contact Support</Button>
              <Button variant="outline">Visit Help Center</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}