import { Button, Surface, PageHeading} from "../../../shared/components/DesignSystem";
import "./SubscriptionPage.css";
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import subscriptionService from '../services/subscriptionService';
import PaymentForm from '../components/PaymentForm';
import PaymentHistory from '../components/PaymentHistory';
import { PaymentShimmer } from '../../../shared/components/Shimmer';
import toast from 'react-hot-toast';

const PaymentPage = () => {
  const { planId } = useParams();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const response = await subscriptionService.getPlan(planId);
        setPlan(response.data.data);
      } catch {
        toast.error('Failed to load plan details');
        navigate('/subscriptions');
      } finally {
        setLoading(false);
      }
    };
    fetchPlan();
  }, [planId, navigate]);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      await subscriptionService.submitPayment(formData);
      toast.success('Payment submitted! Awaiting admin approval.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="cq-page max-w-2xl"><PaymentShimmer /></div>;

  return (
    <div className="cq-page">
      <Button to="/subscriptions" variant="secondary" className="mb-4">Back to plans</Button>
      <PageHeading title="Subscription checkout." description="Complete your UPI payment, then send the transaction reference for review." />
      <div className="cq-checkout-grid">
        <Surface className="cq-checkout-panel">
          {plan && <PaymentForm plan={plan} onSubmit={handleSubmit} loading={submitting} />}
        </Surface>
        <div className="cq-stack self-start">
          <Surface className="cq-checkout-panel">
            <h2>Payment verification</h2>
            <p className="cq-muted">A CAQuest admin reviews your payment reference. Your plan is activated once the payment is approved.</p>
          </Surface>
          <Surface className="cq-checkout-panel">
            <h2>Recent transactions</h2>
            <PaymentHistory />
          </Surface>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
