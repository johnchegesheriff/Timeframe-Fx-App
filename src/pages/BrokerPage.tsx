import { useState } from 'react';
import { Container } from '../components/ui/Container';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DollarSign, Info, Globe, Shield, Clock, HelpCircle, CheckCircle } from 'lucide-react';

interface Broker {
  id: string;
  name: string;
  logo: string;
  description: string;
  minDeposit: string;
  spread: string;
  commission: string;
  instruments: string;
  platforms: string[];
  regulation: string[];
  pros: string[];
  cons: string[];
  rating: number;
  link: string;
}

export default function BrokerPage() {
  const [brokerType, setBrokerType] = useState<'all' | 'forex' | 'stocks' | 'crypto'>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'minDeposit' | 'spread'>('rating');

  const brokers: Broker[] = [
    {
      id: '1',
      name: 'AlphaTrade FX',
      logo: 'https://images.pexels.com/photos/6802042/pexels-photo-6802042.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      description: 'A global leader in forex and CFD trading, offering competitive spreads and advanced trading tools.',
      minDeposit: '$100',
      spread: 'From 0.8 pips',
      commission: '$0',
      instruments: 'Forex, Commodities, Indices, Stocks',
      platforms: ['MT4', 'MT5', 'WebTrader', 'Mobile App'],
      regulation: ['FCA', 'ASIC', 'CySEC'],
      pros: [
        'Low spreads on major pairs',
        'Fast execution speeds',
        'Advanced research tools',
        'Comprehensive educational resources'
      ],
      cons: [
        'Limited cryptocurrency offerings',
        'Higher spreads during volatile markets'
      ],
      rating: 4.8,
      link: 'https://example.com/alphatrade'
    },
    {
      id: '2',
      name: 'Global Markets',
      logo: 'https://images.pexels.com/photos/6347729/pexels-photo-6347729.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      description: 'Trading platform with a focus on global markets and professional trading solutions.',
      minDeposit: '$200',
      spread: 'From 1.2 pips',
      commission: '$0',
      instruments: 'Forex, Commodities, Indices, ETFs',
      platforms: ['MT4', 'Proprietary Platform', 'Mobile App'],
      regulation: ['FCA', 'FINMA', 'BaFin'],
      pros: [
        'Excellent customer support',
        'Multi-language support',
        'Advanced charting package',
        'Negative balance protection'
      ],
      cons: [
        'Higher minimum deposit',
        'Limited US client acceptance'
      ],
      rating: 4.6,
      link: 'https://example.com/globalmarkets'
    },
    {
      id: '3',
      name: 'TradeCrypto Pro',
      logo: 'https://images.pexels.com/photos/6780789/pexels-photo-6780789.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      description: 'Specialized in cryptocurrency trading with extensive altcoin offerings and low fees.',
      minDeposit: '$50',
      spread: 'From 0.1%',
      commission: '0.25%',
      instruments: 'Cryptocurrencies, Crypto derivatives, Tokens',
      platforms: ['WebTrader', 'Mobile App', 'API Trading'],
      regulation: ['FinCEN', 'FCA'],
      pros: [
        'Extensive cryptocurrency selection',
        'Low transaction fees',
        'Advanced security features',
        'High liquidity pools'
      ],
      cons: [
        'Limited traditional asset classes',
        'Complex interface for beginners'
      ],
      rating: 4.5,
      link: 'https://example.com/tradecrypto'
    },
    {
      id: '4',
      name: 'StockTraders',
      logo: 'https://images.pexels.com/photos/7567444/pexels-photo-7567444.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      description: 'Focus on stock trading with access to global exchanges and advanced research tools.',
      minDeposit: '$500',
      spread: 'N/A',
      commission: '$0.005 per share',
      instruments: 'Stocks, ETFs, Options, Bonds',
      platforms: ['Proprietary Platform', 'WebTrader', 'Mobile App'],
      regulation: ['SEC', 'FINRA', 'SIPC'],
      pros: [
        'Extensive research resources',
        'Access to IPOs',
        'Fractional shares available',
        'Advanced screeners'
      ],
      cons: [
        'Higher minimum deposit',
        'Limited forex offerings'
      ],
      rating: 4.7,
      link: 'https://example.com/stocktraders'
    }
  ];

  const filteredBrokers = brokers.filter(broker => {
    if (brokerType === 'all') return true;
    if (brokerType === 'forex' && broker.instruments.includes('Forex')) return true;
    if (brokerType === 'stocks' && broker.instruments.includes('Stocks')) return true;
    if (brokerType === 'crypto' && broker.instruments.includes('Crypto')) return true;
    return false;
  });

  const sortedBrokers = [...filteredBrokers].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'minDeposit') {
      const aDeposit = parseInt(a.minDeposit.replace(/[^0-9]/g, ''));
      const bDeposit = parseInt(b.minDeposit.replace(/[^0-9]/g, ''));
      return aDeposit - bDeposit;
    }
    return 0;
  });

  return (
    <>
      <section className="pt-24 pb-12 bg-gradient-to-r from-primary-900 to-primary-800 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Recommended Brokers</h1>
            <p className="text-lg text-gray-200">
              Compare top trading brokers to find the perfect match for your trading style
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="mb-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold mb-4">How to Choose the Right Broker</h2>
            <p className="text-gray-600 mb-4">
              Selecting the right broker is crucial for your trading success. Here are the key factors to consider:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
              <div className="flex">
                <div className="mr-3 flex-shrink-0">
                  <DollarSign className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Costs & Fees</h3>
                  <p className="mt-1 text-sm text-gray-600">Compare spreads, commissions, and other fees that impact your trading profitability.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="mr-3 flex-shrink-0">
                  <Shield className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Regulation & Security</h3>
                  <p className="mt-1 text-sm text-gray-600">Ensure your broker is properly regulated and implements strong security measures.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="mr-3 flex-shrink-0">
                  <Globe className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Trading Platforms</h3>
                  <p className="mt-1 text-sm text-gray-600">Look for reliable, feature-rich platforms that match your trading style.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="mr-3 flex-shrink-0">
                  <Info className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Instruments Offered</h3>
                  <p className="mt-1 text-sm text-gray-600">Check if the broker offers all the markets and instruments you want to trade.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="mr-3 flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Execution Speed</h3>
                  <p className="mt-1 text-sm text-gray-600">Fast and reliable execution is crucial, especially for short-term traders.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="mr-3 flex-shrink-0">
                  <HelpCircle className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Customer Support</h3>
                  <p className="mt-1 text-sm text-gray-600">Responsive support can be essential when you encounter issues.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
              <div className="mb-4 sm:mb-0">
                <h2 className="text-2xl font-bold">Broker Comparison</h2>
                <p className="text-gray-600">Find the perfect broker for your trading needs</p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <div>
                  <select
                    value={brokerType}
                    onChange={(e) => setBrokerType(e.target.value as any)}
                    className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="all">All Brokers</option>
                    <option value="forex">Forex Brokers</option>
                    <option value="stocks">Stock Brokers</option>
                    <option value="crypto">Crypto Brokers</option>
                  </select>
                </div>
                
                <div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="rating">Sort by Rating</option>
                    <option value="minDeposit">Sort by Min Deposit</option>
                  </select>
                </div>
              </div>
            </div>

            {sortedBrokers.map((broker) => (
              <Card key={broker.id} className="mb-6 overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-5 lg:grid-cols-8">
                  {/* Broker Logo & Basic Info - 2 cols on lg */}
                  <div className="md:col-span-1 lg:col-span-2 p-6 flex flex-col justify-between">
                    <div>
                      <img 
                        src={broker.logo} 
                        alt={`${broker.name} logo`} 
                        className="h-12 mb-4 object-contain"
                      />
                      <h3 className="text-xl font-bold mb-2">{broker.name}</h3>
                      <div className="flex items-center mb-4">
                        {[...Array(5)].map((_, i) => (
                          <svg 
                            key={i}
                            className={`w-5 h-5 ${i < Math.floor(broker.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                            fill="currentColor" 
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                        <span className="ml-1 text-gray-600 text-sm">{broker.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <a href={broker.link} target="_blank" rel="noopener noreferrer">
                        <Button variant="primary" className="w-full">Visit Broker</Button>
                      </a>
                    </div>
                  </div>
                  
                  {/* Key Details - 2 cols on lg */}
                  <div className="md:col-span-2 lg:col-span-2 p-6 border-t md:border-t-0 md:border-l border-gray-200 bg-gray-50">
                    <h4 className="font-medium text-gray-900 mb-3">Key Details</h4>
                    <ul className="space-y-2">
                      <li className="flex justify-between text-sm">
                        <span className="text-gray-600">Min Deposit:</span>
                        <span className="font-medium">{broker.minDeposit}</span>
                      </li>
                      <li className="flex justify-between text-sm">
                        <span className="text-gray-600">Spread:</span>
                        <span className="font-medium">{broker.spread}</span>
                      </li>
                      <li className="flex justify-between text-sm">
                        <span className="text-gray-600">Commission:</span>
                        <span className="font-medium">{broker.commission}</span>
                      </li>
                      <li className="flex justify-between text-sm">
                        <span className="text-gray-600">Instruments:</span>
                        <span className="font-medium">{broker.instruments}</span>
                      </li>
                    </ul>
                  </div>
                  
                  {/* Pros & Cons - 2 cols on lg */}
                  <div className="md:col-span-2 lg:col-span-2 p-6 border-t md:border-t-0 md:border-l border-gray-200">
                    <div className="mb-4">
                      <h4 className="font-medium text-green-700 mb-2">Pros</h4>
                      <ul className="space-y-1">
                        {broker.pros.map((pro, index) => (
                          <li key={index} className="flex text-sm">
                            <CheckCircle size={16} className="text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                            <span>{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-red-700 mb-2">Cons</h4>
                      <ul className="space-y-1">
                        {broker.cons.map((con, index) => (
                          <li key={index} className="flex text-sm">
                            <span className="text-red-500 mr-2">•</span>
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  {/* Regulation & Platforms - 2 cols on lg */}
                  <div className="md:col-span-5 lg:col-span-2 p-6 border-t lg:border-l border-gray-200">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Regulation</h4>
                        <div className="flex flex-wrap gap-2">
                          {broker.regulation.map((reg, index) => (
                            <span 
                              key={index}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {reg}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Platforms</h4>
                        <div className="flex flex-wrap gap-2">
                          {broker.platforms.map((platform, index) => (
                            <span 
                              key={index}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                            >
                              {platform}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-gray-600">
                      {broker.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="bg-primary-50 rounded-lg p-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 pt-1">
                <Info className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary-800">Affiliate Disclosure</h3>
                <p className="mt-2 text-gray-600">
                  Some of the links on this page are affiliate links. This means if you sign up through these links, we may earn a commission at no additional cost to you. We only recommend brokers that we've thoroughly evaluated and believe provide significant value to traders.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}