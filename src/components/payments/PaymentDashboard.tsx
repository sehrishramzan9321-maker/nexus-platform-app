// components/payments/PaymentDashboard.tsx
import React, { useState, useEffect } from "react";
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Send, 
  Wallet, 
  History,
  TrendingUp,
  CreditCard,
  CheckCircle,
  Clock,
  AlertCircle,
  Banknote,
  Gift,
  Users,
  Building2,
  DollarSign
} from "lucide-react";
import { Button } from "../ui/Button";
import { Card, CardBody, CardHeader } from "../ui/Card";
import { Input } from "../ui/Input";
import { Badge } from "../ui/Badge";

interface Transaction {
  id: string;
  amount: number;
  sender: string;
  senderId: string;
  receiver: string;
  receiverId: string;
  type: "deposit" | "withdraw" | "transfer" | "investment";
  status: "completed" | "pending" | "failed";
  date: Date;
  description: string;
}

interface PaymentDashboardProps {
  userRole: 'investor' | 'entrepreneur';
  userId: string;
  userName: string;
  startupName?: string;
}

const PaymentDashboard: React.FC<PaymentDashboardProps> = ({ 
  userRole, 
  userId, 
  userName,
  startupName = "Your Startup"
}) => {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showSendModal, setShowSendModal] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showInvestmentModal, setShowInvestmentModal] = useState(false);
  const [sendForm, setSendForm] = useState({
    recipient: "",
    recipientId: "",
    amount: "",
    description: ""
  });
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [investmentAmount, setInvestmentAmount] = useState("");
  const [investmentMessage, setInvestmentMessage] = useState("");
  const [availableStartups, setAvailableStartups] = useState<any[]>([]);

  // Load initial data
  useEffect(() => {
    // Load startups for investor
    if (userRole === 'investor') {
      const savedStartups = localStorage.getItem('startups');
      if (savedStartups) {
        setAvailableStartups(JSON.parse(savedStartups));
      } else {
        const initialStartups = [
          { id: '1', name: 'TechFlow AI', ownerId: 'entrepreneur_1', ownerName: 'John Doe', industry: 'AI/ML' },
          { id: '2', name: 'GreenEnergy Solutions', ownerId: 'entrepreneur_2', ownerName: 'Jane Smith', industry: 'Clean Tech' },
          { id: '3', name: 'BioHealth Innovations', ownerId: 'entrepreneur_3', ownerName: 'Mike Johnson', industry: 'Healthcare' },
          { id: '4', name: 'EduTech Global', ownerId: 'entrepreneur_4', ownerName: 'Sarah Williams', industry: 'Education' },
          { id: '5', name: 'FinTech Revolution', ownerId: 'entrepreneur_5', ownerName: 'David Brown', industry: 'Finance' },
        ];
        localStorage.setItem('startups', JSON.stringify(initialStartups));
        setAvailableStartups(initialStartups);
      }
    }

    // Load user balance
    const savedBalance = localStorage.getItem(`balance_${userId}`);
    if (savedBalance) {
      setBalance(parseFloat(savedBalance));
    } else {
      const initialBalance = userRole === 'investor' ? 500000 : 100000;
      setBalance(initialBalance);
      localStorage.setItem(`balance_${userId}`, initialBalance.toString());
    }

    // Load transactions
    const savedTransactions = localStorage.getItem(`transactions_${userId}`);
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions).map((t: any) => ({
        ...t,
        date: new Date(t.date)
      })));
    } else {
      const welcomeTx: Transaction = {
        id: Date.now().toString(),
        amount: userRole === 'investor' ? 500000 : 100000,
        sender: "System",
        senderId: "system",
        receiver: userName,
        receiverId: userId,
        type: userRole === 'investor' ? "deposit" : "investment",
        status: "completed",
        date: new Date(),
        description: `${userRole === 'investor' ? 'Welcome Bonus - Investment Capital' : 'Initial Startup Funding'}`
      };
      setTransactions([welcomeTx]);
      localStorage.setItem(`transactions_${userId}`, JSON.stringify([welcomeTx]));
    }
  }, [userId, userRole, userName]);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem(`balance_${userId}`, balance.toString());
    localStorage.setItem(`transactions_${userId}`, JSON.stringify(transactions));
  }, [balance, transactions, userId]);

  // Listen for cross-tab events
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === `balance_${userId}` && e.newValue) {
        setBalance(parseFloat(e.newValue));
      }
      if (e.key === `transactions_${userId}` && e.newValue) {
        const updatedTxs = JSON.parse(e.newValue).map((t: any) => ({
          ...t,
          date: new Date(t.date)
        }));
        setTransactions(updatedTxs);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [userId]);

  const addTransaction = (
    amount: number,
    sender: string,
    senderId: string,
    receiver: string,
    receiverId: string,
    type: Transaction["type"],
    description: string
  ) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      amount,
      sender,
      senderId,
      receiver,
      receiverId,
      type,
      status: "completed",
      date: new Date(),
      description
    };
    setTransactions([newTransaction, ...transactions]);
    return newTransaction;
  };

  // Deposit Money
  const handleDeposit = () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    
    const amount = parseFloat(depositAmount);
    const newBalance = balance + amount;
    setBalance(newBalance);
    addTransaction(
      amount,
      "Bank Account",
      "bank",
      userName,
      userId,
      "deposit",
      `Wallet deposit of $${amount.toLocaleString('en-US')}`
    );
    setShowDepositModal(false);
    setDepositAmount("");
    alert(`✅ $${amount.toLocaleString('en-US')} deposited successfully!\nNew balance: $${newBalance.toLocaleString('en-US')}`);
  };

  // Withdraw Money
  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    
    const amount = parseFloat(withdrawAmount);
    if (amount > balance) {
      alert(`❌ Insufficient balance!\nYour current balance is $${balance.toLocaleString('en-US')}`);
      return;
    }
    
    const newBalance = balance - amount;
    setBalance(newBalance);
    addTransaction(
      amount,
      userName,
      userId,
      "Bank Account",
      "bank",
      "withdraw",
      `Withdrawal of $${amount.toLocaleString('en-US')}`
    );
    setShowWithdrawModal(false);
    setWithdrawAmount("");
    alert(`✅ $${amount.toLocaleString('en-US')} withdrawn successfully!\nNew balance: $${newBalance.toLocaleString('en-US')}`);
  };

  // Send Money to another user
  const handleSendMoney = () => {
    if (!sendForm.recipient || !sendForm.recipientId || !sendForm.amount) {
      alert("Please fill all fields (Recipient Name, ID, and Amount)");
      return;
    }
    
    const amount = parseFloat(sendForm.amount);
    if (amount > balance) {
      alert(`❌ Insufficient balance!\nYour current balance is $${balance.toLocaleString('en-US')}`);
      return;
    }
    
    // Deduct from sender
    const newSenderBalance = balance - amount;
    setBalance(newSenderBalance);
    addTransaction(
      amount,
      userName,
      userId,
      sendForm.recipient,
      sendForm.recipientId,
      "transfer",
      sendForm.description || `Transfer to ${sendForm.recipient}`
    );
    
    // Add to recipient's balance
    const recipientBalance = localStorage.getItem(`balance_${sendForm.recipientId}`);
    const currentRecipientBalance = recipientBalance ? parseFloat(recipientBalance) : 0;
    const newRecipientBalance = currentRecipientBalance + amount;
    localStorage.setItem(`balance_${sendForm.recipientId}`, newRecipientBalance.toString());
    
    // Add transaction to recipient
    const recipientTxs = localStorage.getItem(`transactions_${sendForm.recipientId}`);
    const recipientTx: Transaction = {
      id: Date.now().toString(),
      amount,
      sender: userName,
      senderId: userId,
      receiver: sendForm.recipient,
      receiverId: sendForm.recipientId,
      type: "transfer",
      status: "completed",
      date: new Date(),
      description: sendForm.description || `Money received from ${userName}`
    };
    
    if (recipientTxs) {
      const txs = JSON.parse(recipientTxs);
      txs.unshift(recipientTx);
      localStorage.setItem(`transactions_${sendForm.recipientId}`, JSON.stringify(txs));
    } else {
      localStorage.setItem(`transactions_${sendForm.recipientId}`, JSON.stringify([recipientTx]));
    }
    
    // Trigger storage event
    window.dispatchEvent(new StorageEvent('storage', {
      key: `balance_${sendForm.recipientId}`,
      newValue: newRecipientBalance.toString()
    }));
    
    setShowSendModal(false);
    setSendForm({ recipient: "", recipientId: "", amount: "", description: "" });
    alert(`✅ $${amount.toLocaleString('en-US')} sent to ${sendForm.recipient}!\nYour new balance: $${newSenderBalance.toLocaleString('en-US')}`);
  };

  // Investment (Investor → Entrepreneur)
  const handleInvestment = () => {
    if (!selectedStartup || !investmentAmount || parseFloat(investmentAmount) <= 0) {
      alert("Please select a startup and enter amount");
      return;
    }
    
    const amount = parseFloat(investmentAmount);
    if (amount > balance) {
      alert(`❌ Insufficient balance!\nYour current balance is $${balance.toLocaleString('en-US')}`);
      return;
    }
    
    const startup = availableStartups.find(s => s.name === selectedStartup);
    if (!startup) {
      alert("Startup not found");
      return;
    }
    
    // Deduct from investor
    const newInvestorBalance = balance - amount;
    setBalance(newInvestorBalance);
    addTransaction(
      amount,
      userName,
      userId,
      startup.name,
      startup.ownerId,
      "investment",
      `Investment of $${amount.toLocaleString('en-US')} in ${startup.name} - ${investmentMessage || 'Funding round'}`
    );
    
    // Add to entrepreneur's balance
    const entrepreneurBalance = localStorage.getItem(`balance_${startup.ownerId}`);
    const currentEntrepreneurBalance = entrepreneurBalance ? parseFloat(entrepreneurBalance) : 0;
    const newEntrepreneurBalance = currentEntrepreneurBalance + amount;
    localStorage.setItem(`balance_${startup.ownerId}`, newEntrepreneurBalance.toString());
    
    // Add transaction to entrepreneur
    const entrepreneurTxs = localStorage.getItem(`transactions_${startup.ownerId}`);
    const entrepreneurTx: Transaction = {
      id: Date.now().toString(),
      amount,
      sender: userName,
      senderId: userId,
      receiver: startup.name,
      receiverId: startup.ownerId,
      type: "investment",
      status: "completed",
      date: new Date(),
      description: `Investment received from ${userName} for ${startup.name}`
    };
    
    if (entrepreneurTxs) {
      const txs = JSON.parse(entrepreneurTxs);
      txs.unshift(entrepreneurTx);
      localStorage.setItem(`transactions_${startup.ownerId}`, JSON.stringify(txs));
    } else {
      localStorage.setItem(`transactions_${startup.ownerId}`, JSON.stringify([entrepreneurTx]));
    }
    
    // Trigger storage event
    window.dispatchEvent(new StorageEvent('storage', {
      key: `balance_${startup.ownerId}`,
      newValue: newEntrepreneurBalance.toString()
    }));
    
    setShowInvestmentModal(false);
    setInvestmentAmount("");
    setInvestmentMessage("");
    setSelectedStartup("");
    alert(`✅ $${amount.toLocaleString('en-US')} invested in ${startup.name}!\nYour new balance: $${newInvestorBalance.toLocaleString('en-US')}`);
  };

  const [selectedStartup, setSelectedStartup] = useState("");
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="success" className="bg-green-100 text-green-800"><CheckCircle size={12} className="mr-1" /> Completed</Badge>;
      case "pending":
        return <Badge variant="warning" className="bg-yellow-100 text-yellow-800"><Clock size={12} className="mr-1" /> Pending</Badge>;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return <ArrowDownLeft size={16} className="text-green-500" />;
      case "withdraw":
        return <ArrowUpRight size={16} className="text-red-500" />;
      case "transfer":
        return <Send size={16} className="text-blue-500" />;
      case "investment":
        return <TrendingUp size={16} className="text-purple-500" />;
      default:
        return <Banknote size={16} className="text-gray-500" />;
    }
  };

  const totalDeposits = transactions
    .filter(t => t.type === "deposit" && t.receiverId === userId)
    .reduce((sum, t) => sum + t.amount, 0);
  const totalWithdrawals = transactions
    .filter(t => t.type === "withdraw" && t.senderId === userId)
    .reduce((sum, t) => sum + t.amount, 0);
  const totalSent = transactions
    .filter(t => (t.type === "transfer" || t.type === "investment") && t.senderId === userId)
    .reduce((sum, t) => sum + t.amount, 0);
  const totalReceived = transactions
    .filter(t => (t.type === "transfer" || t.type === "investment") && t.receiverId === userId)
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-4">
      
      {/* Balance Card */}
      <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
        <CardBody className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Wallet size={20} />
              <span className="text-sm font-medium">Total Balance</span>
            </div>
            <DollarSign size={24} className="opacity-70" />
          </div>
          <p className="text-3xl font-bold">${balance.toLocaleString('en-US')}</p>
          <p className="text-xs text-blue-100 mt-1">
            {userRole === 'investor' ? 'Available for investment' : 'Available for withdrawal'}
          </p>
        </CardBody>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-green-50 p-2 rounded-lg text-center">
          <p className="text-gray-500">Total Deposits</p>
          <p className="font-bold text-green-600">${totalDeposits.toLocaleString('en-US')}</p>
        </div>
        <div className="bg-red-50 p-2 rounded-lg text-center">
          <p className="text-gray-500">Total Withdrawals</p>
          <p className="font-bold text-red-600">${totalWithdrawals.toLocaleString('en-US')}</p>
        </div>
        <div className="bg-blue-50 p-2 rounded-lg text-center">
          <p className="text-gray-500">Total Sent</p>
          <p className="font-bold text-blue-600">${totalSent.toLocaleString('en-US')}</p>
        </div>
        <div className="bg-purple-50 p-2 rounded-lg text-center">
          <p className="text-gray-500">Total Received</p>
          <p className="font-bold text-purple-600">${totalReceived.toLocaleString('en-US')}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-2">
        <Button 
          size="sm" 
          onClick={() => setShowDepositModal(true)}
          className="bg-green-500 hover:bg-green-600"
        >
          <ArrowDownLeft size={14} className="mr-1" />
          Deposit
        </Button>
        <Button 
          size="sm" 
          onClick={() => setShowWithdrawModal(true)}
          variant="outline"
          className="border-red-200 text-red-600 hover:bg-red-50"
        >
          <ArrowUpRight size={14} className="mr-1" />
          Withdraw
        </Button>
        <Button 
          size="sm" 
          onClick={() => setShowSendModal(true)}
          variant="outline"
          className="border-blue-200 text-blue-600 hover:bg-blue-50"
        >
          <Send size={14} className="mr-1" />
          Send Money
        </Button>
      </div>

      {/* Investment Button for Investor */}
      {userRole === 'investor' && (
        <Button 
          size="sm" 
          onClick={() => setShowInvestmentModal(true)}
          className="w-full bg-purple-500 hover:bg-purple-600"
        >
          <TrendingUp size={14} className="mr-1" />
          Invest in Startup
        </Button>
      )}

      {/* Deposit Modal */}
      {showDepositModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-96">
            <CardHeader>Deposit Funds</CardHeader>
            <CardBody>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Amount ($)</label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">Minimum deposit: $100</p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleDeposit}>Deposit</Button>
                  <Button variant="outline" onClick={() => setShowDepositModal(false)}>Cancel</Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-96">
            <CardHeader>Withdraw Funds</CardHeader>
            <CardBody>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Amount ($)</label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">Available balance: ${balance.toLocaleString('en-US')}</p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleWithdraw}>Withdraw</Button>
                  <Button variant="outline" onClick={() => setShowWithdrawModal(false)}>Cancel</Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {/* Send Money Modal */}
      {showSendModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-96">
            <CardHeader>Send Money</CardHeader>
            <CardBody>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Recipient Name</label>
                  <Input
                    placeholder="Enter recipient name"
                    value={sendForm.recipient}
                    onChange={(e) => setSendForm({ ...sendForm, recipient: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Recipient User ID</label>
                  <Input
                    placeholder="Enter recipient's user ID"
                    value={sendForm.recipientId}
                    onChange={(e) => setSendForm({ ...sendForm, recipientId: e.target.value })}
                  />
                  <p className="text-xs text-gray-500 mt-1">Example: investor_1, entrepreneur_1</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Amount ($)</label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={sendForm.amount}
                    onChange={(e) => setSendForm({ ...sendForm, amount: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description (Optional)</label>
                  <Input
                    placeholder="What's this for?"
                    value={sendForm.description}
                    onChange={(e) => setSendForm({ ...sendForm, description: e.target.value })}
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSendMoney}>Send Money</Button>
                  <Button variant="outline" onClick={() => setShowSendModal(false)}>Cancel</Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {/* Investment Modal (Investor) */}
      {showInvestmentModal && userRole === 'investor' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-96">
            <CardHeader>Invest in Startup</CardHeader>
            <CardBody>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Select Startup</label>
                  <select
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                    value={selectedStartup}
                    onChange={(e) => setSelectedStartup(e.target.value)}
                  >
                    <option value="">Choose a startup</option>
                    {availableStartups.map((startup) => (
                      <option key={startup.id} value={startup.name}>
                        {startup.name} - {startup.industry}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Investment Amount ($)</label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-1">Available balance: ${balance.toLocaleString('en-US')}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Message (Optional)</label>
                  <Input
                    placeholder="Add a note for the startup"
                    value={investmentMessage}
                    onChange={(e) => setInvestmentMessage(e.target.value)}
                  />
                </div>
                <div className="bg-blue-50 p-3 rounded-lg text-xs text-blue-800">
                  <p>💡 Your investment will directly fund the startup's growth</p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleInvestment}>Confirm Investment</Button>
                  <Button variant="outline" onClick={() => setShowInvestmentModal(false)}>Cancel</Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      )}

      {/* Transaction History */}
      <Card>
        <CardHeader className="flex items-center gap-2">
          <History size={16} />
          <span className="font-semibold text-sm">Transaction History</span>
        </CardHeader>
        <CardBody className="max-h-64 overflow-y-auto">
          {transactions.length === 0 ? (
            <div className="text-center py-6">
              <Banknote size={32} className="mx-auto text-gray-300 mb-2" />
              <p className="text-xs text-gray-400">No transactions yet</p>
              <p className="text-xs text-gray-400 mt-1">Make a deposit to get started</p>
            </div>
          ) : (
            <div className="space-y-2">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-2 border rounded-lg hover:shadow-sm transition">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      {getTypeIcon(tx.type)}
                    </div>
                    <div>
                      <p className="text-xs font-medium">{tx.description}</p>
                      <p className="text-[10px] text-gray-500">
                        {tx.sender} → {tx.receiver}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {formatDate(tx.date)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-semibold ${
                      (tx.type === 'withdraw' || (tx.type === 'transfer' && tx.senderId === userId) || (tx.type === 'investment' && tx.senderId === userId))
                        ? 'text-red-600' 
                        : 'text-green-600'
                    }`}>
                      {(tx.type === 'withdraw' || (tx.type === 'transfer' && tx.senderId === userId) || (tx.type === 'investment' && tx.senderId === userId)) ? '-' : '+'}${tx.amount.toLocaleString('en-US')}
                    </p>
                    {getStatusBadge(tx.status)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
};

export default PaymentDashboard;