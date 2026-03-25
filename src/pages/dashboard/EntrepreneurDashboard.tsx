// pages/EntrepreneurDashboard.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Bell, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  PlusCircle, 
  Video, 
  FileText, 
  CreditCard,
  CheckCircle,
  Clock,
  X,
  Sparkles,
  Rocket,
  Star,
  MessageSquare,
  ArrowRight,
  Wallet,
  Gift,
  DollarSign
} from 'lucide-react';

import { Button } from '../../components/ui/Button';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { CollaborationRequestCard } from '../../components/collaboration/CollaborationRequestCard';
import { InvestorCard } from '../../components/investor/InvestorCard';
import CalendarComponent from '../../components/ui/Calendar';
import VideoCall from "../../components/video/VideoCall";
import DocumentChamber from "../../components/documents/DocumentChamber";
import PaymentDashboard from '../../components/payments/PaymentDashboard';
import { useAuth } from '../../context/AuthContext';
import { CollaborationRequest } from '../../types';
import { getRequestsForEntrepreneur } from '../../data/collaborationRequests';
import { investors } from '../../data/users';
import {
  getMeetingRequests,
  acceptMeeting,
  declineMeeting,
  getConfirmedMeetings,
  subscribeToMeetings
} from '../../data/sharedData';

export const EntrepreneurDashboard: React.FC = () => {
  const { user } = useAuth();

  const [collaborationRequests, setCollaborationRequests] = useState<CollaborationRequest[]>([]);
  const [recommendedInvestors] = useState(investors.slice(0, 3));
  const [meetingRequests, setMeetingRequests] = useState<any[]>(getMeetingRequests());
  const [confirmedMeetings, setConfirmedMeetings] = useState<string[]>(getConfirmedMeetings());
  const [activeTab, setActiveTab] = useState<'video' | 'docs' | 'payments'>('video');
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success'
  });

  useEffect(() => {
    if (user) {
      setCollaborationRequests(getRequestsForEntrepreneur(user.id));
    }
    const unsubscribe = subscribeToMeetings(() => {
      setMeetingRequests(getMeetingRequests());
      setConfirmedMeetings(getConfirmedMeetings());
    });
    return () => unsubscribe();
  }, [user]);

  const handleRequestStatusUpdate = (requestId: string, status: 'accepted' | 'rejected') => {
    setCollaborationRequests(prev =>
      prev.map(req => req.id === requestId ? { ...req, status } : req)
    );
    setToast({ 
      show: true, 
      message: `Request ${status === 'accepted' ? 'accepted' : 'declined'} successfully!`, 
      type: 'success' 
    });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleAcceptMeeting = (id: number) => {
    acceptMeeting(id);
    setToast({ show: true, message: 'Meeting confirmed! 🎉', type: 'success' });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleDeclineMeeting = (id: number) => {
    declineMeeting(id);
    setToast({ show: true, message: 'Meeting declined', type: 'error' });
    setTimeout(() => setToast({ show: false, message: '', type: 'error' }), 3000);
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-400 animate-pulse" size={20} />
          </div>
          <p className="mt-4 text-gray-500 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const pendingRequests = collaborationRequests.filter(req => req.status === 'pending');
  const acceptedRequests = collaborationRequests.filter(req => req.status === 'accepted');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/20">
      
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
                <div className="h-1 w-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
                <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                  ENTREPRENEUR PORTAL
                </span>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Welcome back, {user.name.split(' ')[0]}!
              </h1>
              <p className="text-gray-500 mt-2">
                Managing startup: <span className="font-semibold text-blue-600">{user.startupName || "Your Startup"}</span>
              </p>
            </div>
            
            <div className="flex gap-3">
              <Link to="/investors">
                <Button 
                  leftIcon={<Rocket size={16} />}
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Find Investors
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                leftIcon={<Bell size={16} />}
              >
                <span className="relative">
                  Notifications
                  {pendingRequests.length > 0 && (
                    <span className="absolute -top-1 -right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                  )}
                </span>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <AnimatedStatCard 
            icon={Bell} 
            label="Pending Requests" 
            value={pendingRequests.length}
            change={`${pendingRequests.length} waiting`}
            color="orange"
            delay={0}
          />
          <AnimatedStatCard 
            icon={Users} 
            label="Connections" 
            value={acceptedRequests.length}
            change="Active network"
            color="green"
            delay={100}
          />
          <AnimatedStatCard 
            icon={CalendarIcon} 
            label="Confirmed Meetings" 
            value={confirmedMeetings.length}
            change="This week"
            color="blue"
            delay={200}
          />
          <AnimatedStatCard 
            icon={TrendingUp} 
            label="Profile Views" 
            value="24"
            change="+8 this week"
            color="purple"
            delay={300}
          />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Calendar Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-cyan-50">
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

            {/* Meeting Requests Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-yellow-50 to-orange-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Clock size={16} className="text-yellow-600" />
                    </div>
                    <h3 className="font-semibold text-gray-800">Meeting Invites</h3>
                  </div>
                  {meetingRequests.length > 0 && (
                    <Badge variant="secondary" className="bg-yellow-500 text-white animate-pulse">
                      {meetingRequests.length} New
                    </Badge>
                  )}
                </div>
              </div>
              <div className="p-4 max-h-96 overflow-y-auto">
                {meetingRequests.length > 0 ? (
                  <div className="space-y-3">
                    {meetingRequests.map((req) => (
                      <div key={req.id} className="group bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <Users size={14} className="text-blue-600" />
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800">{req.name}</p>
                                <p className="text-xs text-gray-500">Investor</p>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 flex items-center gap-2">
                              <CalendarIcon size={12} className="text-gray-400" />
                              Proposed: {req.date}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              onClick={() => handleAcceptMeeting(req.id)} 
                              size="sm"
                              className="bg-green-500 hover:bg-green-600"
                            >
                              Accept
                            </Button>
                            <Button 
                              onClick={() => handleDeclineMeeting(req.id)} 
                              variant="outline" 
                              size="sm"
                              className="border-red-200 text-red-600 hover:bg-red-50"
                            >
                              Decline
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CalendarIcon size={24} className="text-gray-400" />
                    </div>
                    <p className="text-gray-500 text-sm">No meeting invites</p>
                    <p className="text-xs text-gray-400 mt-1">Connect with investors to receive invites</p>
                  </div>
                )}
              </div>
            </div>

            {/* Collaboration Requests Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-pink-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Users size={16} className="text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-800">Collaboration Requests</h3>
                  </div>
                  {pendingRequests.length > 0 && (
                    <Badge variant="secondary" className="bg-purple-500 text-white">
                      {pendingRequests.length} Pending
                    </Badge>
                  )}
                </div>
              </div>
              <div className="p-4 max-h-96 overflow-y-auto">
                {collaborationRequests.length > 0 ? (
                  <div className="space-y-3">
                    {collaborationRequests.map((req) => (
                      <CollaborationRequestCard 
                        key={req.id} 
                        request={req} 
                        onStatusUpdate={handleRequestStatusUpdate} 
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <MessageSquare size={24} className="text-gray-400" />
                    </div>
                    <p className="text-gray-500 text-sm">No connection requests</p>
                    <p className="text-xs text-gray-400 mt-1">Find investors to start collaborating</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            
            {/* Wallet Card */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl shadow-lg overflow-hidden">
              <div className="px-5 py-4 border-b border-white/20">
                <div className="flex items-center gap-2">
                  <Wallet size={20} className="text-white" />
                  <h3 className="font-semibold text-white">Your Wallet</h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-3xl font-bold text-white">${getBalanceFromStorage(user.id)}</p>
                <p className="text-green-100 text-sm mt-1">Available balance</p>
              </div>
            </div>

            {/* Confirmed Meetings Card */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl shadow-lg border border-green-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-green-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle size={16} className="text-green-600" />
                    </div>
                    <h3 className="font-semibold text-green-800">Confirmed Meetings</h3>
                  </div>
                  {confirmedMeetings.length > 0 && (
                    <Badge variant="success" className="bg-green-500 text-white">
                      {confirmedMeetings.length}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="p-4 max-h-64 overflow-y-auto">
                {confirmedMeetings.length > 0 ? (
                  <div className="space-y-2">
                    {confirmedMeetings.map((meeting, idx) => (
                      <div key={idx} className="bg-white rounded-lg p-3 border border-green-200 shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-center gap-2">
                          <CalendarIcon size={14} className="text-green-600" />
                          <span className="text-sm text-gray-700">{meeting}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                      <CalendarIcon size={20} className="text-gray-400" />
                    </div>
                    <p className="text-gray-500 text-sm">No meetings scheduled</p>
                  </div>
                )}
              </div>
            </div>

            {/* Tools Card */}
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
                    userRole="entrepreneur"
                    userId={user.id}
                    userName={user.name}
                    startupName={user.startupName || "Your Startup"}
                  />
                )}
              </div>
            </div>

            {/* Startup Score */}
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-5 text-white shadow-lg">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={20} />
                <h4 className="font-semibold">Startup Score</h4>
              </div>
              <p className="text-3xl font-bold">85/100</p>
              <p className="text-sm opacity-90 mt-2">Excellent engagement rate</p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="flex justify-between text-sm">
                  <span>Profile completion</span>
                  <span>95%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                  <div className="bg-white rounded-full h-2" style={{ width: '95%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Investors Section */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-2 rounded-xl">
                <Star size={18} className="text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Recommended Investors</h2>
            </div>
            <Link to="/investors">
              <Button variant="ghost" rightIcon={<ArrowRight size={16} />} className="text-blue-600">
                View all
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recommendedInvestors.map((investor, idx) => (
              <div key={investor.id} className="animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
                <InvestorCard investor={investor} showActions={false} />
              </div>
            ))}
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

// Helper function to get balance from localStorage
const getBalanceFromStorage = (userId: string): string => {
  const balance = localStorage.getItem(`balance_${userId}`);
  if (balance) {
    return parseFloat(balance).toLocaleString();
  }
  return "5,000";
};

// Animated Stat Card Component
const AnimatedStatCard = ({ icon: Icon, label, value, change, color, delay }: any) => {
  const colors = {
    orange: 'from-orange-500 to-orange-600',
    green: 'from-green-500 to-green-600',
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600'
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

// Tool Tab Component
const ToolTab = ({ active, onClick, icon: Icon, label }: any) => (
  <button
    onClick={onClick}
    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
      active
        ? 'bg-white text-blue-600 shadow-sm'
        : 'text-gray-500 hover:text-gray-700'
    }`}
  >
    <Icon size={16} />
    <span className="hidden sm:inline">{label}</span>
  </button>
);

export default EntrepreneurDashboard;