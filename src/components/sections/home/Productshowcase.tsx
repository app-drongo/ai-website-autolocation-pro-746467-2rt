'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import {
  Car,
  Users,
  Fuel,
  Settings,
  Shield,
  Star,
  ChevronLeft,
  ChevronRight,
  Play,
  Check,
} from 'lucide-react';

interface VehicleFeature {
  icon: React.ReactNode;
  label: string;
  value: string;
}

interface Vehicle {
  id: string;
  name: string;
  category: string;
  image: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviews: number;
  features: VehicleFeature[];
  highlights: string[];
  badge?: string;
  isPopular?: boolean;
}

const defaultConfig = {
  title: 'Nos Véhicules Premium',
  subtitle: 'Découvrez notre flotte de véhicules soigneusement sélectionnés',
  ctaText: 'Réserver Maintenant',
  ctaHref: '#booking',
  secondaryCtaText: 'Voir Détails',
  secondaryCtaHref: '#details',
  viewAllText: 'Voir Tous les Véhicules',
  viewAllHref: '/vehicles',
};

export default function Productshowcase() {
  const navigate = useSmartNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const vehicles: Vehicle[] = [
    {
      id: '1',
      name: 'BMW Série 3',
      category: 'Berline Premium',
      image: '/api/placeholder/600/400',
      price: '89€',
      originalPrice: '120€',
      rating: 4.9,
      reviews: 127,
      badge: 'Populaire',
      isPopular: true,
      features: [
        { icon: <Users className="w-4 h-4" />, label: 'Passagers', value: '5' },
        { icon: <Settings className="w-4 h-4" />, label: 'Transmission', value: 'Auto' },
        { icon: <Fuel className="w-4 h-4" />, label: 'Carburant', value: 'Essence' },
        { icon: <Shield className="w-4 h-4" />, label: 'Assurance', value: 'Incluse' },
      ],
      highlights: ['GPS intégré', 'Climatisation', 'Bluetooth', 'Caméra de recul'],
    },
    {
      id: '2',
      name: 'Mercedes Classe A',
      category: 'Compacte Luxe',
      image: '/api/placeholder/600/400',
      price: '75€',
      rating: 4.8,
      reviews: 89,
      badge: 'Nouveau',
      features: [
        { icon: <Users className="w-4 h-4" />, label: 'Passagers', value: '5' },
        { icon: <Settings className="w-4 h-4" />, label: 'Transmission', value: 'Auto' },
        { icon: <Fuel className="w-4 h-4" />, label: 'Carburant', value: 'Hybride' },
        { icon: <Shield className="w-4 h-4" />, label: 'Assurance', value: 'Incluse' },
      ],
      highlights: [
        'Écran tactile',
        'Sièges chauffants',
        'Aide au stationnement',
        'Système audio premium',
      ],
    },
    {
      id: '3',
      name: 'Audi Q5',
      category: 'SUV Premium',
      image: '/api/placeholder/600/400',
      price: '110€',
      rating: 4.9,
      reviews: 156,
      features: [
        { icon: <Users className="w-4 h-4" />, label: 'Passagers', value: '7' },
        { icon: <Settings className="w-4 h-4" />, label: 'Transmission', value: 'Auto' },
        { icon: <Fuel className="w-4 h-4" />, label: 'Carburant', value: 'Diesel' },
        { icon: <Shield className="w-4 h-4" />, label: 'Assurance', value: 'Incluse' },
      ],
      highlights: [
        'Traction intégrale',
        'Toit panoramique',
        'Système de navigation',
        'Coffre spacieux',
      ],
    },
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % vehicles.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, vehicles.length]);

  const nextVehicle = () => {
    setCurrentIndex(prev => (prev + 1) % vehicles.length);
    setIsAutoPlaying(false);
  };

  const prevVehicle = () => {
    setCurrentIndex(prev => (prev - 1 + vehicles.length) % vehicles.length);
    setIsAutoPlaying(false);
  };

  const currentVehicle = vehicles[currentIndex];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Car className="w-4 h-4 mr-2" />
            <span data-editable="badgeText">Flotte Premium</span>
          </Badge>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">{defaultConfig.title}</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{defaultConfig.subtitle}</span>
          </p>
        </div>

        {/* Main Showcase */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Vehicle Image & Navigation */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-card shadow-2xl">
              <img
                src={currentVehicle.image}
                alt={currentVehicle.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                {currentVehicle.badge && (
                  <Badge
                    variant={currentVehicle.isPopular ? 'default' : 'secondary'}
                    className="shadow-lg"
                  >
                    {currentVehicle.badge}
                  </Badge>
                )}
                {currentVehicle.originalPrice && (
                  <Badge variant="destructive" className="shadow-lg">
                    Promo
                  </Badge>
                )}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevVehicle}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-background transition-colors"
                aria-label="Véhicule précédent"
              >
                <ChevronLeft className="w-6 h-6 text-foreground" />
              </button>

              <button
                onClick={nextVehicle}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-background transition-colors"
                aria-label="Véhicule suivant"
              >
                <ChevronRight className="w-6 h-6 text-foreground" />
              </button>

              {/* Play Button for Virtual Tour */}
              <button className="absolute bottom-4 right-4 w-14 h-14 bg-primary/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-primary transition-colors group">
                <Play className="w-6 h-6 text-primary-foreground ml-1 group-hover:scale-110 transition-transform" />
              </button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 gap-2">
              {vehicles.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setIsAutoPlaying(false);
                  }}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-primary w-8'
                      : 'bg-muted hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Voir véhicule ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="outline">{currentVehicle.category}</Badge>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{currentVehicle.rating}</span>
                  <span className="text-muted-foreground">({currentVehicle.reviews} avis)</span>
                </div>
              </div>

              <h3 className="text-3xl font-bold text-foreground mb-4">{currentVehicle.name}</h3>

              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-primary">{currentVehicle.price}</span>
                <span className="text-muted-foreground">/jour</span>
                {currentVehicle.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    {currentVehicle.originalPrice}
                  </span>
                )}
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {currentVehicle.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-card rounded-lg border">
                  <div className="text-primary">{feature.icon}</div>
                  <div>
                    <div className="text-sm text-muted-foreground">{feature.label}</div>
                    <div className="font-semibold text-foreground">{feature.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Équipements inclus</h4>
              <div className="grid grid-cols-2 gap-2">
                {currentVehicle.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="flex-1"
                onClick={() => navigate(defaultConfig.ctaHref)}
                data-editable-href="ctaHref"
                data-href={defaultConfig.ctaHref}
              >
                <span data-editable="ctaText">{defaultConfig.ctaText}</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="flex-1"
                onClick={() => navigate(defaultConfig.secondaryCtaHref)}
                data-editable-href="secondaryCtaHref"
                data-href={defaultConfig.secondaryCtaHref}
              >
                <span data-editable="secondaryCtaText">{defaultConfig.secondaryCtaText}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Vehicle Grid Preview */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {vehicles.map((vehicle, index) => (
            <Card
              key={vehicle.id}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                index === currentIndex ? 'ring-2 ring-primary shadow-lg' : 'hover:shadow-md'
              }`}
              onClick={() => {
                setCurrentIndex(index);
                setIsAutoPlaying(false);
              }}
            >
              <CardContent className="p-4">
                <div className="aspect-video rounded-lg overflow-hidden mb-4">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-foreground">{vehicle.name}</h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{vehicle.rating}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground">{vehicle.category}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="font-bold text-primary">{vehicle.price}</span>
                      <span className="text-xs text-muted-foreground">/jour</span>
                    </div>
                    {vehicle.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {vehicle.badge}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            onClick={() => navigate(defaultConfig.viewAllHref)}
            data-editable-href="viewAllHref"
            data-href={defaultConfig.viewAllHref}
          >
            <span data-editable="viewAllText">{defaultConfig.viewAllText}</span>
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
