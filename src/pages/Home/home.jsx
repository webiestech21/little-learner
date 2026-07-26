import Header from "../../components/layout/Header";
import ActivityCard from "../../components/activity/ActivityCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-sky-50 p-6">
      <Header childName="Anaya" />

      <ActivityCard
        emoji="📖"
        title="English"
        description="Practice letters A-Z"
      />

      <ActivityCard
        emoji="🔢"
        title="Numbers"
        description="Count from 1 to 20"
      />

      <ActivityCard
        emoji="🎨"
        title="Colouring"
        description="Colour your favourite animal"
      />
    </main>
  );
}