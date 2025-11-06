import React from 'react';
import { Card } from './ui/card';
import { Eye, Glasses, Contact, Wrench, Users, Sparkles } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Eye,
      title: 'Examen de vue',
      description: "Obtenez un diagnostic précis grâce à notre matériel moderne et à l'expertise de notre équipe.",
      image: 'https://images.unsplash.com/photo-1517948430535-1e2469d314fe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxleWUlMjBleGFtaW5hdGlvbnxlbnwwfHx8fDE3NjI0Mjc3OTB8MA&ixlib=rb-4.1.0&q=85',
      color: 'emerald',
    },
    {
      icon: Glasses,
      title: 'Vente de montures',
      description: 'Une sélection variée de montures pour hommes, femmes et enfants : classiques, modernes, premium et solaires.',
      image: 'https://images.unsplash.com/photo-1486250944723-86bca2b15b06?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxvcHRvbWV0cnl8ZW58MHx8fHwxNzYyNDI3Nzk2fDA&ixlib=rb-4.1.0&q=85',
      color: 'teal',
    },
    {
      icon: Contact,
      title: 'Lentilles de contact',
      description: 'Conseils, adaptation et vente de lentilles selon vos besoins.',
      image: 'https://images.unsplash.com/photo-1677773382668-8a84321836e9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxvcHRvbWV0cnl8ZW58MHx8fHwxNzYyNDI3Nzk2fDA&ixlib=rb-4.1.0&q=85',
      color: 'cyan',
    },
    {
      icon: Wrench,
      title: 'Réparation & ajustement',
      description: 'Ajustement de montures, changement de vis, réparation rapide.',
      color: 'sky',
    },
    {
      icon: Users,
      title: 'Conseils personnalisés',
      description: 'Nous vous aidons à trouver la monture la mieux adaptée à votre visage et à votre style.',
      color: 'indigo',
    },
    {
      icon: Sparkles,
      title: 'Collections exclusives',
      description: 'Découvrez nos marques premium et nos nouveautés en avant-première.',
      color: 'violet',
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Nos <span className="text-emerald-600">services optiques</span>
            </h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6" />
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Des services complets pour prendre soin de votre vision et de votre style
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border-slate-200"
                >
                  {service.image && (
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    </div>
                  )}
                  <div className="p-6">
                    <div
                      className={`w-14 h-14 bg-${service.color}-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className={`text-${service.color}-600`} size={28} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{service.description}</p>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl p-12 text-center shadow-xl">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Besoin d'un service personnalisé ?
            </h3>
            <p className="text-xl text-emerald-50 mb-6 max-w-2xl mx-auto">
              Notre équipe est à votre disposition pour répondre à toutes vos questions et vous conseiller.
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-colors inline-flex items-center gap-2"
            >
              Contactez-nous
              <Eye size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;