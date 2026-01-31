import { Users, MessageCircle, Calendar, Award, TrendingUp } from "lucide-react";
import GlassCard from "@/components/GlassCard";

const CommunityPage = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-1">
            Farmer Network 👥
          </h2>
          <p className="text-muted-foreground">Connect with fellow farmers and share knowledge</p>
        </div>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard className="p-4 text-center">
          <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">1,247</p>
          <p className="text-sm text-muted-foreground">Active Farmers</p>
        </GlassCard>
        
        <GlassCard className="p-4 text-center">
          <MessageCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">89</p>
          <p className="text-sm text-muted-foreground">Discussions Today</p>
        </GlassCard>
        
        <GlassCard className="p-4 text-center">
          <Award className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">23</p>
          <p className="text-sm text-muted-foreground">Expert Answers</p>
        </GlassCard>
        
        <GlassCard className="p-4 text-center">
          <TrendingUp className="w-8 h-8 text-purple-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">156</p>
          <p className="text-sm text-muted-foreground">New Members</p>
        </GlassCard>
      </div>

      {/* Featured Discussions */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-4">Hot Discussions</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                F{item}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground mb-1">
                  Best practices for organic wheat farming in summer season
                </h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Started by Farmer John • 24 replies • Updated 2 hours ago
                </p>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-green-100 dark:bg-green-950/30 text-green-800 dark:text-green-200 text-xs rounded-full">
                    Organic Farming
                  </span>
                  <span className="px-2 py-1 bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                    Wheat
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="w-3 h-3 rounded-full bg-green-500 mb-1"></div>
                <span className="text-xs text-muted-foreground">Hot</span>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          View All Discussions
        </button>
      </GlassCard>

      {/* Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-foreground mb-4">Upcoming Events</h3>
          <div className="space-y-4">
            {[
              { title: "Organic Farming Workshop", date: "March 15, 2024", location: "Delhi Agricultural Center" },
              { title: "Market Price Analysis Seminar", date: "March 18, 2024", location: "Online" },
              { title: "Sustainable Irrigation Techniques", date: "March 22, 2024", location: "Punjab Farm University" }
            ].map((event, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                <Calendar className="w-5 h-5 text-blue-500 mt-1" />
                <div>
                  <h4 className="font-medium text-foreground">{event.title}</h4>
                  <p className="text-sm text-muted-foreground">{event.date} • {event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Quick Actions */}
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-950/20 hover:bg-green-100 dark:hover:bg-green-950/30 transition-colors">
              <MessageCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              <span className="text-green-700 dark:text-green-300 font-medium">Start New Discussion</span>
            </button>
            <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 hover:bg-blue-100 dark:hover:bg-blue-950/30 transition-colors">
              <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="text-blue-700 dark:text-blue-300 font-medium">Find Experts Nearby</span>
            </button>
            <button className="w-full flex items-center gap-3 p-3 rounded-lg bg-purple-50 dark:bg-purple-950/20 hover:bg-purple-100 dark:hover:bg-purple-950/30 transition-colors">
              <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <span className="text-purple-700 dark:text-purple-300 font-medium">Ask Expert Question</span>
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default CommunityPage;