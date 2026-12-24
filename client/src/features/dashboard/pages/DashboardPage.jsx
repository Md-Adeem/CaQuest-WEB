import { Button, Surface } from "../../../shared/components/DesignSystem";
import "./DashboardPage.css";
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../auth/hooks/useAuth';
import authService from '../../auth/services/authService';
import progressService from '../../progress/services/progressService';
import LevelSelector from '../components/LevelSelector';
import DashboardStats from '../components/DashboardStats';
import SubscriptionStatus from '../components/SubscriptionStatus';
import DailyMotivator from '../components/DailyMotivator';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const { user, selectLevel, updateUser } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const initDashboard = async () => {
      if (!user) return;
      
      // Silently sync gamification streak
      if (user.role === 'student') {
        try {
          const streakRes = await authService.updateStreak();
          // Update global user object with new gamification stats
          updateUser(streakRes.data.data);
        } catch (error) {
          console.error("Streak sync failed:", error);
        }
      }

      // Fetch normal stats
      try {
        const response = await progressService.getMyStats(user.selectedLevel);
        setStats(response.data.data);
      } catch (error) {
        console.error("Failed to load dashboard stats", error);
      }
    };
    initDashboard();
  }, [user?.selectedLevel]); // Removing user from dependencies to prevent infinite loop on updateUser

  const handleSelectLevel = async (level) => {
    try {
      await selectLevel(level);
      toast.success(`Level set to ${level.charAt(0).toUpperCase() + level.slice(1)}`);
    } catch {
      toast.error('Failed to update level');
    }
  };

  const activity = stats?.dailyActivity?.slice(-7) || [];
  const peak = Math.max(1, ...activity.map((entry) => entry.count));

  return (
    <div className="cq-page cq-stack">
      <div className="cq-dashboard-banner">
        <div>
          <h1>Welcome back{user?.name ? ", " + user.name.trim().split(/\s+/)[0] : ""}.</h1>
          <p>Pick up with your current level or choose a new study path.</p>
        </div>
        <Button to={user?.selectedLevel ? "/subjects/" + user.selectedLevel : "/dashboard#study-levels"} variant="lime">
          {user?.selectedLevel ? "Continue studying" : "Choose your level"}
        </Button>
      </div>
      <DashboardStats user={user} stats={stats} />
      <div className="cq-dashboard-grid">
        <Surface as="section" id="study-levels" className="cq-dashboard-block">
          <LevelSelector selectedLevel={user?.selectedLevel} onSelectLevel={handleSelectLevel} />
        </Surface>
        <Surface as="section" className="cq-dashboard-block">
          <h2>Quick actions</h2>
          <div className="cq-dashboard-actions">
            <Button to="/progress" variant="secondary">View performance</Button>
            <Button to="/bookmarks" variant="secondary">Saved questions</Button>
            <Button to="/leaderboard" variant="secondary">Leaderboard</Button>
          </div>
        </Surface>
        <Surface as="section" className="cq-dashboard-block">
          <h2>Recent activity</h2>
          {activity.length ? (
            <ul className="cq-activity">
              {activity.map((entry) => (
                <li key={entry._id}>
                  <span>{entry._id}</span>
                  <span className="cq-progress-track" aria-hidden="true"><span style={{ width: (entry.count / peak) * 100 + "%" }} /></span>
                  <strong>{entry.count}</strong>
                </li>
              ))}
            </ul>
          ) : <p className="cq-muted">{stats ? "Your activity appears after you practice." : "Activity is currently unavailable."}</p>}
        </Surface>
        <SubscriptionStatus subscriptions={user?.activeSubscriptions} />
      </div>
      <DailyMotivator />
    </div>
  );
};

export default DashboardPage;
