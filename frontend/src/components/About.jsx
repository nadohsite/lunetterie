import React from 'react';
import { Card } from './ui/card';
import { Shield, Heart, Award, Users } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Shield,
      title: 'Examens précis',
      description: 'Des diagnostics précis grâce à notre matériel moderne',
    },
    {
      icon: Heart,
      title: 'Conseils personnalisés',
      description: 'Un accompagnement sur mesure pour chaque client',
    },
    {
      icon: Award,
      title: 'Qualité premium',
      description: 'Des montures tendance et durables soigneusement sélectionnées',
    },
    {
      icon: Users,
      title: 'Service chaleureux',
      description: 'Une équipe passionnée à votre écoute',
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Une lunetterie moderne au service de
              <span className="text-emerald-600"> votre vision</span>
            </h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6" />
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Bienvenue dans notre espace optique où le style rencontre la précision.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Notre engagement</h3>
              <p className="text-lg text-slate-700 mb-4 leading-relaxed">
                Notre équipe de professionnels passionnés vous accompagne dans la sélection de montures adaptées à votre personnalité, votre confort et votre budget.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                Nous mettons un point d'honneur à offrir une expérience exceptionnelle où chaque détail compte, de l'examen de vue à l'ajustement final de vos lunettes.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl p-8 text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Nos opticiens diplômés</h3>
              <p className="text-lg leading-relaxed">
                Notre équipe d'experts certifiés est à votre écoute pour vous garantir une vision claire au quotidien et vous conseiller sur les meilleures solutions adaptées à vos besoins.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <Award className="text-white" size={32} />
                </div>
                <div>
                  <div className="font-bold text-xl">Certifiés & Expérimentés</div>
                  <div className="text-emerald-100">Experts en santé visuelle</div>
                </div>
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="p-6 hover:shadow-xl transition-all hover:-translate-y-1 border-slate-200 bg-white"
                >
                  <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="text-emerald-600" size={28} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{value.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;