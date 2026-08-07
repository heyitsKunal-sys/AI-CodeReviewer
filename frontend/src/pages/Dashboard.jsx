import DashboardNavbar from "../components/dashboard/DashboardNavbar";
import DashboardStats from "../components/dashboard/DashboardStats";
import RecentReviews from "../components/dashboard/RecentReviews";
import ProfileCard from "../components/dashboard/ProfileCard";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <DashboardNavbar />

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
        <DashboardStats />

        <RecentReviews />

        <ProfileCard />
      </div>
    </div>
  );
};

export default Dashboard;