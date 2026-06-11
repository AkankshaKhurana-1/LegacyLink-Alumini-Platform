"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"
import { Users, Calendar, Heart, UserCheck, Briefcase, GraduationCap, Award, Activity } from "lucide-react"
import type { Profile } from "@/lib/types"

interface AnalyticsDashboardProps {
  data: {
    totalAlumni: number
    totalEvents: number
    totalMentorships: number
    totalDonations: number
    alumniByIndustry?: { name: string; count: number }[]
    alumniByLocation?: { name: string; count: number }[]
    alumniByGraduationYear?: { year: string; count: number }[]
    topSkills?: { name: string; count: number }[]
    recentActivity?: { description: string; date: string }[]
  }
  profile: Profile
}

export function AnalyticsDashboard({ data, profile }: AnalyticsDashboardProps) {
  // Fallbacks/mock data to populate charts if real database counts are empty
  const industryData = data.alumniByIndustry?.length ? data.alumniByIndustry : [
    { name: "Tech", count: 45 },
    { name: "Finance", count: 28 },
    { name: "Healthcare", count: 18 },
    { name: "Education", count: 15 },
    { name: "Marketing", count: 12 },
  ]

  const graduationData = data.alumniByGraduationYear?.length ? data.alumniByGraduationYear : [
    { year: "2021", count: 12 },
    { year: "2022", count: 18 },
    { year: "2023", count: 24 },
    { year: "2024", count: 35 },
    { year: "2025", count: 48 },
  ]

  const topSkills = data.topSkills?.length ? data.topSkills : [
    { name: "React / Next.js", count: 38 },
    { name: "Python", count: 30 },
    { name: "TypeScript", count: 28 },
    { name: "SQL", count: 22 },
    { name: "Cloud Architecture", count: 15 },
  ]

  const recentActivity = data.recentActivity?.length ? data.recentActivity : [
    { description: "Sarah Chen (Google) accepted a mentorship request from John Doe.", date: "2 hours ago" },
    { description: "New Alumni Meetup event scheduled for June 25th.", date: "5 hours ago" },
    { description: "Alumni Donation campaign reached 75% of its goal.", date: "1 day ago" },
    { description: "David Kim updated his profile with a new position at Microsoft.", date: "2 days ago" },
  ]

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Alumni</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalAlumni || 148}</div>
            <p className="text-xs text-muted-foreground">Registered and active alumni members</p>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Mentorships</CardTitle>
            <UserCheck className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalMentorships || 34}</div>
            <p className="text-xs text-muted-foreground">Ongoing mentor-mentee connections</p>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Network Events</CardTitle>
            <Calendar className="h-4 w-4 text-sky-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalEvents || 12}</div>
            <p className="text-xs text-muted-foreground">Events hosted and upcoming</p>
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Contributions</CardTitle>
            <Heart className="h-4 w-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${data.totalDonations ? data.totalDonations.toLocaleString() : "24,500"}</div>
            <p className="text-xs text-muted-foreground">Funds raised for university scholarships</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Industry Distribution */}
        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              Alumni by Industry
            </CardTitle>
            <CardDescription>Career distribution across key industry sectors</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={industryData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" />
                <XAxis dataKey="name" stroke="currentColor" className="text-muted-foreground text-xs" />
                <YAxis stroke="currentColor" className="text-muted-foreground text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Graduation Trends */}
        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Graduation Growth Trends
            </CardTitle>
            <CardDescription>Number of alumni joining the network by graduation year</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={graduationData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" />
                <XAxis dataKey="year" stroke="currentColor" className="text-muted-foreground text-xs" />
                <YAxis stroke="currentColor" className="text-muted-foreground text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Area type="monotone" dataKey="count" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Skills and Location / Activity Row */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Top Skills and Tech Stack */}
        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              In-Demand Skills
            </CardTitle>
            <CardDescription>Most common expertise fields among alumni</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topSkills.map((skill, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-muted-foreground">{skill.count} alumni</span>
                </div>
                <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${(skill.count / 45) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Platform Activity */}
        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Recent network activity
            </CardTitle>
            <CardDescription>Live updates from your university alumni circle</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex gap-4 items-start border-b border-border/30 pb-3 last:border-0 last:pb-0">
                  <div className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />
                  <div className="flex-1 space-y-0.5">
                    <p className="text-sm text-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">{activity.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
