export type Payment = {
  id: number;
  from: string; // Investor name
  to: string;   // Entrepreneur name
  amount: number;
  status: "pending" | "completed";
};

export let payments: Payment[] = [];

export const addPayment = (payment: Payment) => {
  payments.push(payment);
};

export const getPaymentsForEntrepreneur = (entrepreneur: string) => 
  payments.filter(p => p.to === entrepreneur);

export const getPaymentsForInvestor = (investor: string) =>
  payments.filter(p => p.from === investor);

export const completePayment = (id: number) => {
  payments = payments.map(p => p.id === id ? {...p, status: "completed"} : p);
};