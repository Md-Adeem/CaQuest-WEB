import { WorkspaceNavigation } from "../../../shared/components/WorkspaceNavigation";
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HiChartBar, HiCreditCard, HiQuestionMarkCircle,
  HiArrowLeft, HiBookOpen, HiCog, HiUsers, HiChat, HiClipboardList
} from 'react-icons/hi';
import api from '../../../shared/utils/api';
import socketService from '../../chat/services/socketService';

const AdminSidebar = () => {
  const location = useLocation();
  const [pendingPayments, setPendingPayments] = useState(0);
  const [unreadChats, setUnreadChats] = useState(0);

  // Fetch badge counts on mount
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [statsRes, chatRes] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/chat/unread-count'),
        ]);
        setPendingPayments(statsRes.data.data.pendingPayments || 0);
        setUnreadChats(chatRes.data.data.count || 0);
      } catch {
        // Silently fail — badges are non-critical
      }
    };
    fetchCounts();
  }, [location.pathname]);

  // Listen for real-time chat messages to update badge live
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) socketService.connect(token);

    const handleNewMessage = (msg) => {
      // Only increment if the student sent it and we're NOT already on the chat page
      if (msg.senderRole === 'student' && !location.pathname.startsWith('/admin/chat')) {
        setUnreadChats((prev) => prev + 1);
      }
    };

    socketService.onNewMessage(handleNewMessage);
    return () => socketService.offNewMessage(handleNewMessage);
  }, [location.pathname]);

  // Reset chat badge when navigating to the chat page
  useEffect(() => {
    if (location.pathname.startsWith('/admin/chat')) {
      setUnreadChats(0);
    }
  }, [location.pathname]);

  const links = [
    { to: '/admin', icon: HiChartBar, label: 'Dashboard' },
    { to: '/admin/students', icon: HiUsers, label: 'Students' },
    { to: '/admin/payments', icon: HiCreditCard, label: 'Payments', badge: pendingPayments },
    { to: '/admin/content', icon: HiBookOpen, label: 'Content' },
    { to: '/admin/questions', icon: HiQuestionMarkCircle, label: 'Questions' },
    { to: '/admin/plans', icon: HiCog, label: 'Plans' },
    { to: '/admin/chat', icon: HiChat, label: 'Support Chat', badge: unreadChats },
    { to: '/admin/audit-logs', icon: HiClipboardList, label: 'Audit Logs' },
  ];

  return (
    <aside className="cq-admin-sidebar">
      <h2>Administration</h2>
      <WorkspaceNavigation label="Admin workspace" links={links} />
      <Link to="/dashboard" className="cq-admin-return"><HiArrowLeft aria-hidden="true" /> Student view</Link>
    </aside>
  );
};

export default AdminSidebar;
