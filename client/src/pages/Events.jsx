import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Calendar as CalendarIcon,
  MapPin,
  Clock,
  Users,
  Trophy,
  Sparkles,
  Play,
  History,
  CheckCircle2,
} from "lucide-react";
import { Calendar } from "../components/ui/calendar";

const tabs = [
  {
    key: "flagship",
    label: "Flagship",
    icon: <Trophy className="w-4 h-4" />,
  },
  {
    key: "ongoing",
    label: "Ongoing",
    icon: <Play className="w-4 h-4" />,
  },
  {
    key: "upcoming",
    label: "Upcoming",
    icon: <CalendarIcon className="w-4 h-4" />,
  },
  {
    key: "past",
    label: "Past",
    icon: <History className="w-4 h-4" />,
  },
];

const eventsByCategory = {
  flagship: [
    {
      id: 101,
      title: "Codezee – The Ultimate Coding Challenge",
      date: "2027-03-20",
      time: "10:00 AM - 5:00 PM",
      location: "Main Auditorium",
      type: "Flagship Event",
      attendees: 200,
      description:
        "Codezee is DSAC's flagship coding competition for second-year students. It tests data structures, algorithms, and problem-solving skills with curated challenges.",
    },
    {
      id: 102,
      title: "Tech Savishkaar – National Level Hackathon",
      date: "2027-04-10",
      time: "9:00 AM - 9:00 PM",
      location: "Innovation Hub / Virtual",
      type: "National Level",
      attendees: 500,
      description:
        "Tech Savishkaar is DSAC's national-level hackathon. Teams build solutions to real problems in a limited time, with mentorship and industry insights.",
    },
  ],
  ongoing: [],
  upcoming: [
    {
      id: 1,
      title: "Intro to System Design",
      date: "2027-01-15",
      time: "4:00 PM - 6:00 PM",
      location: "Seminar Hall B / Virtual",
      type: "Workshop",
      attendees: 85,
      description:
        "Learn the fundamentals of designing scalable, distributed systems from industry experts.",
    },
    {
      id: 2,
      title: "Hackathon Prep Session",
      date: "2027-01-22",
      time: "5:30 PM - 7:30 PM",
      location: "Lab 304",
      type: "Meetup",
      attendees: 42,
      description:
        "Brainstorming and team formation for the upcoming state-level hackathon.",
    },
    {
      id: 3,
      title: "Alumni AMA: Landing FAANG Internships",
      date: "2027-02-05",
      time: "7:00 PM - 8:30 PM",
      location: "Virtual (Zoom)",
      type: "Talk",
      attendees: 156,
      description:
        "Q&A session with recent graduates who secured internships at top tech companies.",
    },
  ],
  past: [],
};

const STORAGE_KEY = "dsac_event_rsvps";

function loadRsvps() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

const getBadgeStyle = (type) => {
  switch (type) {
    case "Flagship Event":
      return "bg-amber-100 text-amber-800 border border-amber-300 hover:bg-amber-100";
    case "National Level":
      return "bg-purple-100 text-purple-800 border border-purple-300 hover:bg-purple-100";
    default:
      return "bg-secondary/10 text-secondary";
  }
};

const getBadgeIcon = (type) => {
  switch (type) {
    case "Flagship Event":
      return <Trophy className="w-3 h-3 mr-1" />;
    case "National Level":
      return <Sparkles className="w-3 h-3 mr-1" />;
    default:
      return null;
  }
};

const formatEventDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

