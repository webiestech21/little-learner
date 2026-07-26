import { useState } from "react";

import Header from "../../components/layout/Header";
import Navbar from "../../components/layout/Navbar";
import ProfileCard from "../../components/profile/ProfileCard";
import ProgressCard from "../../components/dashboard/ProgressCard";
import ScheduleCard from "../../components/dashboard/ScheduleCard";
import ActivityCard from "../../components/activity/ActivityCard";

import profile from "../../data/profile";
import schedule from "../../data/schedule";
import activities from "../../data/activities";

export default function Home() {
  // Stores IDs of completed activities
  const [completedActivities, setCompletedActivities] = useState([]);

  // Mark an activity as completed
  function completeActivity(id) {
    if (!completedActivities.includes(id)) {
      setCompletedActivities([...completedActivities, id]);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Navigation */}
        <Navbar />

        {/* Header */}
        <Header childName={profile.name} />

        {/* Child Profile */}
        <ProfileCard
          name={profile.name}
          age={profile.age}
          level={profile.level}
          stars={profile.stars}
          streak={profile.streak}
          dailyGoal={profile.dailyGoal}
        />

        {/* Today's Schedule */}
        <section>
          <h2 className="text-2xl font-bold mb-4">
            📅 Today's Schedule
          </h2>

          <div className="space-y-4">
            {schedule.map((lesson) => (
              <ScheduleCard
                key={lesson.id}
                time={lesson.time}
                emoji={lesson.emoji}
                title={lesson.title}
                duration={lesson.duration}
              />
            ))}
          </div>
        </section>

        {/* Progress */}
        <ProgressCard
          completed={completedActivities.length}
          total={activities.length}
        />

        {/* Activities */}
        <section>
          <h2 className="text-2xl font-bold mb-4">
            🎯 Today's Activities
          </h2>

          <div className="space-y-4">
            {activities.map((activity) => (
              <ActivityCard
                key={activity.id}
                emoji={activity.emoji}
                title={activity.title}
                description={activity.description}
                route={activity.route}
                completed={completedActivities.includes(activity.id)}
                onComplete={() => completeActivity(activity.id)}
              />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}