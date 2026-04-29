import React, { useState, useEffect } from 'react';
import { TrendingUp, PieChart, Shield, Award, BookOpen, Calculator, Target, DollarSign, Building2, Globe, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { getSukukData, getReksadanaData, getGoldData } from '../../lib/stock/yahooFinance';

interface ShariahProduct {
  id: string;
  name: string;
  type: 'sukuk' | 'reksadana' | 'saham' | 'deposito';
  return: number;
  risk: 'Low' | 'Medium' | 'High';
  minInvestment: number;
  description: string;
  features: string[];
  isHalal: boolean;
}

interface ShariahCompliance {
  category: string;
  status: 'compliant' | 'non-compliant';
  description: string;
  examples: string[];
}

const ShariahInvestments = ({ lang = 'id' }: { lang?: string }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'compliance' | 'calculator'>('overview');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [sukukData, setSukukData] = useState<any[]>([]);
  const [reksadanaData, setReksadanaData] = useState<any[]>([]);
  const [goldData, setGoldData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  
  // Fetch real-time data
  useEffect(() => {
    const fetchMarketData = async () => {
      setIsLoading(true);
      try {
        const [sukuk, reksadana, gold] = await Promise.all([
          getSukukData(),
          getReksadanaData(),
          getGoldData()
        ]);
        
        setSukukData(sukuk);
        setReksadanaData(reksadana);
        setGoldData(gold);
        setLastUpdate(new Date());
      } catch (error) {
        console.error('Error fetching market data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchMarketData();
    const interval = setInterval(fetchMarketData, 30000); // Update every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  // Enhanced shariah products with real-time data
  const shariahProducts: ShariahProduct[] = [
    {
      id: '1',
      name: 'Sukuk Negara SR018',
      type: 'sukuk',
      return: sukukData.find(s => s.symbol === 'SR018')?.yield || 6.25,
      risk: 'Low',
      minInvestment: 1000000,
      description: 'Sukuk Negara dengan kupon 6.25% per tahun, dijamin oleh pemerintah Indonesia',
      features: ['Dijamin Pemerintah', 'Cair Setiap 6 Bulan', 'Bebas Pajak', 'Liquidity Tinggi'],
      isHalal: true
    },
    {
      id: '2',
      name: 'Sucorinvest Shariah Money Market',
      type: 'reksadana',
      return: reksadanaData.find(r => r.symbol === 'SUCORINF')?.return1y || 5.42,
      risk: 'Low',
      minInvestment: 100000,
      description: 'Reksa dana pasar uang syariah dengan return stabil dan risiko rendah',
      features: ['Return Stabil', 'Liquidity Harian', 'Dikelola Manajer Profesional', 'Diversifikasi'],
      isHalal: true
    },
    {
      id: '3',
      name: 'Mandiri Investa Dana Syariah',
      type: 'reksadana',
      return: reksadanaData.find(r => r.symbol === 'MANDIRID')?.return1y || 4.85,
      risk: 'Low',
      minInvestment: 100000,
      description: 'Reksa dana pendapatan tetap syariah dari Bank Mandiri',
      features: ['Pendapatan Tetap', 'Diversifikasi Sukuk', 'Manajemen Profesional', 'Transparansi'],
      isHalal: true
    },
    {
      id: '4',
      name: 'Schroder Syariah Balanced',
      type: 'reksadana',
      return: reksadanaData.find(r => r.symbol === 'SCHRODER')?.return1y || 8.12,
      risk: 'Medium',
      minInvestment: 100000,
      description: 'Reksa dana campuran syariah dengan alokasi seimbang saham dan sukuk',
      features: ['Alokasi Seimbang', 'Potensi Return Tinggi', 'Diversifikasi', 'Syariah Compliant'],
      isHalal: true
    },
    {
      id: '5',
      name: 'Danareksa Mawar Syariah',
      type: 'reksadana',
      return: reksadanaData.find(r => r.symbol === 'DANAREKS')?.return1y || 9.23,
      risk: 'High',
      minInvestment: 100000,
      description: 'Reksa dana saham syariah dengan fokus pada saham-saham syariah terbaik',
      features: ['Return Potensial Tinggi', 'Saham Syariah Unggulan', 'Manajemen Aktif', 'Long Term Growth'],
      isHalal: true
    },
    {
      id: '6',
      name: 'Deposito Syariah BSI',
      type: 'deposito',
      return: 4.75,
      risk: 'Low',
      minInvestment: 500000,
      description: 'Deposito syariah dari Bank Syariah Indonesia dengan bagi hasil kompetitif',
      features: ['Bagi Hasil', 'Dijamin LPS', 'Liquidity Terjamin', 'Syariah Certified'],
      isHalal: true
    },
    {
      id: '7',
      name: 'Emas Antam 1 Gram',
      type: 'emas',
      return: ((goldData.find(g => g.symbol === 'GOLDID')?.changePercent || 0) * 365),
      risk: 'Medium',
      minInvestment: goldData.find(g => g.symbol === 'GOLDID')?.price || 1050000,
      description: 'Investasi emas Antam fisik 1 gram sebagai aset safe haven',
      features: ['Aman', 'Liquid', 'Inflation Hedge', 'Global Value'],
      isHalal: true
    }
  ];

  const shariahCompliance: ShariahCompliance[] = [
    {
      category: 'Perbankan',
      status: 'compliant',
      description: 'Bank yang beroperasi berdasarkan prinsip syariah tanpa riba',
      examples: ['Bank Syariah Indonesia (BRIS)', 'Bank BTPN Syariah (BTPS)', 'Bank Jabar Banten Syariah (BJBR)']
    },
    {
      category: 'Consumer Goods',
      status: 'compliant',
      description: 'Produk konsumsi halal yang tidak mengandung unsur haram',
      examples: ['Indofood (ICBP, INDF)', 'Ultra Jaya (ULTJ)', 'Mayora (MYOR)', 'Kalbe Farma (KLBF)']
    },
    {
      category: 'Telekomunikasi',
      status: 'compliant',
      description: 'Layanan telekomunikasi yang tidak melanggar prinsip syariah',
      examples: ['Telkom Indonesia (TLKM)', 'XL Axiata (EXCL)', 'Indosat Ooredoo (ISAT)', 'Smartfren (FREN)']
    },
    {
      category: 'Perbankan Konvensional',
      status: 'non-compliant',
      description: 'Bank yang menggunakan sistem bunga (riba) dalam operasinya',
      examples: ['Bank Central Asia (BCA)', 'Bank Mandiri (BMRI)', 'Bank BNI (BBNI)', 'Bank BRI (BBRI) - Unit Konvensional']
    },
    {
      category: 'Rokok & Alkohol',
      status: 'non-compliant',
      description: 'Produk yang diharamkan dalam Islam',
      examples: ['HM Sampoerna (HMSP)', 'Gudang Garam (GGRM)', 'Multi Bintang (MLBI)']
    }
  ];

  const calculateInvestment = (amount: number, months: number, returnRate: number) => {
    const monthlyRate = returnRate / 100 / 12;
    const futureValue = amount * Math.pow(1 + monthlyRate, months);
    const profit = futureValue - amount;
    return { futureValue, profit };
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-green-500 bg-green-500/20 border-green-500/30';
      case 'Medium': return 'text-yellow-500 bg-yellow-500/20 border-yellow-500/30';
      case 'High': return 'text-red-500 bg-red-500/20 border-red-500/30';
      default: return 'text-gray-500 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'sukuk': return <Shield className="w-4 h-4" />;
      case 'reksadana': return <PieChart className="w-4 h-4" />;
      case 'saham': return <TrendingUp className="w-4 h-4" />;
      case 'deposito': return <Building2 className="w-4 h-4" />;
      case 'emas': return <DollarSign className="w-4 h-4" />;
      default: return <DollarSign className="w-4 h-4" />;
    }
  };

  return (
    <div className="finviz-card p-4 h-[calc(100vh-200px)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
            <Shield className="w-4 h-4 text-green-500" />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase">Shariah Investments</h3>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <CheckCircle className="w-3 h-3 text-green-500" />
              <span>100% Halal Certified</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {lastUpdate && (
            <div className="text-xs text-[var(--text-muted)] mr-2">
              Updated: {lastUpdate.toLocaleTimeString()}
            </div>
          )}
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${
              activeTab === 'overview' 
                ? 'bg-[var(--accent)] text-black' 
                : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${
              activeTab === 'products' 
                ? 'bg-[var(--accent)] text-black' 
                : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
            }`}
          >
            Products
          </button>
          <button
            onClick={() => setActiveTab('compliance')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${
              activeTab === 'compliance' 
                ? 'bg-[var(--accent)] text-black' 
                : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
            }`}
          >
            Compliance
          </button>
          <button
            onClick={() => setActiveTab('calculator')}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${
              activeTab === 'calculator' 
                ? 'bg-[var(--accent)] text-black' 
                : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
            }`}
          >
            Calculator
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* Shariah Investment Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
                <Shield className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-[var(--text-primary)]">34</div>
                <div className="text-xs text-[var(--text-muted)]">Saham Syariah</div>
              </div>
              <div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
                <TrendingUp className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-[var(--text-primary)]">8.2%</div>
                <div className="text-xs text-[var(--text-muted)]">Avg Annual Return</div>
              </div>
              <div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
                <Award className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-[var(--text-primary)]">A+</div>
                <div className="text-xs text-[var(--text-muted)]">Shariah Rating</div>
              </div>
            </div>

            {/* Shariah Principles */}
            <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
              <h4 className="text-sm font-bold mb-3">Prinsip Shariah Investment</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[var(--text-primary)]">Tanpa Riba</div>
                    <div className="text-xs text-[var(--text-muted)]">Tidak ada bunga atau fee yang bersifat ribawi</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[var(--text-primary)]">Tanpa Gharar</div>
                    <div className="text-xs text-[var(--text-muted)]">Tidak ada ketidakpastian atau spekulasi yang berlebihan</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[var(--text-primary)]">Tanpa Maisir</div>
                    <div className="text-xs text-[var(--text-muted)]">Tidak ada unsur perjudian atau gambling</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[var(--text-primary)]">Halal Products</div>
                    <div className="text-xs text-[var(--text-muted)]">Hanya berinvestasi di produk dan jasa halal</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
              <h4 className="text-sm font-bold mb-3">Keuntungan Investasi Syariah</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-teal-500" />
                  <span className="text-xs text-[var(--text-primary)]">Return yang kompetitif</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-[var(--text-primary)]">Risiko yang terukur</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-blue-500" />
                  <span className="text-xs text-[var(--text-primary)]">Diversifikasi global</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-yellow-500" />
                  <span className="text-xs text-[var(--text-primary)]">Berkah dan barokah</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {shariahProducts.map((product) => (
                <div 
                  key={product.id}
                  className={`bg-[var(--bg-secondary)] rounded-lg p-4 cursor-pointer transition-all hover:scale-[1.02] ${
                    selectedProduct === product.id ? 'ring-2 ring-[var(--accent)]' : ''
                  }`}
                  onClick={() => setSelectedProduct(product.id === selectedProduct ? null : product.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-[var(--bg-tertiary)] rounded-lg flex items-center justify-center">
                        {getTypeIcon(product.type)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[var(--text-primary)]">{product.name}</div>
                        <div className="text-xs text-[var(--text-muted)] capitalize">{product.type}</div>
                      </div>
                    </div>
                    <div className={`px-2 py-1 text-xs font-bold rounded-full border ${getRiskColor(product.risk)}`}>
                      {product.risk}
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-[var(--text-muted)]">Return</span>
                      <span className="text-xs font-bold text-green-500">{product.return}%/tahun</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-[var(--text-muted)]">Min. Investasi</span>
                      <span className="text-xs font-mono text-[var(--text-primary)]">{formatCurrency(product.minInvestment)}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] mb-3">{product.description}</p>

                  {selectedProduct === product.id && (
                    <div className="border-t border-[var(--border-color)] pt-3 mt-3">
                      <div className="text-xs font-bold mb-2">Fitur Utama:</div>
                      <div className="space-y-1">
                        {product.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            <span className="text-xs text-[var(--text-primary)]">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border-color)]">
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span className="text-xs text-green-500 font-bold">Halal Certified</span>
                    </div>
                    <button className="px-3 py-1 bg-[var(--accent)] text-black text-xs font-bold rounded-lg hover:bg-[var(--accent)]/90 transition-colors">
                      Invest Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'compliance' && (
          <div className="space-y-4">
            <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
              <h4 className="text-sm font-bold mb-3">Shariah Compliance Status</h4>
              <div className="space-y-3">
                {shariahCompliance.map((item, index) => (
                  <div key={index} className="border-b border-[var(--border-color)] pb-3 last:border-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {item.status === 'compliant' ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-red-500" />
                        )}
                        <span className="text-sm font-bold text-[var(--text-primary)]">{item.category}</span>
                      </div>
                      <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                        item.status === 'compliant' 
                          ? 'bg-green-500/20 text-green-500 border border-green-500/30'
                          : 'bg-red-500/20 text-red-500 border border-red-500/30'
                      }`}>
                        {item.status === 'compliant' ? 'Syariah Compliant' : 'Non-Compliant'}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mb-2">{item.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {item.examples.map((example, idx) => (
                        <span key={idx} className="px-2 py-1 bg-[var(--bg-tertiary)] text-xs rounded text-[var(--text-secondary)]">
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
              <h4 className="text-sm font-bold mb-3">Screening Process</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[var(--accent)]/20 rounded-full flex items-center justify-center text-xs font-bold">1</div>
                  <span className="text-xs text-[var(--text-primary)]">Business Activity Screening</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[var(--accent)]/20 rounded-full flex items-center justify-center text-xs font-bold">2</div>
                  <span className="text-xs text-[var(--text-primary)]">Financial Ratio Analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[var(--accent)]/20 rounded-full flex items-center justify-center text-xs font-bold">3</div>
                  <span className="text-xs text-[var(--text-primary)]">Dewan Syariah Approval</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[var(--accent)]/20 rounded-full flex items-center justify-center text-xs font-bold">4</div>
                  <span className="text-xs text-[var(--text-primary)]">Regular Monitoring & Review</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'calculator' && (
          <div className="space-y-4">
            <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
              <h4 className="text-sm font-bold mb-3">Investment Calculator</h4>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-[var(--text-primary)] mb-1 block">Investment Amount</label>
                  <input
                    type="number"
                    placeholder="1000000"
                    className="w-full px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[var(--text-primary)] mb-1 block">Investment Period (months)</label>
                  <input
                    type="number"
                    placeholder="12"
                    className="w-full px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[var(--text-primary)] mb-1 block">Expected Return (%)</label>
                  <select className="w-full px-3 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50">
                    <option value="4.75">Deposito Syariah (4.75%)</option>
                    <option value="5.42">Money Market (5.42%)</option>
                    <option value="6.25">Sukuk Negara (6.25%)</option>
                    <option value="8.12">Balanced Fund (8.12%)</option>
                    <option value="9.23">Equity Fund (9.23%)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-[var(--bg-secondary)] rounded-lg p-4">
              <h4 className="text-sm font-bold mb-3">Projection Results</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[var(--text-muted)]">Initial Investment</span>
                  <span className="text-sm font-bold text-[var(--text-primary)]">{formatCurrency(1000000)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[var(--text-muted)]">Future Value</span>
                  <span className="text-sm font-bold text-green-500">{formatCurrency(1062500)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[var(--text-muted)]">Total Profit</span>
                  <span className="text-sm font-bold text-teal-500">{formatCurrency(62500)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[var(--text-muted)]">Effective Return</span>
                  <span className="text-sm font-bold text-[var(--text-primary)]">6.25% p.a.</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShariahInvestments;
