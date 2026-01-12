"use client";

import Link from "next/link";
import EventCard from "./components/EventCard";
import { useState, useEffect } from "react";
import axiosInstance from "../utils/axiosInstance";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axiosInstance.get("/api/events");
        // Show only approved events on home page, limit to 6
        setEvents(response.data);
      } catch (error) {
        console.error("Failed to fetch events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="relative container mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Find Local Meetups</h1>
          <p className="text-lg text-slate-700 mb-8 max-w-3xl mx-auto">Gatherly helps you discover and join small meetups and events near you. Simple, clean, and easy to use.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/events" className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-md font-semibold text-base transition-colors duration-150">Browse</Link>
            <Link href="/register" className="px-6 py-3 bg-white border border-gray-200 text-slate-800 rounded-md font-semibold text-base hover:bg-gray-50 transition-colors duration-150">Get Started</Link>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="container mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Featured</h2>
          <Link href="/events" className="text-teal-600 hover:underline font-medium flex items-center gap-2 transition-colors">
            View All
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-teal-600"></div>
            <p className="text-slate-500 text-lg mt-4">Loading events...</p>
          </div>
        ) : events.length > 0 ? (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-slate-500 text-lg">No events available at the moment. Check back soon!</p>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Why Choose Gatherly?</h2>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
          <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2 text-slate-900">Easy Booking</h3>
            <p className="text-slate-600">Book your spot quickly and get instant confirmation.</p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2 text-slate-900">Verified Events</h3>
            <p className="text-slate-600">We surface events that are curated for quality and safety.</p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2 text-slate-900">Digital Tickets</h3>
            <p className="text-slate-600">Receive your ticket instantly and show it from your phone.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
