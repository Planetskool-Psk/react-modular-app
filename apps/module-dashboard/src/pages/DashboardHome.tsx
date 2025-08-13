import { useAuth } from "@acme/shared";
import { Card, Button } from "@acme/ui";
import { Link } from "react-router-dom";

/**
 * Dashboard Home Page
 * User ka main dashboard with stats aur quick actions
 * Welcome message aur navigation links
 */
export default function DashboardHome() {
  const { user } = useAuth();

  // Mock data for dashboard stats
  const stats = [
    { title: "Enrolled Courses", value: "5", icon: "📚", color: "bg-blue-100 text-blue-800" },
    { title: "Completed", value: "3", icon: "✅", color: "bg-green-100 text-green-800" },
    { title: "In Progress", value: "2", icon: "🔄", color: "bg-yellow-100 text-yellow-800" },
    { title: "Certificates", value: "2", icon: "🏆", color: "bg-purple-100 text-purple-800" },
  ];

  const quickActions = [
    { title: "Browse Courses", description: "Explore new courses", link: "/courses", icon: "🔍" },
    { title: "My Learning", description: "Continue your learning", link: "/courses/my-courses", icon: "📖" },
    { title: "Profile Settings", description: "Update your profile", link: "/dashboard/profile", icon: "👤" },
    { title: "View Certificates", description: "Download certificates", link: "/certificates", icon: "📜" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.name}! 🎉
        </h1>
        <p className="text-blue-100">
          Ready to continue your learning journey? Let's see what's new for you today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center">
              <div className={`p-3 rounded-full ${stat.color} mr-4`}>
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <Link to={action.link} className="block">
                <div className="text-center">
                  <div className="text-4xl mb-4">{action.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl">🎯</div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Completed "React Fundamentals"</p>
                <p className="text-sm text-gray-600">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl">📝</div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Started "Advanced JavaScript"</p>
                <p className="text-sm text-gray-600">1 day ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl">🏆</div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Earned "JavaScript Expert" certificate</p>
                <p className="text-sm text-gray-600">3 days ago</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