function EventCard({ event, isFlagship, isRegistered, onToggleRsvp }) {
  const parts = formatEventDate(event.date).split(" ");
  const weekday = parts[0].replace(",", "");
  const month = parts[1];
  const day = parts[2].replace(",", "");

  return (
    <Card
      className={`border-border/50 shadow-sm transition-all duration-300 ${
        isFlagship
          ? "hover:shadow-lg hover:border-primary/30"
          : "hover:shadow-md"
      }`}
    >
      <CardContent className="p-0 flex flex-col md:flex-row">
        <div
          className={`md:border-r border-b md:border-b-0 border-border/50 p-6 flex md:flex-col items-center justify-center gap-2 md:gap-0 md:min-w-[140px] shrink-0 ${
            isFlagship ? "bg-gradient-to-b from-amber-50 to-card/50" : "bg-card/50"
          }`}
        >
          <span
            className={`text-sm font-bold uppercase ${
              isFlagship ? "text-amber-600" : "text-primary"
            }`}
          >
            {month}
          </span>
          <span className="text-3xl md:text-4xl font-bold text-foreground">
            {day}
          </span>
          <span className="text-xs text-muted-foreground">{weekday}</span>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <div className="flex justify-between items-start gap-2 mb-2">
            <Badge
              className={`${getBadgeStyle(event.type)} mb-2 flex items-center`}
            >
              {getBadgeIcon(event.type)}
              {event.type}
            </Badge>
            {isRegistered && (
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-none gap-1">
                <CheckCircle2 className="w-3 h-3" /> Registered
              </Badge>
            )}
          </div>

          <h3 className="text-xl font-bold text-foreground mb-2">
            {event.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 flex-1">
            {event.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm font-medium text-foreground/80 mb-6">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" /> {event.time}
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" /> {event.location}
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />{" "}
              {isFlagship
                ? `${event.attendees}+ Expected`
                : `${event.attendees} Attending`}
            </div>
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-primary" />{" "}
              {formatEventDate(event.date)}
            </div>
          </div>

          <div className="flex gap-3 mt-auto">
            <Button
              variant={isRegistered ? "outline" : "default"}
              className={
                !isRegistered ? "bg-primary hover:bg-secondary text-white" : ""
              }
              onClick={onToggleRsvp}
            >
              {isRegistered
                ? isFlagship
                  ? "Cancel Registration"
                  : "Cancel RSVP"
                : isFlagship
                  ? "Register Interest"
                  : "RSVP Now"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState({ category }) {
  return (
    <Card className="border-border/50 border-dashed shadow-none">
      <CardContent className="py-16 flex flex-col items-center justify-center text-center">
        <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
          {category === "ongoing" ? (
            <Play className="w-6 h-6 text-muted-foreground" />
          ) : (
            <History className="w-6 h-6 text-muted-foreground" />
          )}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">
          No {category} events
        </h3>
        <p className="text-muted-foreground text-sm max-w-xs">
          {category === "ongoing"
            ? "There are no events currently in progress. Check back soon!"
            : "Past events will appear here once they have concluded."}
        </p>
      </CardContent>
    </Card>
  );
}

export default function Events() {
  const [date, setDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState("flagship");
  const [rsvps, setRsvps] = useState(loadRsvps);
  const currentEvents = eventsByCategory[activeTab];

  const toggleRsvp = (eventId) => {
    setRsvps((prev) => {
      const next = { ...prev, [eventId]: !prev[eventId] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage can be unavailable in private mode.
      }
      return next;
    });
  };

  const allEvents = Object.values(eventsByCategory).flat();
  const eventDates = allEvents.map(
    (event) => new Date(`${event.date}T00:00:00`),
  );

  return (
    <div className="pt-6 pb-10 space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">
          Club Events
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Workshops, meetups, and talks to accelerate your learning.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`
              flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium
              whitespace-nowrap transition-all duration-300 border
              ${
                activeTab === tab.key
                  ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                  : "bg-card text-muted-foreground border-border/50 hover:bg-muted hover:text-foreground hover:border-border"
              }
            `}
          >
            {tab.icon}
            {tab.label}
            {eventsByCategory[tab.key].length > 0 && (
              <span
                className={`ml-1 text-xs rounded-full px-1.5 py-0.5 ${
                  activeTab === tab.key
                    ? "bg-white/20 text-white"
                    : "bg-muted-foreground/10 text-muted-foreground"
                }`}
              >
                {eventsByCategory[tab.key].length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div
            key={activeTab}
            className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300"
          >
            {currentEvents.length > 0 ? (
              currentEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  isFlagship={activeTab === "flagship"}
                  isRegistered={Boolean(rsvps[event.id])}
                  onToggleRsvp={() => toggleRsvp(event.id)}
                />
              ))
            ) : (
              <EmptyState category={activeTab} />
            )}
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card className="border-border/50 shadow-sm sticky top-24">
            <CardHeader>
              <CardTitle className="font-serif">Calendar</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center pb-6">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border-border/50"
                modifiers={{ event: eventDates }}
                modifiersStyles={{
                  event: {
                    fontWeight: "bold",
                    backgroundColor: "hsl(var(--primary)/0.2)",
                    color: "hsl(var(--primary))",
                  },
                }}
              />
            </CardContent>
            <div className="bg-card/50 p-4 border-t border-border/50 text-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-primary/20 border border-primary"></div>
                <span className="text-muted-foreground">Event Scheduled</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-foreground border border-foreground"></div>
                <span className="text-muted-foreground">Selected Date</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
