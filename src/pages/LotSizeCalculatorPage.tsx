import { useState } from 'react';
import { Container } from '../components/ui/Container';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { CalculatorIcon, HelpCircle, AlertCircle, DollarSign } from 'lucide-react';

export default function LotSizeCalculatorPage() {
  const [accountSize, setAccountSize] = useState<string>('10000');
  const [riskPercentage, setRiskPercentage] = useState<string>('2');
  const [entryPrice, setEntryPrice] = useState<string>('1.25000');
  const [stopLoss, setStopLoss] = useState<string>('1.24800');
  const [currency, setCurrency] = useState<string>('USD');
  const [lotSize, setLotSize] = useState<number | null>(null);
  const [riskAmount, setRiskAmount] = useState<number | null>(null);
  const [pipValue, setPipValue] = useState<number | null>(null);
  const [pips, setPips] = useState<number | null>(null);

  const calculateLotSize = () => {
    const accountSizeNum = parseFloat(accountSize);
    const riskPercentageNum = parseFloat(riskPercentage);
    const entryPriceNum = parseFloat(entryPrice);
    const stopLossNum = parseFloat(stopLoss);

    if (
      isNaN(accountSizeNum) ||
      isNaN(riskPercentageNum) ||
      isNaN(entryPriceNum) ||
      isNaN(stopLossNum)
    ) {
      return;
    }

    // Calculate risk amount in account currency
    const riskAmountCalc = (accountSizeNum * riskPercentageNum) / 100;
    
    // Calculate pip difference (absolute value)
    const pipDifference = Math.abs(
      Math.round((entryPriceNum - stopLossNum) * 10000) / 10
    );
    
    // For simplicity assuming standard lot (100,000 units) pip value is $10
    // Actual calculation would depend on the currency pair and account currency
    const standardLotPipValue = 10;
    
    // Calculate lot size
    const lotSizeCalc = riskAmountCalc / (pipDifference * standardLotPipValue);
    
    setRiskAmount(riskAmountCalc);
    setPips(pipDifference);
    setPipValue(standardLotPipValue);
    setLotSize(parseFloat(lotSizeCalc.toFixed(2)));
  };

  return (
    <>
      <section className="pt-24 pb-12 bg-gradient-to-r from-primary-900 to-primary-800 text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Lot Size Calculator</h1>
            <p className="text-lg text-gray-200">
              Calculate the optimal position size based on your risk management parameters
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CalculatorIcon className="mr-2" size={20} />
                  Position Size Calculator
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-medium mb-4">Account Parameters</h3>
                    <div className="space-y-4">
                      <Input
                        label="Account Size"
                        type="number"
                        value={accountSize}
                        onChange={(e) => setAccountSize(e.target.value)}
                        placeholder="10000"
                      />
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Account Currency
                        </label>
                        <select
                          value={currency}
                          onChange={(e) => setCurrency(e.target.value)}
                          className="block w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-primary-500 sm:text-sm"
                        >
                          <option value="USD">USD</option>
                          <option value="EUR">EUR</option>
                          <option value="GBP">GBP</option>
                          <option value="JPY">JPY</option>
                          <option value="AUD">AUD</option>
                          <option value="CAD">CAD</option>
                        </select>
                      </div>
                      
                      <Input
                        label="Risk Percentage"
                        type="number"
                        value={riskPercentage}
                        onChange={(e) => setRiskPercentage(e.target.value)}
                        placeholder="2"
                      />
                      
                      <div className="bg-blue-50 p-4 rounded-md">
                        <div className="flex items-start">
                          <div className="flex-shrink-0">
                            <HelpCircle className="h-5 w-5 text-blue-500" />
                          </div>
                          <div className="ml-3">
                            <h3 className="text-sm font-medium text-blue-800">Risk Management Tip</h3>
                            <div className="mt-2 text-sm text-blue-700">
                              <p>
                                Most professional traders risk between 1-2% of their account on any single trade. Keeping your risk consistent helps with long-term profitability.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-4">Trade Parameters</h3>
                    <div className="space-y-4">
                      <Input
                        label="Entry Price"
                        type="number"
                        step="0.00001"
                        value={entryPrice}
                        onChange={(e) => setEntryPrice(e.target.value)}
                        placeholder="1.25000"
                      />
                      
                      <Input
                        label="Stop Loss Price"
                        type="number"
                        step="0.00001"
                        value={stopLoss}
                        onChange={(e) => setStopLoss(e.target.value)}
                        placeholder="1.24800"
                      />
                      
                      <div className="pt-4">
                        <Button onClick={calculateLotSize} className="w-full">
                          Calculate Position Size
                        </Button>
                      </div>
                      
                      {lotSize !== null && (
                        <div className="mt-4 p-4 border border-green-200 rounded-md bg-green-50">
                          <h4 className="font-medium text-green-800 flex items-center">
                            <DollarSign size={18} className="mr-1" />
                            Calculation Results
                          </h4>
                          <div className="mt-2 space-y-2">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Risk Amount:</span>
                              <span className="font-medium">{currency} {riskAmount?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Pips at Risk:</span>
                              <span className="font-medium">{pips}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Position Size:</span>
                              <span className="font-bold text-green-700">{lotSize} lots</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="mt-8">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-medium mb-4">How to Use the Lot Size Calculator</h3>
                <ol className="list-decimal list-inside space-y-3 text-gray-700">
                  <li>Enter your total <strong>Account Size</strong> in the account currency.</li>
                  <li>Set your <strong>Risk Percentage</strong> - how much of your account you're willing to risk on this trade.</li>
                  <li>Input your <strong>Entry Price</strong> (where you plan to enter the market).</li>
                  <li>Input your <strong>Stop Loss Price</strong> (where you'll exit if the trade goes against you).</li>
                  <li>Click <strong>Calculate Position Size</strong> to determine the appropriate lot size.</li>
                </ol>
                
                <div className="mt-6 flex items-start">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-amber-500" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-amber-800">Important Note</h3>
                    <div className="mt-2 text-sm text-amber-700">
                      <p>
                        This calculator provides a general position size recommendation based on simple risk management principles. Always consider other factors such as market volatility, liquidity, and your broker's specific lot size requirements when placing actual trades.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}