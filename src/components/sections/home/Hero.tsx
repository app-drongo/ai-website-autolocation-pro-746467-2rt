'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Car, MapPin, Calendar, Users, Star, ArrowRight, Play } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface HeroConfig {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  primaryCta: string;
  primaryCtaHref: string;
  secondaryCta: string;
  secondaryCtaHref: string;
  features: Array<{
    icon: string;
    text: string;
  }>;
  stats: Array<{
    number: string;
    label: string;
  }>;
  backgroundImage?: string;
}

const defaultConfig: HeroConfig = {
  badge: 'Agence de Location #1',
  title: 'Louez Votre Voiture Idéale en Quelques Clics',
  subtitle: 'Découvrez notre flotte premium',
  description:
    'Plus de 500 véhicules disponibles dans toute la France. Réservation instantanée, prix transparents et service client 24/7 pour tous vos déplacements.',
  primaryCta: 'Réserver Maintenant',
  primaryCtaHref: '#booking',
  secondaryCta: 'Voir la Flotte',
  secondaryCtaHref: '#fleet',
  features: [
    { icon: 'car', text: '500+ Véhicules' },
    { icon: 'map', text: '50+ Agences' },
    { icon: 'calendar', text: 'Réservation 24/7' },
    { icon: 'users', text: 'Service Premium' },
  ],
  stats: [
    { number: '50K+', label: 'Clients Satisfaits' },
    { number: '4.9', label: 'Note Moyenne' },
    { number: '24/7', label: 'Support Client' },
  ],
};

const iconMap = {
  car: Car,
  map: MapPin,
  calendar: Calendar,
  users: Users,
};

export default function Hero({ config = defaultConfig }: { config?: HeroConfig }) {
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const backgroundImages = [
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  ];

  useEffect(() => {
    setIsVisible(true);

    // Background image rotation
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleVideoPlay = () => {
    // Video modal logic would go here
    console.log('Play video');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Badge */}
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
                <Star className="w-4 h-4 mr-2 text-yellow-500 fill-current" />
                <span data-editable="badge">{config.badge}</span>
              </Badge>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                <span data-editable="title">{config.title}</span>
              </h1>
              <p className="text-xl md:text-2xl text-primary font-semibold">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold group"
                onClick={() => navigate(config.primaryCtaHref)}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
              >
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg font-semibold group border-2"
                onClick={() => navigate(config.secondaryCtaHref)}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {config.features.map((feature, index) => {
                const IconComponent = iconMap[feature.icon as keyof typeof iconMap] || Car;
                return (
                  <div
                    key={index}
                    className={`flex flex-col items-center text-center p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50 transition-all duration-500 hover:bg-card/80 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <IconComponent className="w-8 h-8 text-primary mb-2" />
                    <span
                      className="text-sm font-medium text-foreground"
                      data-editable={`feature-${index}-text`}
                    >
                      {feature.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Stats & Video */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-4">
              {config.stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-lg p-6 text-center hover:bg-card/90 transition-all duration-300 hover:scale-105"
                >
                  <div
                    className="text-3xl font-bold text-primary mb-2"
                    data-editable={`stat-${index}-number`}
                  >
                    {stat.number}
                  </div>
                  <div
                    className="text-sm text-muted-foreground font-medium"
                    data-editable={`stat-${index}-label`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Video Preview */}
            <div className="relative rounded-xl overflow-hidden bg-card/50 backdrop-blur-sm border border-border/50 aspect-video group cursor-pointer hover:scale-105 transition-transform duration-300">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)`,
                }}
              />
              <div className="absolute inset-0 bg-background/60 group-hover:bg-background/40 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  className="rounded-full w-16 h-16 p-0 group-hover:scale-110 transition-transform duration-300"
                  onClick={handleVideoPlay}
                >
                  <Play className="w-6 h-6 ml-1" />
                </Button>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-semibold text-lg drop-shadow-lg">
                  Découvrez Notre Flotte Premium
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-20 h-20 bg-primary/10 rounded-full animate-pulse hidden lg:block" />
      <div className="absolute bottom-40 left-10 w-16 h-16 bg-accent/10 rounded-full animate-pulse hidden lg:block" />
    </section>
  );
}
