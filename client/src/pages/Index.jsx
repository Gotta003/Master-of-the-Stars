import React from "react";
import { Link } from "react-router-dom";
import { Rocket, Users, Gamepad2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Particle background */}
      <div className="particles" />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-4 mb-8">
            <Rocket className="w-20 h-20 text-primary animate-float" />
            <h1 className="text-6xl md:text-8xl font-bold aurora-text">Cosmic Quest</h1>
          </div>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Embark on an epic multiplayer journey through space and time. 
            Gather your crew, explore mysterious scenarios, and uncover the secrets of the cosmos.
          </p>
        </div>

        {/* Game Mode Cards */}
        <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
          {/* Host Game */}
          <Card className="cosmic-glass border-primary/30 hover:scale-105 transition-cosmic group">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Host Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground text-lg">
                Create a cosmic lobby and lead your crew through thrilling adventures across the universe.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <span className="px-3 py-1 text-xs rounded-full cosmic-glass border border-primary/30">Create Lobby</span>
                <span className="px-3 py-1 text-xs rounded-full cosmic-glass border border-secondary/30">Choose Scenarios</span>
                <span className="px-3 py-1 text-xs rounded-full cosmic-glass border border-accent/30">Lead Team</span>
              </div>
              <Button 
                asChild 
                variant="hero" 
                size="xl" 
                className="w-full gap-3 group-hover:shadow-glow-primary"
              >
                <Link to="/host">
                  <Star className="w-5 h-5" />
                  Become Captain
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Join Game */}
          <Card className="cosmic-glass border-accent/30 hover:scale-105 transition-cosmic group">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                <Gamepad2 className="w-8 h-8 text-accent" />
              </div>
              <CardTitle className="text-2xl">Join Mission</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground text-lg">
                Join an existing cosmic mission and become part of an epic space-faring crew.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <span className="px-3 py-1 text-xs rounded-full cosmic-glass border border-accent/30">Enter Code</span>
                <span className="px-3 py-1 text-xs rounded-full cosmic-glass border border-secondary/30">Team Up</span>
                <span className="px-3 py-1 text-xs rounded-full cosmic-glass border border-primary/30">Explore</span>
              </div>
              <Button 
                asChild 
                variant="cosmic" 
                size="xl" 
                className="w-full gap-3 group-hover:shadow-glow-accent"
              >
                <Link to="/player">
                  <Rocket className="w-5 h-5" />
                  Join Crew
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            ✨ Real-time multiplayer • 🌌 Multiple cosmic scenarios • 🚀 Epic space adventures • 
            👥 Team-based gameplay • 🎮 Easy to join and play
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;