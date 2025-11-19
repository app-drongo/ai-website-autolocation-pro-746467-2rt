'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Car,
  Shield,
  Users,
  Star,
  Send,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface ContactConfig {
  title: string;
  subtitle: string;
  description: string;
  formTitle: string;
  formSubtitle: string;
  submitButtonText: string;
  successMessage: string;
  errorMessage: string;
  contactInfo: {
    address: string;
    phone: string;
    email: string;
    hours: string;
  };
  services: string[];
  features: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  stats: Array<{
    number: string;
    label: string;
  }>;
}

const defaultConfig: ContactConfig = {
  title: 'Contactez-Nous',
  subtitle: 'Votre Location de Voiture Simplifiée',
  description:
    "Notre équipe d'experts est là pour vous accompagner dans le choix de votre véhicule. Contactez-nous dès maintenant pour une réservation rapide et personnalisée.",
  formTitle: 'Demande de Réservation',
  formSubtitle: 'Remplissez ce formulaire et nous vous recontacterons dans les plus brefs délais',
  submitButtonText: 'Envoyer la Demande',
  successMessage: 'Votre demande a été envoyée avec succès ! Nous vous recontacterons rapidement.',
  errorMessage: "Une erreur s'est produite. Veuillez réessayer.",
  contactInfo: {
    address: '123 Avenue des Champs-Élysées, 75008 Paris',
    phone: '+33 1 23 45 67 89',
    email: 'contact@locationvoiture.fr',
    hours: 'Lun-Dim: 7h00 - 22h00',
  },
  services: [
    'Location courte durée',
    'Location longue durée',
    'Véhicules de luxe',
    'Utilitaires',
    'Véhicules électriques',
    'Service avec chauffeur',
  ],
  features: [
    {
      icon: 'car',
      title: 'Flotte Moderne',
      description: 'Plus de 500 véhicules récents et entretenus',
    },
    {
      icon: 'shield',
      title: 'Assurance Incluse',
      description: 'Couverture complète pour votre tranquillité',
    },
    {
      icon: 'users',
      title: 'Service Client 24/7',
      description: 'Une équipe disponible à tout moment',
    },
  ],
  stats: [
    { number: '15+', label: "Années d'expérience" },
    { number: '50K+', label: 'Clients satisfaits' },
    { number: '500+', label: 'Véhicules disponibles' },
    { number: '24/7', label: 'Support client' },
  ],
};

export default function Contact({ config = defaultConfig }: { config?: ContactConfig }) {
  const navigate = useSmartNavigation();
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Reset form on success
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
      setSubmitStatus('success');
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'car':
        return <Car className="w-6 h-6" />;
      case 'shield':
        return <Shield className="w-6 h-6" />;
      case 'users':
        return <Users className="w-6 h-6" />;
      default:
        return <Car className="w-6 h-6" />;
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <span data-editable="title">{config.title}</span>
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            <span data-editable="subtitle">{config.subtitle}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {config.stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                <span data-editable={`stat-${index}-number`}>{stat.number}</span>
              </div>
              <div className="text-sm text-muted-foreground">
                <span data-editable={`stat-${index}-label`}>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-6">
              <h3 className="text-2xl font-bold text-card-foreground mb-2">
                <span data-editable="formTitle">{config.formTitle}</span>
              </h3>
              <p className="text-muted-foreground">
                <span data-editable="formSubtitle">{config.formSubtitle}</span>
              </p>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-form-id="691e3a8aae851aece9f3af90"
              >
                {/* Name Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">Prénom *</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="bg-background border-input"
                      placeholder="Votre prénom"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Nom *</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="bg-background border-input"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-background border-input"
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="bg-background border-input"
                      placeholder="+33 1 23 45 67 89"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-2">
                  <Label htmlFor="service">Type de service</Label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Sélectionnez un service</option>
                    {config.services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="Décrivez vos besoins de location..."
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      <span data-editable="submitButtonText">{config.submitButtonText}</span>
                    </>
                  )}
                </Button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="flex items-center gap-2 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    <p className="text-green-800 dark:text-green-200 text-sm">
                      <span data-editable="successMessage">{config.successMessage}</span>
                    </p>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="flex items-center gap-2 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                    <p className="text-red-800 dark:text-red-200 text-sm">
                      <span data-editable="errorMessage">{config.errorMessage}</span>
                    </p>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-6">
                  Informations de Contact
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-card-foreground">Adresse</p>
                      <p className="text-muted-foreground text-sm">
                        <span data-editable="contactAddress">{config.contactInfo.address}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-card-foreground">Téléphone</p>
                      <p className="text-muted-foreground text-sm">
                        <span data-editable="contactPhone">{config.contactInfo.phone}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-card-foreground">Email</p>
                      <p className="text-muted-foreground text-sm">
                        <span data-editable="contactEmail">{config.contactInfo.email}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-card-foreground">Horaires</p>
                      <p className="text-muted-foreground text-sm">
                        <span data-editable="contactHours">{config.contactInfo.hours}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-foreground">Pourquoi Nous Choisir ?</h3>
              <div className="space-y-4">
                {config.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-card rounded-lg border border-border"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-primary">{getIcon(feature.icon)}</div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-card-foreground mb-1">
                        <span data-editable={`feature-${index}-title`}>{feature.title}</span>
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        <span data-editable={`feature-${index}-description`}>
                          {feature.description}
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rating */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="font-semibold mb-1">4.9/5 - Excellence Client</p>
                <p className="text-primary-foreground/80 text-sm">
                  Basé sur plus de 10,000 avis clients
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
