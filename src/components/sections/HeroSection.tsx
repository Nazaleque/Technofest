import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, Shield, BookOpen } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

interface HeroSectionProps {
  onSectionChange?: (section: string) => void;
}

export function HeroSection({ onSectionChange }: HeroSectionProps) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleStartBudgetJourney = () => {
    if (!user) {
      navigate("/auth");
    } else if (onSectionChange) {
      onSectionChange("budget");
    }
  };

  const handleExploreMarketPrices = () => {
    if (onSectionChange) {
      onSectionChange("market");
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <div className="text-center py-12 bg-gradient-primary rounded-xl text-primary-foreground shadow-primary">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          PNG PriceWatch
        </h1>
        <p className="text-xl md:text-2xl mb-6 opacity-90">
          Financial Empowerment for Papua New Guinea
        </p>
        <p className="text-lg mb-8 opacity-80 max-w-2xl mx-auto px-4">
          Take control of your finances, understand market prices, and build a stronger financial future for you and your community.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
          <Button 
            size="lg" 
            className="text-lg px-8 bg-yellow-400 hover:bg-yellow-500 text-black"
            onClick={handleStartBudgetJourney}
          >
            Start Your Budget Journey
          </Button>
          <Button 
            size="lg" 
            className="text-lg px-8 bg-yellow-400 hover:bg-yellow-500 text-black"
            onClick={handleExploreMarketPrices}
          >
            Explore Market Prices
          </Button>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="text-center p-6 hover:shadow-card transition-shadow">
          <CardContent className="space-y-4">
            <div className="bg-gradient-primary p-3 rounded-full w-fit mx-auto">
              <TrendingUp className="h-8 w-8 text-primary-foreground" />
            </div>
            <h3 className="font-bold text-lg">My Budget</h3>
            <p className="text-muted-foreground">
              Track income, expenses, and set financial goals with our easy-to-use budgeting tools.
            </p>
          </CardContent>
        </Card>

        <Card className="text-center p-6 hover:shadow-card transition-shadow">
          <CardContent className="space-y-4">
            <div className="bg-gradient-success p-3 rounded-full w-fit mx-auto">
              <Users className="h-8 w-8 text-success-foreground" />
            </div>
            <h3 className="font-bold text-lg">Market Check</h3>
            <p className="text-muted-foreground">
              Compare prices from your community and find the best deals on essential items.
            </p>
          </CardContent>
        </Card>

        <Card className="text-center p-6 hover:shadow-card transition-shadow">
          <CardContent className="space-y-4">
            <div className="bg-gradient-secondary p-3 rounded-full w-fit mx-auto">
              <Shield className="h-8 w-8 text-accent" />
            </div>
            <h3 className="font-bold text-lg">Know Your Rights</h3>
            <p className="text-muted-foreground">
              Understand pricing regulations and report unfair practices to protect your community.
            </p>
          </CardContent>
        </Card>

        <Card className="text-center p-6 hover:shadow-card transition-shadow">
          <CardContent className="space-y-4">
            <div className="bg-accent p-3 rounded-full w-fit mx-auto">
              <BookOpen className="h-8 w-8 text-accent-foreground" />
            </div>
            <h3 className="font-bold text-lg">Learn & Grow</h3>
            <p className="text-muted-foreground">
              Access educational resources to improve your financial knowledge and skills.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Mission Statement */}
      <Card className="bg-gradient-secondary p-8 text-center">
        <CardContent>
          <h2 className="text-2xl font-bold text-accent mb-4">
            Our Mission
          </h2>
          <p className="text-lg text-accent/90 max-w-3xl mx-auto leading-relaxed">
            We believe that financial empowerment starts with understanding. PNG PriceWatch helps you 
            take control of your finances, make informed purchasing decisions, and build a stronger 
            economic future for Papua New Guinea.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}