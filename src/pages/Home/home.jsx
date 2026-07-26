import Header from "../../components/layout/Header";
import ActivityCard from "../../components/activity/ActivityCard";
import activities from "../../data/activities";
import ProgressCard from "../../components/dashboard/ProgressCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-sky-50 p-6">
      <Header childName="Anaya" />
      <ProgressCard
    completed={3}
    total={5}
/>

      <div className="mt-6 space-y-4">
        {activities.map((activity) => (
          <ActivityCard
            key={activity.id}
            emoji={activity.emoji}
            title={activity.title}
            description={activity.description}
          />
        ))}
      </div>
    </main>
  );
}