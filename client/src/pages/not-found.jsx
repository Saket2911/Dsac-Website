import React from "react";
import { Link } from "wouter";
import { Button } from "../components/ui/button";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] w-full flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <Compass className="h-10 w-10 text-primary" />
      </div>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-2">
        404
      </p>
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
        Page not found
      </h1>
      <p className="text-muted-foreground max-w-md mb-8">
        The page you are looking for does not exist or has moved.
      </p>
      <Button asChild className="bg-primary hover:bg-secondary text-white rounded-full px-6">
        <Link href="/">Back to Home</Link>
      </Button>
    </div>
  );
}
