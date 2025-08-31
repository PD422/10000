// Mock data for the application

export const mockProjects = [
  {
    id: 1,
    name: "EcoTech Solutions",
    description: "Revolutionary solar panel technology with 40% higher efficiency",
    category: "CleanTech",
    fundingGoal: 2000000,
    currentFunding: 1250000,
    investors: 156,
    daysLeft: 23,
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400",
    founder: "Sarah Chen",
    location: "San Francisco, CA",
    stage: "Series A",
    valuation: 15000000,
    highlights: ["40% efficiency increase", "Patent pending", "Pilot customers secured"],
    risks: ["Market competition", "Manufacturing scale", "Regulatory approval"],
    tags: ["CleanTech", "Solar", "Energy"],
    financials: {
      revenue: 500000,
      growth: 150,
      burn: 50000
    }
  },
  {
    id: 2,
    name: "HealthAI Diagnostics",
    description: "AI-powered medical imaging for early disease detection",
    category: "HealthTech",
    fundingGoal: 5000000,
    currentFunding: 3200000,
    investors: 89,
    daysLeft: 45,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400",
    founder: "Dr. Michael Rodriguez",
    location: "Boston, MA",
    stage: "Series B",
    valuation: 35000000,
    highlights: ["FDA breakthrough designation", "95% accuracy rate", "Hospital partnerships"],
    risks: ["Regulatory hurdles", "Data privacy", "Competition from big tech"],
    tags: ["HealthTech", "AI", "Medical"],
    financials: {
      revenue: 2000000,
      growth: 200,
      burn: 200000
    }
  },
  {
    id: 3,
    name: "FinFlow",
    description: "Next-gen payment processing for emerging markets",
    category: "FinTech",
    fundingGoal: 3000000,
    currentFunding: 800000,
    investors: 234,
    daysLeft: 67,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400",
    founder: "Priya Patel",
    location: "New York, NY",
    stage: "Seed",
    valuation: 12000000,
    highlights: ["Multi-currency support", "Blockchain integration", "Growing user base"],
    risks: ["Regulatory compliance", "Market penetration", "Currency volatility"],
    tags: ["FinTech", "Payments", "Blockchain"],
    financials: {
      revenue: 150000,
      growth: 300,
      burn: 75000
    }
  }
];

export const mockPortfolio = [
  {
    id: 1,
    projectId: 1,
    name: "EcoTech Solutions",
    investmentAmount: 25000,
    shares: 150,
    currentValue: 32000,
    roi: 28,
    investmentDate: "2024-01-15",
    status: "active"
  },
  {
    id: 2,
    projectId: 2,
    name: "HealthAI Diagnostics",
    investmentAmount: 50000,
    shares: 200,
    currentValue: 75000,
    roi: 50,
    investmentDate: "2023-11-20",
    status: "active"
  }
];

export const mockMarketData = {
  indices: [
    { name: "S&P 500", value: 4234.56, change: 1.2, changePercent: 0.03 },
    { name: "NASDAQ", value: 13045.23, change: -15.67, changePercent: -0.12 },
    { name: "DOW", value: 33456.78, change: 45.23, changePercent: 0.14 }
  ],
  crypto: [
    { name: "Bitcoin", symbol: "BTC", price: 43250.67, change: 2.5, changePercent: 5.8 },
    { name: "Ethereum", symbol: "ETH", price: 2456.89, change: -1.2, changePercent: -4.9 },
    { name: "Cardano", symbol: "ADA", price: 0.45, change: 0.02, changePercent: 4.4 }
  ],
  commodities: [
    { name: "Gold", price: 1987.45, change: -5.23, changePercent: -0.26 },
    { name: "Silver", price: 24.67, change: 0.34, changePercent: 1.4 },
    { name: "Oil", price: 78.23, change: 1.45, changePercent: 1.9 }
  ]
};

