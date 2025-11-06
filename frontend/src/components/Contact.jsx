import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Frontend-only validation and mock submission
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    // Mock success
    toast.success('Message envoyé avec succès! Nous vous répondrons bientôt.');
    
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Adresse',
      content: 'Rue du Commerce, Quartier Central',
      color: 'emerald',
    },
    {
      icon: Phone,
      title: 'Téléphone',
      content: '+228 90 00 00 00',
      color: 'teal',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'contact@lunetterie-demo.com',
      color: 'cyan',
    },
    {
      icon: Clock,
      title: 'Horaires',
      content: 'Lun–Sam : 9h – 19h',
      color: 'sky',
    },
  ];

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/22890000000', '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Restons en <span className="text-emerald-600">contact</span>
            </h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6" />
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Besoin d'un renseignement, d'un essayage ou d'un examen de vue ? Notre équipe est disponible pour vous répondre rapidement.
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow bg-white border-slate-200">
                  <div className={`w-14 h-14 bg-${info.color}-100 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`text-${info.color}-600`} size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{info.title}</h4>
                  <p className="text-slate-600 text-sm">{info.content}</p>
                </Card>
              );
            })}
          </div>

          {/* Contact Form & WhatsApp */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <Card className="lg:col-span-2 p-8 bg-white border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Envoyez-nous un message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-slate-700 font-medium">Nom</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Votre nom complet"
                    className="mt-2 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-slate-700 font-medium">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="votre.email@exemple.com"
                    className="mt-2 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="text-slate-700 font-medium">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Décrivez votre besoin ou votre question..."
                    rows={5}
                    className="mt-2 border-slate-300 focus:border-emerald-600 focus:ring-emerald-600"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 text-lg transition-colors"
                >
                  Envoyer le message
                  <Send className="ml-2" size={20} />
                </Button>
              </form>
            </Card>

            {/* WhatsApp Card */}
            <Card className="p-8 bg-gradient-to-br from-emerald-600 to-teal-600 text-white border-0 flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <MessageCircle size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Chat avec nous</h3>
              <p className="text-emerald-50 mb-6 leading-relaxed">
                Besoin d'une réponse rapide ? Contactez-nous directement sur WhatsApp !
              </p>
              <Button
                onClick={handleWhatsAppClick}
                className="bg-white text-emerald-600 hover:bg-emerald-50 px-6 py-6 text-lg font-bold transition-colors w-full"
              >
                Ouvrir WhatsApp
                <MessageCircle className="ml-2" size={20} />
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;