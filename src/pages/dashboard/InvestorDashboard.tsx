// pages/InvestorDashboard.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  PieChart,
  Search,
  PlusCircle,
  Calendar as CalendarIcon,
  CheckCircle,
  Video,
  FileText,
  CreditCard,
  TrendingUp,
  Clock,
  X,
  ChevronRight,
  Sparkles,
  Rocket,
  Zap,
  Award,
  Star,
  MessageSquare,
  Bell,
  Grid3x3,
  LayoutList,
  Eye
} from 'lucide-react';

import { Button } from '../../components/ui/Button';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { EntrepreneurCard } from '../../components/entrepreneur/EntrepreneurCard';
import CalendarComponent from '../../components/ui/Calendar';
import VideoCall from '../../components/video/VideoCall';
import DocumentChamber from '../../components/documents/DocumentChamber';
import PaymentDashboard from '../../components/payments/PaymentDashboard';
import { useAuth } from '../../context/AuthContext';
import { entrepreneurs } from '../../data/users';
import { getRequestsFromInvestor } from '../../data/collaborationRequests';
import {
  addMeetingRequest,
  getConfirmedMeetings,
  subscribeToMeetings
} from '../../data/sharedData';

export const InvestorDashboard: React.FC = () => {
  const { user } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [confirmedMeetings, setConfirmedMeetings] = useState<string[]>(getConfirmedMeetings());
  const [activeTab, setActiveTab] = useState<'video' | 'docs' | 'payments'>('video');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success'
  });
  const [hoveredStartup, setHoveredStartup] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToMeetings(() => {
      setConfirmedMeetings(getConfirmedMeetings());
    });
    return () => unsubscribe();
  }, []);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
            <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-400 animate-pulse" size={20} />
          </div>
          <p className="mt-4 text-gray-500 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const sentRequests = getRequestsFromInvestor(user.id);
  const industries = Array.from(new Set(entrepreneurs.map((e) => e.industry)));

  const handleRequestMeeting = (startupName: string) => {
    addMeetingRequest({
      name: startupName,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      investorName: user.name
    });
    setToast({ show: true, message: `✨ Meeting request sent to ${startupName}!`, type: 'success' });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const filteredEntrepreneurs = entrepreneurs.filter((e) => {
    const matchesSearch =
      searchQuery === '' ||
      e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.startupName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesIndustry =
      selectedIndustries.length === 0 ||
      selectedIndustries.includes(e.industry);

    return matchesSearch && matchesIndustry;
  });

  const toggleIndustry = (industry: string) => {
    setSelectedIndustries((prev) =>
      prev.includes(industry)
        ? prev.filter((i) => i !== industry)
        : [...prev, industry]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedIndustries([]);
    setToast({ show: true, message: '✨ Filters cleared!', type: 'success' });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50/20">
      
      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed top-6 right-6 z-50 animate-slide-in">
          <div className={`rounded-xl shadow-2xl px-5 py-3 flex items-center gap-3 ${
            toast.type === 'success' 
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
              : 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
          }`}>
            {toast.type === 'success' ? <CheckCircle size={18} /> : <X size={18} />}
            <span className="font-medium">{toast.message}</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-1 w-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
                <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                  INVESTOR PORTAL
                </span>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Welcome back, {user.name.split(' ')[0]}!
              </h1>
              <p className="text-gray-500 mt-2">Discover, connect, and invest in the next big ideas.</p>
            </div>
            
            <div className="flex gap-3">
              <Link to="/entrepreneurs">
                <Button 
                  leftIcon={<Rocket size={16} />}
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Explore Startups
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="border-gray-200 hover:border-indigo-300 hover:bg-indigo-50"
                leftIcon={<Bell size={16} />}
              >
                <span className="relative">
                  Notifications
                  <span className="absolute -top-1 -right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                </span>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <AnimatedStatCard 
            icon={Users} 
            label="Total Startups" 
            value={entrepreneurs.length}
            change="+12%"
            color="indigo"
            delay={0}
          />
          <AnimatedStatCard 
            icon={PieChart} 
            label="Industries" 
            value={industries.length}
            change="+3 new"
            color="purple"
            delay={100}
          />
          <AnimatedStatCard 
            icon={CheckCircle} 
            label="Connections" 
            value={sentRequests.length}
            change="+5 active"
            color="green"
            delay={200}
          />
          <AnimatedStatCard 
            icon={TrendingUp} 
            label="Portfolio Value" 
            value="$2.4M"
            change="+28% ROI"
            color="orange"
            delay={300}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Startups Section */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Search and View Controls */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                <Input
                  placeholder="Search startups by name or founder..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-11 border-gray-200 focus:border-indigo-400 focus:ring-indigo-400 rounded-xl"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === 'grid' 
                      ? 'bg-indigo-100 text-indigo-600 shadow-sm' 
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  <Grid3x3 size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    viewMode === 'list' 
                      ? 'bg-indigo-100 text-indigo-600 shadow-sm' 
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  <LayoutList size={18} />
                </button>
              </div>
            </div>

            {/* Industry Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-gray-600">Filter by:</span>
              {industries.map((industry) => (
                <button
                  key={industry}
                  onClick={() => toggleIndustry(industry)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                    selectedIndustries.includes(industry)
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {industry}
                </button>
              ))}
              {(searchQuery || selectedIndustries.length > 0) && (
                <button
                  onClick={clearFilters}
                  className="px-3 py-1.5 rounded-full text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Startups Display */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles size={18} className="text-indigo-500" />
                    <h2 className="font-semibold text-gray-800">Available Startups</h2>
                  </div>
                  <Badge variant="gray" className="bg-indigo-50 text-indigo-600">
                    {filteredEntrepreneurs.length} opportunities
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                {filteredEntrepreneurs.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search size={32} className="text-gray-400" />
                    </div>
                    <p className="text-gray-500 font-medium">No startups found</p>
                    <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filters</p>
                    <Button variant="ghost" onClick={clearFilters} className="mt-4">
                      Reset filters
                    </Button>
                  </div>
                ) : viewMode === 'grid' ? (
                  <div className="grid sm:grid-cols-2 gap-5">
                    {filteredEntrepreneurs.map((startup) => (
                      <InteractiveStartupCard
                        key={startup.id}
                        startup={startup}
                        onRequestMeeting={handleRequestMeeting}
                        hoveredStartup={hoveredStartup}
                        setHoveredStartup={setHoveredStartup}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredEntrepreneurs.map((startup) => (
                      <ListStartupCard
                        key={startup.id}
                        startup={startup}
                        onRequestMeeting={handleRequestMeeting}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            
            {/* Calendar Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <CalendarIcon size={16} className="text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800">Your Calendar</h3>
                </div>
              </div>
              <div className="p-4">
                <CalendarComponent />
              </div>
            </div>

            {/* Meetings Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <Clock size={16} className="text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-800">Upcoming Meetings</h3>
                  </div>
                  {confirmedMeetings.length > 0 && (
                    <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                      {confirmedMeetings.length} new
                    </div>
                  )}
                </div>
              </div>
              <div className="p-4 max-h-64 overflow-y-auto">
                {confirmedMeetings.length > 0 ? (
                  <div className="space-y-3">
                    {confirmedMeetings.map((meeting, idx) => (
                      <div key={idx} className="group bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 hover:shadow-md transition-all cursor-pointer">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                            <CalendarIcon size={14} className="text-green-700" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-800">{meeting}</p>
                            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                              <Video size={10} /> Video call ready
                            </p>
                          </div>
                          <Button size="xs" variant="ghost" className="text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
                            Join →
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CalendarIcon size={24} className="text-gray-400" />
                    </div>
                    <p className="text-gray-500 text-sm">No meetings scheduled</p>
                    <p className="text-xs text-gray-400 mt-1">Request meetings to connect</p>
                  </div>
                )}
              </div>
            </div>

            {/* Tools Tabs */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="border-b border-gray-100">
                <div className="flex p-1 bg-gray-50/50">
                  <ToolTab
                    active={activeTab === 'video'}
                    onClick={() => setActiveTab('video')}
                    icon={Video}
                    label="Video Call"
                  />
                  <ToolTab
                    active={activeTab === 'docs'}
                    onClick={() => setActiveTab('docs')}
                    icon={FileText}
                    label="Documents"
                  />
                  <ToolTab
                    active={activeTab === 'payments'}
                    onClick={() => setActiveTab('payments')}
                    icon={CreditCard}
                    label="Payments"
                  />
                </div>
              </div>
              <div className="p-4 min-h-[320px]">
                {activeTab === 'video' && <VideoCall />}
                {activeTab === 'docs' && <DocumentChamber />}
                {activeTab === 'payments' && (
                  <PaymentDashboard 
                    userRole="investor"
                    userId={user.id}
                    userName={user.name}
                  />
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-5 text-white shadow-lg">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={20} />
                <h4 className="font-semibold">Quick Actions</h4>
              </div>
              <div className="space-y-2">
                <QuickActionButton icon={MessageSquare} label="Message Investors" />
                <QuickActionButton icon={Video} label="Start Video Call" />
                <QuickActionButton icon={FileText} label="Review Documents" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-in {
          animation: slideIn 0.3s ease-out;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

// Animated Stat Card
const AnimatedStatCard = ({ icon: Icon, label, value, change, color, delay }: any) => {
  const colors = {
    indigo: 'from-indigo-500 to-indigo-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600'
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
            <TrendingUp size={12} />
            {change}
          </p>
        </div>
        <div className={`w-12 h-12 bg-gradient-to-r ${colors[color]} rounded-xl flex items-center justify-center shadow-lg`}>
          <Icon size={20} className="text-white" />
        </div>
      </div>
    </div>
  );
};

// Interactive Startup Card
const InteractiveStartupCard = ({ startup, onRequestMeeting, hoveredStartup, setHoveredStartup }: any) => {
  return (
    <div
      className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
      onMouseEnter={() => setHoveredStartup(startup.id)}
      onMouseLeave={() => setHoveredStartup(null)}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-5 transition-opacity rounded-bl-full"></div>
      <div className="p-5">
        <div className="mb-4">
          <EntrepreneurCard entrepreneur={startup} />
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">4.8</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye size={12} className="text-gray-400" />
              <span className="text-xs text-gray-500">234 views</span>
            </div>
          </div>
          <Button
            size="sm"
            onClick={() => onRequestMeeting(startup.startupName)}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 shadow-md transform group-hover:scale-105 transition-all"
          >
            Request Meeting
          </Button>
        </div>
      </div>
    </div>
  );
};

// List Startup Card
const ListStartupCard = ({ startup, onRequestMeeting }: any) => {
  return (
    <div className="group flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:shadow-lg hover:border-indigo-200 transition-all">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold shadow-md">
          {startup.startupName.charAt(0)}
        </div>
        <div>
          <h4 className="font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
            {startup.startupName}
          </h4>
          <p className="text-sm text-gray-500">{startup.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="gray" size="sm" className="bg-gray-100 text-gray-600">
              {startup.industry}
            </Badge>
            <div className="flex items-center gap-1">
              <Star size={12} className="fill-yellow-400 text-yellow-400" />
              <span className="text-xs text-gray-500">4.8</span>
            </div>
          </div>
        </div>
      </div>
      <Button size="sm" onClick={() => onRequestMeeting(startup.startupName)}>
        Connect
      </Button>
    </div>
  );
};

// Tool Tab Component
const ToolTab = ({ active, onClick, icon: Icon, label }: any) => (
  <button
    onClick={onClick}
    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
      active
        ? 'bg-white text-indigo-600 shadow-sm'
        : 'text-gray-500 hover:text-gray-700'
    }`}
  >
    <Icon size={16} />
    <span className="hidden sm:inline">{label}</span>
  </button>
);

// Quick Action Button
const QuickActionButton = ({ icon: Icon, label }: any) => (
  <button className="w-full flex items-center gap-3 px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all group">
    <Icon size={16} className="group-hover:scale-110 transition-transform" />
    <span className="text-sm">{label}</span>
    <ChevronRight size={14} className="ml-auto group-hover:translate-x-1 transition-transform" />
  </button>
);

export default InvestorDashboard;