export const mockCommunityPosts = [
  {
    id: 1,
    author: "Alex Thompson",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    content: "Just invested in EcoTech Solutions! The solar panel efficiency breakthrough looks promising. What do you all think about the CleanTech sector?",
    timestamp: "2 hours ago",
    likes: 24,
    comments: 8,
    tags: ["CleanTech", "Investment", "Solar"]
  },
  {
    id: 2,
    author: "Maria Garcia",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
    content: "Attended the HealthAI demo yesterday. The AI diagnostic accuracy is incredible - 95% success rate in early trials!",
    timestamp: "5 hours ago",
    likes: 67,
    comments: 15,
    tags: ["HealthTech", "AI", "Demo"]
  },
  {
    id: 3,
    author: "David Kim",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    content: "Market volatility is creating some interesting opportunities. Anyone else looking at the FinTech space?",
    timestamp: "1 day ago",
    likes: 43,
    comments: 22,
    tags: ["FinTech", "Market", "Opportunity"]
  }
];

export const mockVCFirms = [
  {
    id: 1,
    name: "Sequoia Capital",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100",
    focus: ["Enterprise", "Consumer", "Healthcare"],
    stage: ["Seed", "Series A", "Series B"],
    checkSize: "$1M - $25M",
    portfolio: ["Apple", "Google", "WhatsApp"],
    matchScore: 92
  },
  {
    id: 2,
    name: "Andreessen Horowitz",
    logo: "https://images.unsplash.com/photo-1560472355-536de3962603?w=100",
    focus: ["Software", "Crypto", "Bio"],
    stage: ["Seed", "Series A", "Growth"],
    checkSize: "$500K - $50M",
    portfolio: ["Facebook", "Twitter", "Coinbase"],
    matchScore: 87
  },
  {
    id: 3,
    name: "Kleiner Perkins",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100",
    focus: ["CleanTech", "Digital Health", "Enterprise"],
    stage: ["Early", "Growth"],
    checkSize: "$2M - $20M",
    portfolio: ["Amazon", "Google", "Uber"],
    matchScore: 84
  }
];

export const mockFounders = [
  {
    id: 1,
    name: "Sarah Chen",
    company: "EcoTech Solutions",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
    bio: "Former Tesla engineer with 10+ years in renewable energy",
    expertise: ["CleanTech", "Engineering", "Product"],
    achievements: ["MIT Graduate", "3 Patents", "Tesla Alum"],
    seeking: "Series A funding and strategic partnerships"
  },
  {
    id: 2,
    name: "Dr. Michael Rodriguez",
    company: "HealthAI Diagnostics",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    bio: "Radiologist turned entrepreneur, Harvard Medical School",
    expertise: ["Healthcare", "AI/ML", "Medical Devices"],
    achievements: ["Harvard MD", "Published Researcher", "FDA Advisor"],
    seeking: "Series B funding and hospital partnerships"
  }
];

export const mockDemoEvents = [
  {
    id: 1,
    title: "CleanTech Demo Day 2024",
    date: "2024-03-15",
    time: "10:00 AM PST",
    location: "San Francisco, CA",
    description: "Showcasing the latest innovations in clean technology",
    presenters: 12,
    attendees: 250,
    categories: ["Solar", "Wind", "Battery", "Grid"],
    registrationOpen: true
  },
  {
    id: 2,
    title: "HealthTech Innovation Summit",
    date: "2024-04-20",
    time: "9:00 AM EST",
    location: "Boston, MA",
    description: "Revolutionary healthcare technologies and AI diagnostics",
    presenters: 15,
    attendees: 300,
    categories: ["AI", "Diagnostics", "Therapeutics", "Digital Health"],
    registrationOpen: true
  }
];

export const generateChartData = (type = 'line', dataPoints = 30) => {
  const labels = [];
  const data = [];
  
  for (let i = dataPoints; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    labels.push(date.toLocaleDateString());
    
    // Generate realistic market data
    const baseValue = type === 'crypto' ? 40000 : 4200;
    const volatility = type === 'crypto' ? 0.05 : 0.02;
    const trend = Math.sin(i / 10) * 0.01;
    const noise = (Math.random() - 0.5) * volatility;
    
    data.push(baseValue * (1 + trend + noise));
  }
  
  return { labels, data };
};
