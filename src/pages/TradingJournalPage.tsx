import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase, type Trade } from '../lib/supabase';
import { Container } from '../components/ui/Container';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { 
  Plus, 
  Edit, 
  Trash2, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Calendar,
  BarChart3,
  PieChart,
  Target,
  Activity,
  Filter,
  Download,
  Search
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { formatCurrency, formatDate } from '../lib/utils';

interface TradeFormData {
  date: string;
  time: string;
  pair: string;
  direction: 'buy' | 'sell';
  entry_price: string;
  exit_price: string;
  stop_loss: string;
  take_profit: string;
  size: string;
  notes: string;
}

export default function TradingJournalPage() {
  const { isAuthenticated, user, loading: authLoading } = useAuth();

  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTrade, setEditingTrade] = useState<Trade | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDirection, setFilterDirection] = useState<'all' | 'buy' | 'sell'>('all');
  
  const [formData, setFormData] = useState<TradeFormData>({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    pair: 'EURUSD',
    direction: 'buy',
    entry_price: '',
    exit_price: '',
    stop_loss: '',
    take_profit: '',
    size: '',
    notes: ''
  });

  // Show loading while auth is being determined
  if (authLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return (
      <section className="py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Access Required</h1>
            <p className="text-lg text-gray-600 mb-8">
              Please log in to access your trading journal and track your performance.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Link to="/login">
                <Button variant="primary" className="w-full sm:w-auto">
                  Log In
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" className="w-full sm:w-auto">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  useEffect(() => {
    fetchTrades();
  }, []);

  const fetchTrades = async () => {
    try {
      const { data, error } = await supabase
        .from('trades')
        .select('*')
        .eq('user_id', user?.id)
        .order('date', { ascending: false })
        .order('time', { ascending: false });

      if (error) throw error;
      setTrades(data || []);
    } catch (error) {
      console.error('Error fetching trades:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculatePnL = (trade: Partial<TradeFormData>) => {
    const entry = parseFloat(trade.entry_price || '0');
    const exit = parseFloat(trade.exit_price || '0');
    const size = parseFloat(trade.size || '0');
    
    if (!entry || !exit || !size) return 0;
    
    const pipDifference = trade.direction === 'buy' 
      ? (exit - entry) * 10000 
      : (entry - exit) * 10000;
    
    return (pipDifference * size * 10) / 100; // Simplified calculation
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const pnl = calculatePnL(formData);
      const pips = Math.abs(parseFloat(formData.entry_price) - parseFloat(formData.exit_price || formData.entry_price)) * 10000;
      
      const tradeData = {
        ...formData,
        user_id: user?.id,
        entry_price: parseFloat(formData.entry_price),
        exit_price: formData.exit_price ? parseFloat(formData.exit_price) : null,
        stop_loss: formData.stop_loss ? parseFloat(formData.stop_loss) : null,
        take_profit: formData.take_profit ? parseFloat(formData.take_profit) : null,
        size: parseFloat(formData.size),
        pnl: formData.exit_price ? pnl : null,
        pips: formData.exit_price ? pips : null
      };

      if (editingTrade) {
        const { error } = await supabase
          .from('trades')
          .update(tradeData)
          .eq('id', editingTrade.id);
        
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('trades')
          .insert([tradeData]);
        
        if (error) throw error;
      }

      await fetchTrades();
      resetForm();
    } catch (error) {
      console.error('Error saving trade:', error);
    }
  };

  const handleEdit = (trade: Trade) => {
    setEditingTrade(trade);
    setFormData({
      date: trade.date,
      time: trade.time || '',
      pair: trade.pair,
      direction: trade.direction,
      entry_price: trade.entry_price.toString(),
      exit_price: trade.exit_price?.toString() || '',
      stop_loss: trade.stop_loss?.toString() || '',
      take_profit: trade.take_profit?.toString() || '',
      size: trade.size.toString(),
      notes: trade.notes || ''
    });
    setShowAddForm(true);
  };

  const handleDelete = async (tradeId: string) => {
    if (!confirm('Are you sure you want to delete this trade?')) return;
    
    try {
      const { error } = await supabase
        .from('trades')
        .delete()
        .eq('id', tradeId);
      
      if (error) throw error;
      await fetchTrades();
    } catch (error) {
      console.error('Error deleting trade:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      pair: 'EURUSD',
      direction: 'buy',
      entry_price: '',
      exit_price: '',
      stop_loss: '',
      take_profit: '',
      size: '',
      notes: ''
    });
    setShowAddForm(false);
    setEditingTrade(null);
  };

  const filteredTrades = trades.filter(trade => {
    const matchesSearch = trade.pair.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trade.notes?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDirection = filterDirection === 'all' || trade.direction === filterDirection;
    return matchesSearch && matchesDirection;
  });

  // Calculate statistics
  const totalTrades = trades.length;
  const winningTrades = trades.filter(t => t.pnl && t.pnl > 0).length;
  const losingTrades = trades.filter(t => t.pnl && t.pnl < 0).length;
  const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;
  const totalPnL = trades.reduce((sum, t) => sum + (t.pnl || 0), 0);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p>Loading trading journal...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="pt-24 pb-12 bg-gradient-to-r from-primary-900 to-primary-800 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Trading Journal</h1>
            <p className="text-lg text-gray-200">
              Track, analyze, and improve your trading performance
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          {/* Statistics Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="rounded-full bg-primary-100 p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <Activity size={24} className="text-primary-600" />
                </div>
                <div className="text-2xl font-bold text-primary-600">{totalTrades}</div>
                <div className="text-sm text-gray-600">Total Trades</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="rounded-full bg-success-100 p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <Target size={24} className="text-success-600" />
                </div>
                <div className="text-2xl font-bold text-success-600">{winRate.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Win Rate</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="rounded-full bg-warning-100 p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <TrendingUp size={24} className="text-warning-600" />
                </div>
                <div className="text-2xl font-bold text-warning-600">{winningTrades}</div>
                <div className="text-sm text-gray-600">Winning Trades</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="rounded-full bg-error-100 p-3 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                  <DollarSign size={24} className="text-error-600" />
                </div>
                <div className={`text-2xl font-bold ${totalPnL >= 0 ? 'text-success-600' : 'text-error-600'}`}>
                  {formatCurrency(totalPnL)}
                </div>
                <div className="text-sm text-gray-600">Total P&L</div>
              </CardContent>
            </Card>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search trades..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <select
                value={filterDirection}
                onChange={(e) => setFilterDirection(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Directions</option>
                <option value="buy">Buy Only</option>
                <option value="sell">Sell Only</option>
              </select>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download size={16} className="mr-2" />
                Export
              </Button>
              <Button onClick={() => setShowAddForm(true)}>
                <Plus size={16} className="mr-2" />
                Add Trade
              </Button>
            </div>
          </div>

          {/* Add/Edit Trade Form */}
          {showAddForm && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>{editingTrade ? 'Edit Trade' : 'Add New Trade'}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Input
                    label="Date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    required
                  />
                  
                  <Input
                    label="Time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                  />
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Currency Pair</label>
                    <select
                      value={formData.pair}
                      onChange={(e) => setFormData({...formData, pair: e.target.value})}
                      className="block w-full rounded-md border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-primary-500"
                      required
                    >
                      <option value="EURUSD">EUR/USD</option>
                      <option value="GBPUSD">GBP/USD</option>
                      <option value="USDJPY">USD/JPY</option>
                      <option value="AUDUSD">AUD/USD</option>
                      <option value="USDCAD">USD/CAD</option>
                      <option value="USDCHF">USD/CHF</option>
                      <option value="NZDUSD">NZD/USD</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Direction</label>
                    <select
                      value={formData.direction}
                      onChange={(e) => setFormData({...formData, direction: e.target.value as 'buy' | 'sell'})}
                      className="block w-full rounded-md border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-primary-500"
                      required
                    >
                      <option value="buy">Buy</option>
                      <option value="sell">Sell</option>
                    </select>
                  </div>
                  
                  <Input
                    label="Entry Price"
                    type="number"
                    step="0.00001"
                    value={formData.entry_price}
                    onChange={(e) => setFormData({...formData, entry_price: e.target.value})}
                    required
                  />
                  
                  <Input
                    label="Exit Price"
                    type="number"
                    step="0.00001"
                    value={formData.exit_price}
                    onChange={(e) => setFormData({...formData, exit_price: e.target.value})}
                  />
                  
                  <Input
                    label="Stop Loss"
                    type="number"
                    step="0.00001"
                    value={formData.stop_loss}
                    onChange={(e) => setFormData({...formData, stop_loss: e.target.value})}
                  />
                  
                  <Input
                    label="Take Profit"
                    type="number"
                    step="0.00001"
                    value={formData.take_profit}
                    onChange={(e) => setFormData({...formData, take_profit: e.target.value})}
                  />
                  
                  <Input
                    label="Position Size (lots)"
                    type="number"
                    step="0.01"
                    value={formData.size}
                    onChange={(e) => setFormData({...formData, size: e.target.value})}
                    required
                  />
                  
                  <div className="md:col-span-2 lg:col-span-3">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                      rows={3}
                      className="block w-full rounded-md border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-primary-500"
                      placeholder="Trade notes, strategy, market conditions..."
                    />
                  </div>
                  
                  <div className="md:col-span-2 lg:col-span-3 flex gap-2">
                    <Button type="submit">
                      {editingTrade ? 'Update Trade' : 'Add Trade'}
                    </Button>
                    <Button type="button" variant="outline" onClick={resetForm}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Trades Table */}
          <Card>
            <CardHeader>
              <CardTitle>Trade History</CardTitle>
            </CardHeader>
            <CardContent>
              {filteredTrades.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pair</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Direction</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Entry</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Exit</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">P&L</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredTrades.map((trade) => (
                        <tr key={trade.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatDate(trade.date)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {trade.pair}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              trade.direction === 'buy' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {trade.direction === 'buy' ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                              {trade.direction.toUpperCase()}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {trade.entry_price.toFixed(5)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {trade.exit_price ? trade.exit_price.toFixed(5) : '-'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {trade.size}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            {trade.pnl ? (
                              <span className={trade.pnl >= 0 ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                                {formatCurrency(trade.pnl)}
                              </span>
                            ) : (
                              <span className="text-gray-500">Open</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEdit(trade)}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => handleDelete(trade.id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <BarChart3 size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">No trades found</h3>
                  <p className="text-gray-600 mb-6">
                    Start tracking your trades to analyze your performance.
                  </p>
                  <Button onClick={() => setShowAddForm(true)}>
                    <Plus size={16} className="mr-2" />
                    Add Your First Trade
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </Container>
      </section>
    </>
  );
}