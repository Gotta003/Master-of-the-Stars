import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/index";
import NotFound from "./pages/NotFound";
import LobbyCreation from "./components/game/LobbyCreation";
import ScenarioSelection from "./components/game/ScenarioSelection";
import GameBoard from "./components/game/GameBoard";
import Scenario2 from "./components/game/Scenario2";
import Scenario3 from "./components/game/Scenario3";
import Scenario4 from "./components/game/Scenario4";
import Scenario5 from "./components/game/Scenario5";
import Scenario6 from "./components/game/Scenario6";
import 'leaflet/dist/leaflet.css';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/host" element={<LobbyCreation />} />
          <Route path="/scenarios" element={<ScenarioSelection />} />
          <Route path="/game-board" element={<GameBoard/>}/>
          <Route path="/scenario2" element={<Scenario2/>}/>
          <Route path="/scenario3" element={<Scenario3/>}/>
          <Route path="/scenario4" element={<Scenario4/>}/>
          <Route path="/scenario5" element={<Scenario5/>}/>
          <Route path="/scenario6" element={<Scenario6/>}/>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;