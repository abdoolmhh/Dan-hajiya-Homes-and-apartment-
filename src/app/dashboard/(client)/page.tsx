
'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHouseUser,
  faFilePdf,
  faComments,
  faCalendarDays,
  faUsersCog,
  faTools,
  faTimeline,
  faLightbulb,
  faGift,
  faArrowRight,
  faProjectDiagram,
  faCalendarCheck,
  faHardHat
} from '@fortawesome/free-solid-svg-icons';
import MaintenanceTimer from "@/components/dashboard/client/maintenance-timer";
import SmartPropertyTimeline from "@/components/dashboard/client/SmartPropertyTimeline";
import RecommendationsPanel from "@/components/dashboard/client/RecommendationsPanel";
import ReferralReviewCard from "@/components/dashboard/client/ReferralReviewCard";
import { clientRecommendationsMockData, mockClientDashboardData, mockPropertyTimelineEvents } from "@/lib/mock-data";
import React from 'react';

export default function ClientDashboardPage() {
  const { clientName, ownedPlotsCount, activeProjectsCount, nextAppointment, lastSupportMessage } = mockClientDashboardData;

  // Mock data for new KPI cards - in a real app, this would likely come from mockClientDashboardData or similar
  const kpiStats = [
    { title: "Plots Owned", value: ownedPlotsCount, icon: faHouseUser, subtext: "Total properties registered" },
    { title: "Active Projects", value: activeProjectsCount, icon: faHardHat, subtext: "Ongoing building projects" },
    { title: "Upcoming Appointments", value: nextAppointment ? 1 : 0, icon: faCalendarCheck, subtext: "Scheduled tours & meetings" },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Welcome back, {clientName}!</h1>
        <p className="text-sm md:text-md text-muted-foreground mt-1">
          Here's your personalized dashboard overview.
        </p>
      </div>

      {/* KPI Stats Row */}
      <div className="grid gap-6 md:grid-cols-3 mb-6">
        {kpiStats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-4">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <FontAwesomeIcon icon={stat.icon} className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.subtext}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Client Dashboard (Card Grid View) */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* My Plots Card */}
        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="p-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <FontAwesomeIcon icon={faHouseUser} className="text-primary h-5 w-5" /> My Properties
              </CardTitle>
              <span className="text-sm font-semibold text-primary">{ownedPlotsCount} Plot(s)</span>
            </div>
            <CardDescription className="text-xs text-muted-foreground pt-1">View details, documents, and manage your owned properties.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <Link href="/dashboard/properties" passHref>
              <Button variant="outline" size="sm" className="w-full text-xs">View My Plots</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Next Appointment Card */}
        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="p-4">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <FontAwesomeIcon icon={faCalendarDays} className="text-primary h-5 w-5"/> Next Appointment
            </CardTitle>
             <CardDescription className="text-xs text-muted-foreground pt-1">Your upcoming scheduled events.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            {nextAppointment ? (
              <>
                <p className="font-medium text-sm mb-1">{nextAppointment.type}: {nextAppointment.title}</p>
                <p className="text-xs text-muted-foreground">{nextAppointment.date} with {nextAppointment.agent}</p>
                 <Link href="/dashboard/book-tour" passHref>
                    <Button variant="outline" size="sm" className="w-full mt-3 text-xs">Manage Tours</Button>
                </Link>
              </>
            ) : <p className="text-sm text-muted-foreground">No upcoming appointments.</p>}
          </CardContent>
        </Card>

        {/* Maintenance Countdown Card */}
        <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="p-4">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <FontAwesomeIcon icon={faTools} className="text-primary h-5 w-5"/> Maintenance
                </CardTitle>
                 <CardDescription className="text-xs text-muted-foreground pt-1">Current maintenance period status.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                 <MaintenanceTimer expiryTimestamp={new Date(Date.now() + (682 * 24 * 60 * 60 * 1000)).getTime()} />
                 <Link href="/dashboard/maintenance" passHref>
                    <Button variant="link" size="sm" className="w-full mt-2 p-0 text-primary hover:underline text-xs">View Details</Button>
                </Link>
            </CardContent>
        </Card>

        {/* Support Chat Card */}
        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="p-4">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <FontAwesomeIcon icon={faComments} className="text-primary h-5 w-5"/> Support Chat
            </CardTitle>
             <CardDescription className="text-xs text-muted-foreground pt-1">Recent messages and support interactions.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <p className="text-sm text-muted-foreground mb-3 truncate" title={lastSupportMessage}>Last message: "{lastSupportMessage}"</p>
            <Link href="/dashboard/chat" passHref>
              <Button variant="outline" size="sm" className="w-full text-xs">Resume Chat</Button>
            </Link>
          </CardContent>
        </Card>

        {/* My Property Documents Card */}
         <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="p-4">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <FontAwesomeIcon icon={faFilePdf} className="text-primary h-5 w-5"/> Property Documents
            </CardTitle>
             <CardDescription className="text-xs text-muted-foreground pt-1">Access deeds, surveys, and plans.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <Link href="/dashboard/properties" passHref>
              <Button variant="outline" size="sm" className="w-full text-xs">View My Documents</Button>
            </Link>
          </CardContent>
        </Card>
        
        {/* Amenities Card */}
        <Card className="hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="p-4">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <FontAwesomeIcon icon={faUsersCog} className="text-primary h-5 w-5"/> Amenities & Engineers
            </CardTitle>
             <CardDescription className="text-xs text-muted-foreground pt-1">View available amenities and contacts.</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <Link href="/dashboard/amenities" passHref>
              <Button variant="outline" size="sm" className="w-full text-xs">View Amenities</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Smart Property Timeline */}
       <Card className="mt-6 hover:shadow-lg transition-shadow duration-300">
          <CardHeader className="p-4">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <FontAwesomeIcon icon={faTimeline} className="text-primary h-5 w-5"/> Your Property Journey
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground pt-1">Key milestones from purchase to completion.</CardDescription>
          </CardHeader>
          <CardContent className="p-2 md:p-4">
            {mockPropertyTimelineEvents && mockPropertyTimelineEvents.length > 0 ? (
                <SmartPropertyTimeline events={mockPropertyTimelineEvents} />
            ) : (
                <p className="text-sm text-muted-foreground text-center py-6">No timeline events available yet.</p>
            )}
          </CardContent>
        </Card>


      {/* Recommendations & Referral Section */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {clientRecommendationsMockData && clientRecommendationsMockData.length > 0 ? (
          <RecommendationsPanel recommendations={clientRecommendationsMockData}/>
        ) : (
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="p-4">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <FontAwesomeIcon icon={faLightbulb} className="text-primary h-5 w-5" /> Just For You
                </CardTitle>
                 <CardDescription className="text-xs text-muted-foreground pt-1">Personalized recommendations and offers.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0"><p className="text-sm text-muted-foreground p-4 text-center">No recommendations at this time.</p></CardContent>
          </Card>
        )}
        <ReferralReviewCard />
      </div>
    </div>
  );
}
    
