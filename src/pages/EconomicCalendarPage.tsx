import { useState, useEffect } from 'react';
import { supabase, type EconomicEvent } from '../lib/supabase';
import { Container } from '../components/ui/Container';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Calendar, Filter, Clock, Info, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { formatDate } from '../lib/utils';

export default function EconomicCalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [impactFilter, setImpactFilter] = useState<Array<'low' | 'medium' | 'high'>>(['low', 'medium', 'high']);
  const [currencyFilter, setCurrencyFilter] = useState<string[]>([
    'USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'NZD'
  ]);
  
  const [events, setEvents] = useState<EconomicEvent[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('economic_events')
        .select('*')
        .order('date', { ascending: true })
        .order('time', { ascending: true });

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      console.error('Error fetching economic events:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const previousDay = () => {
    const prevDate = new Date(currentDate);
    prevDate.setDate(prevDate.getDate() - 1);
    setCurrentDate(prevDate);
  };
  
  const nextDay = () => {
    const nextDate = new Date(currentDate);
    nextDate.setDate(nextDate.getDate() + 1);
    setCurrentDate(nextDate);
  };
  
  const today = () => {
    setCurrentDate(new Date());
  };
  
  const toggleImpactFilter = (impact: 'low' | 'medium' | 'high') => {
    if (impactFilter.includes(impact)) {
      setImpactFilter(impactFilter.filter(i => i !== impact));
    } else {
      setImpactFilter([...impactFilter, impact]);
    }
  };
  
  const toggleCurrencyFilter = (currency: string) => {
    if (currencyFilter.includes(currency)) {
      setCurrencyFilter(currencyFilter.filter(c => c !== currency));
    } else {
      setCurrencyFilter([...currencyFilter, currency]);
    }
  };
  
  const currentDateStr = currentDate.toISOString().split('T')[0];
  
  const filteredEvents = events.filter(event => {
    const matchesDate = event.date === currentDateStr;
    const matchesImpact = impactFilter.includes(event.impact);
    const matchesCurrency = currencyFilter.includes(event.currency);
    
    return matchesDate && matchesImpact && matchesCurrency;
  });
  
  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'NZD'];

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p>Loading economic calendar...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="pt-24 pb-12 bg-gradient-to-r from-primary-900 to-primary-800 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Economic Calendar</h1>
            <p className="text-lg text-gray-200">
              Stay informed with upcoming economic events and market movers
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="mb-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-1">
                <Info className="h-6 w-6 text-primary-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium text-gray-900">Why Use an Economic Calendar?</h3>
                <p className="mt-2 text-gray-600">
                  The economic calendar is a crucial tool for traders that displays scheduled economic events, indicators, and announcements that can affect financial markets. Being aware of these events helps you plan your trades, manage risk, and understand potential market volatility.
                </p>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <CardTitle className="flex items-center">
                <Calendar className="mr-2" size={20} />
                Economic Events
              </CardTitle>
              
              <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={previousDay}
                >
                  <ArrowLeft size={16} />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={today}
                >
                  Today
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={nextDay}
                >
                  <ArrowRight size={16} />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold">{formatDate(currentDate)}</h3>
                  <p className="text-gray-500">All times in Eastern Time (ET)</p>
                </div>
                
                <div className="mt-4 sm:mt-0 flex items-center">
                  <span className="mr-2 text-sm text-gray-600">
                    <Filter size={16} className="inline mr-1" />
                    Filters:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => toggleImpactFilter('high')}
                      className={cn(
                        "px-2 py-1 text-xs rounded-full",
                        impactFilter.includes('high')
                          ? "bg-red-100 text-red-800"
                          : "bg-gray-100 text-gray-800"
                      )}
                    >
                      High Impact
                    </button>
                    <button
                      onClick={() => toggleImpactFilter('medium')}
                      className={cn(
                        "px-2 py-1 text-xs rounded-full",
                        impactFilter.includes('medium')
                          ? "bg-orange-100 text-orange-800"
                          : "bg-gray-100 text-gray-800"
                      )}
                    >
                      Medium Impact
                    </button>
                    <button
                      onClick={() => toggleImpactFilter('low')}
                      className={cn(
                        "px-2 py-1 text-xs rounded-full",
                        impactFilter.includes('low')
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      )}
                    >
                      Low Impact
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Currencies:</h4>
                <div className="flex flex-wrap gap-2">
                  {currencies.map(currency => (
                    <button
                      key={currency}
                      onClick={() => toggleCurrencyFilter(currency)}
                      className={cn(
                        "px-2 py-1 text-xs rounded-full",
                        currencyFilter.includes(currency)
                          ? "bg-primary-100 text-primary-800"
                          : "bg-gray-100 text-gray-800"
                      )}
                    >
                      {currency}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Currency</th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Impact</th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Previous</th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Forecast</th>
                      <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actual</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredEvents.length > 0 ? (
                      filteredEvents.map((event) => (
                        <tr key={event.id} className="hover:bg-gray-50">
                          <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-600 flex items-center">
                            <Clock size={14} className="mr-1 text-gray-400" />
                            {event.time}
                          </td>
                          <td className="px-3 py-4 whitespace-nowrap">
                            <span className="px-2 py-1 text-xs font-medium rounded bg-gray-100">
                              {event.currency}
                            </span>
                          </td>
                          <td className="px-3 py-4 whitespace-nowrap">
                            <span 
                              className={cn(
                                "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
                                event.impact === 'high' 
                                  ? "bg-red-100 text-red-800" 
                                  : event.impact === 'medium'
                                    ? "bg-orange-100 text-orange-800"
                                    : "bg-blue-100 text-blue-800"
                              )}
                            >
                              {event.impact.charAt(0).toUpperCase() + event.impact.slice(1)}
                            </span>
                          </td>
                          <td className="px-3 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {event.event}
                          </td>
                          <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-600">
                            {event.previous}
                          </td>
                          <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-600">
                            {event.forecast}
                          </td>
                          <td className="px-3 py-4 whitespace-nowrap text-sm">
                            {!event.actual || event.actual === 'Pending' ? (
                              <span className="text-gray-500">Pending</span>
                            ) : (
                              <span className="font-medium text-green-600">{event.actual}</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="px-3 py-8 text-center text-gray-500">
                          No economic events match your current filters for this date.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">How to Use This Calendar</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-800 mb-2">Understanding Event Impact</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-red-100 text-red-800 mr-2 mt-0.5">H</span>
                    <span><strong>High Impact:</strong> Events likely to cause significant market volatility. Consider adjusting your positions or avoiding trading during these announcements.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-orange-100 text-orange-800 mr-2 mt-0.5">M</span>
                    <span><strong>Medium Impact:</strong> Events that may cause moderate market movements. Be aware of these when trading affected currencies.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-blue-100 text-blue-800 mr-2 mt-0.5">L</span>
                    <span><strong>Low Impact:</strong> Events unlikely to cause significant market shifts but still worth monitoring.</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-2">Trading Strategies</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    <span><strong>Before the event:</strong> Reduce position sizes or close trades that might be affected by upcoming high-impact events.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    <span><strong>After the event:</strong> Look for trading opportunities based on market reactions to the news, especially when actual figures differ significantly from forecasts.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    <span><strong>Currency correlation:</strong> Remember that events affecting one currency can impact correlated pairs as well.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}