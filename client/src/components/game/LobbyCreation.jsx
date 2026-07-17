import React, { useState } from "react";
import { Rocket, Users, Play, Crown, Gamepad2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import ScenarioSelection from "./ScenarioSelection";
import { useGame } from "@/context/GameContext";

export default function LobbyCreation() {
  const { players, gameStarted, startGame, addPlayer } = useGame();
  const [playerName, setPlayerName] = useState("");
  const [playerImage, setPlayerImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const { toast } = useToast();

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid File",
          description: "Please upload an image file",
          variant: "destructive",
        });
        return;
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Please choose an image smaller than 5MB",
          variant: "destructive",
        });
        return;
      }

      setPlayerImage(file);
      
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const removeImage = () => {
    setPlayerImage(null);
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImagePreview(null);
  };

  const handleAddPlayer = () => {
    if (!playerName.trim()) {
      toast({
        title: "Name Required",
        description: "Please enter a player name",
        variant: "destructive",
      });
      return;
    }
    
    addPlayer(playerName, playerImage);
    setPlayerName("");
    setPlayerImage(null);
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImagePreview(null);
    
    toast({
      title: "Player Added!",
      description: `${playerName} joined the mission`,
    });
  };

  const handleStartGame = () => {
    if (players.length === 0) {
      toast({
        title: "No Players",
        description: "Add at least one player to start",
        variant: "destructive",
      });
      return;
    }
    
    startGame();
    toast({
      title: "Game Starting!",
      description: "Launching into the cosmos...",
    });
  };

  if (gameStarted) {
    return <ScenarioSelection />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Particle background */}
      <div className="particles" />
      
      <div className="relative z-10 container mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <Rocket className="w-12 h-12 text-primary animate-float" />
            <h1 className="text-6xl font-bold aurora-text">Cosmic Lobby</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Welcome to the command center, Captain. Gather your crew and prepare for an epic journey through the cosmos.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Add Player Section */}
          <Card className="cosmic-glass border-primary/30">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center gap-3 justify-center text-2xl">
                Add Players
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-6">
                {/* Name Input */}
                <div className="flex items-center justify-center gap-4">
                  <input
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddPlayer()}
                    placeholder="Enter player name..."
                    className="px-4 py-2 rounded-lg border border-primary/30 bg-background/50 text-lg flex-1 max-w-md"
                  />
                </div>

                {/* Image Upload Section */}
                <div className="space-y-4">
                  {!imagePreview ? (
                    <div className="border-2 border-dashed border-primary/30 rounded-lg p-6 hover:border-primary/50 transition-colors">
                      <label className="cursor-pointer flex flex-col items-center gap-2">
                        <Upload className="w-8 h-8 text-primary" />
                        <span className="text-lg">Upload Player Image</span>
                        <span className="text-sm text-muted-foreground">Click to select an image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  ) : (
                    <div className="relative inline-block">
                      <div className="relative group">
                        <img
                          src={imagePreview}
                          alt="Player preview"
                          className="w-32 h-32 rounded-full object-cover border-4 border-primary/50 shadow-lg"
                        />
                        <button
                          onClick={removeImage}
                          className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        Click the X to remove image
                      </p>
                    </div>
                  )}
                </div>

                {/* Add Player Button */}
                <Button
                  onClick={handleAddPlayer}
                  variant="cosmic"
                  size="lg"
                  className="gap-2"
                >
                  <Users className="w-5 h-5" />
                  Add Player
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Players Section */}
          <Card className="cosmic-glass border-secondary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Users className="w-6 h-6 text-secondary" />
                Crew Members ({players.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {players.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-8xl mb-6 animate-float">🚀</div>
                  <p className="text-2xl text-muted-foreground mb-2">No crew members yet...</p>
                  <p className="text-muted-foreground">Add players above to assemble your team</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {players.map((player, index) => (
                    <Card
                      key={player.id}
                      className={`relative transition-cosmic hover:scale-105 ${
                        index === 0
                          ? "cosmic-glass border-warning/50 shadow-glow-secondary"
                          : "cosmic-glass border-accent/30"
                      }`}
                    >
                      <CardContent className="p-4 text-center">
                        <div className="mb-3 flex justify-center">
                          {player.image ? (
                            <img
                              src={player.image}
                              alt={player.name}
                              className="w-16 h-16 rounded-full object-cover border-2 border-accent"
                            />
                          ) : (
                            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center border-2 border-accent">
                              <Gamepad2 className="w-8 h-8 text-accent" />
                            </div>
                          )}
                        </div>
                        <h3 className="font-bold text-lg mb-1">{player.name}</h3>
                        <p className="text-muted-foreground text-sm mb-2">{player.score} points</p>
                        {index === 0 && (
                          <Badge variant="outline" className="border-warning/50 text-warning">
                            <Crown className="w-3 h-3 mr-1" />
                            Captain
                          </Badge>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Launch Button */}
          <div className="text-center">
            <Button
              onClick={handleStartGame}
              disabled={players.length === 0}
              variant="hero"
              size="xl"
              className="gap-3 min-w-[280px]"
            >
              <Play className="w-6 h-6" />
              {players.length === 0 ? "Add Players First..." : "Launch Mission"}
            </Button>
            
            {players.length === 0 && (
              <p className="text-muted-foreground mt-4 text-lg">
                At least one crew member is required to begin the cosmic journey
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}