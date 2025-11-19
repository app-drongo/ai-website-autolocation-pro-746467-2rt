'use client';

import React from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Car, MapPin, Phone, Mail } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const navigate = useSmartNavigation();

  const companyLinks = [
    { label: 'À propos', href: '/about' },
    { label: 'Nos services', href: '/services' },
  ];

  const legalLinks = [
    { label: 'Conditions générales', href: '/terms' },
    { label: 'Politique de confidentialité', href: '/privacy' },
  ];

  const contactInfo = [
    { icon: MapPin, text: '123 Avenue des Champs-Élysées, 75008 Paris' },
    { icon: Phone, text: '+33 1 23 45 67 89' },
    { icon: Mail, text: 'contact@locationvoiture.fr' },
  ];

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-primary p-2 rounded-lg">
                <Car className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                <span data-editable="brandName">AutoLocation</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              <span data-editable="brandDescription">
                Votre partenaire de confiance pour la location de véhicules. Des voitures de
                qualité, un service exceptionnel, partout en France.
              </span>
            </p>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center text-primary hover:text-primary/80 transition-colors duration-200 text-sm font-medium"
            >
              Retour en haut ↑
            </button>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h3 className="text-foreground font-semibold text-base">
              <span data-editable="companyTitle">Entreprise</span>
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(link.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h3 className="text-foreground font-semibold text-base">
              <span data-editable="legalTitle">Légal</span>
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => navigate(link.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-foreground font-semibold text-base">
              <span data-editable="contactTitle">Contact</span>
            </h3>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <item.icon className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground text-sm leading-relaxed">
                    <span data-editable={`contact${index + 1}`}>{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-muted-foreground text-sm">
            <span data-editable="copyright">© 2024 AutoLocation. Tous droits réservés.</span>
          </p>
          <div className="flex items-center space-x-6">
            <button
              onClick={() => navigate('/terms')}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
            >
              CGU
            </button>
            <button
              onClick={() => navigate('/privacy')}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
            >
              Confidentialité
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
