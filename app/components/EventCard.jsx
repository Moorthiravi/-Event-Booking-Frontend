import Link from "next/link";

export default function EventCard({ event }) {
    const eventDate = new Date(event.eventDate);
    const formattedDate = eventDate.toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
    });
    const formattedTime = eventDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
    });

    const statusColors = {
        pending: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
        approved: "bg-green-500/20 text-green-300 border-green-500/30",
        rejected: "bg-red-500/20 text-red-300 border-red-500/30",
    };

    return (
        <Link href={`/events/${event._id}`}>
            <div className="group relative overflow-hidden rounded-lg bg-white p-5 shadow-sm hover:shadow-md transition-shadow duration-150 border border-gray-200 transform transition-transform duration-200 hover:translate-x-2">
                {/* Status badge */}
                <div className="absolute top-3 right-3 z-10">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${event.status === 'approved' ? 'bg-green-50 text-green-700 border border-green-100' : event.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border border-yellow-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                        {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                    </span>
                </div>

                <div className="relative z-10">
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">
                        {event.title}
                    </h3>

                    <p className="text-slate-600 text-sm mb-3 line-clamp-2">
                        {event.description || "No description available"}
                    </p>

                    <div className="flex items-center gap-2 mb-2 text-sm text-slate-700">
                        <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>
                            {formattedDate} · {formattedTime}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 mb-3 text-sm text-slate-700">
                        <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{event.location}</span>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-sm text-slate-700">
                            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>
                                <span className="font-semibold text-slate-900">{event.availableSeats}</span> / {event.totalSeats} seats
                            </span>
                        </div>

                        <div className="text-teal-600 font-semibold group-hover:underline">
                            View Details →
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
