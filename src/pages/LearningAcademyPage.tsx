import { BookOpen, Video, FileText, Award, Clock, TrendingUp, Users, Star } from "lucide-react";
import GlassCard from "@/components/GlassCard";

const LearningAcademyPage = () => {
  const courses = [
    {
      id: 1,
      title: "Advanced Organic Farming Techniques",
      instructor: "Dr. Sarah Johnson",
      duration: "8 weeks",
      level: "Advanced",
      rating: 4.8,
      students: 1247,
      category: "Organic Farming",
      progress: 75
    },
    {
      id: 2,
      title: "Precision Agriculture & IoT",
      instructor: "Prof. Michael Chen",
      duration: "6 weeks", 
      level: "Intermediate",
      rating: 4.9,
      students: 892,
      category: "Technology",
      progress: 30
    },
    {
      id: 3,
      title: "Sustainable Water Management",
      instructor: "Dr. Priya Sharma",
      duration: "4 weeks",
      level: "Beginner",
      rating: 4.7,
      students: 2156,
      category: "Water Resources",
      progress: 0
    },
    {
      id: 4,
      title: "Market Analysis for Farmers",
      instructor: "Robert Williams",
      duration: "5 weeks",
      level: "Intermediate",
      rating: 4.6,
      students: 1689,
      category: "Business",
      progress: 100
    }
  ];

  const categories = [
    { name: "All Courses", count: 24, icon: BookOpen },
    { name: "Organic Farming", count: 8, icon: Leaf },
    { name: "Technology", count: 6, icon: Cpu },
    { name: "Water Management", count: 4, icon: Droplets },
    { name: "Business & Marketing", count: 6, icon: TrendingUp }
  ];

  const recentActivity = [
    { action: "Completed lesson on Soil Testing", course: "Advanced Organic Farming", time: "2 hours ago" },
    { action: "Started new course", course: "Precision Agriculture & IoT", time: "1 day ago" },
    { action: "Achieved certification", course: "Market Analysis for Farmers", time: "3 days ago" }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-1">
            Learning Academy 📚
          </h2>
          <p className="text-muted-foreground">Expand your agricultural knowledge and skills</p>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          Browse All Courses
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard className="p-4 text-center">
          <BookOpen className="w-8 h-8 text-blue-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">24</p>
          <p className="text-sm text-muted-foreground">Total Courses</p>
        </GlassCard>
        
        <GlassCard className="p-4 text-center">
          <Users className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">3,984</p>
          <p className="text-sm text-muted-foreground">Active Learners</p>
        </GlassCard>
        
        <GlassCard className="p-4 text-center">
          <Award className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">156</p>
          <p className="text-sm text-muted-foreground">Certificates Earned</p>
        </GlassCard>
        
        <GlassCard className="p-4 text-center">
          <Star className="w-8 h-8 text-purple-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">4.8</p>
          <p className="text-sm text-muted-foreground">Average Rating</p>
        </GlassCard>
      </div>

      {/* Course Categories */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-4">Course Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <button 
              key={index}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <category.icon className="w-6 h-6 text-primary" />
              <div className="text-center">
                <p className="font-medium text-foreground text-sm">{category.name}</p>
                <p className="text-xs text-muted-foreground">{category.count} courses</p>
              </div>
            </button>
          ))}
        </div>
      </GlassCard>

      {/* My Courses */}
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-4">My Courses</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {courses.map((course) => (
            <GlassCard key={course.id} className="p-5 hover:scale-[1.02] transition-transform">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{course.title}</h4>
                  <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  course.level === 'Beginner' ? 'bg-green-100 dark:bg-green-950/30 text-green-800 dark:text-green-200' :
                  course.level === 'Intermediate' ? 'bg-yellow-100 dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-200' :
                  'bg-red-100 dark:bg-red-950/30 text-red-800 dark:text-red-200'
                }`}>
                  {course.level}
                </span>
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium text-foreground">{course.duration}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Students</span>
                  <span className="font-medium text-foreground">{course.students.toLocaleString()}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-muted-foreground">Rating</span>
                  </div>
                  <span className="font-medium text-foreground">{course.rating}</span>
                </div>
                
                {course.progress > 0 && (
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium text-foreground">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
              
              <button className={`w-full py-2 rounded-lg font-medium transition-colors ${
                course.progress === 100 
                  ? 'bg-green-500 hover:bg-green-600 text-white' 
                  : course.progress > 0
                  ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                  : 'bg-secondary/50 hover:bg-secondary text-foreground'
              }`}>
                {course.progress === 100 ? 'View Certificate' : course.progress > 0 ? 'Continue Learning' : 'Start Course'}
              </button>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <div>
                <p className="font-medium text-foreground">{activity.action}</p>
                <p className="text-sm text-muted-foreground">{activity.course}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default LearningAcademyPage;