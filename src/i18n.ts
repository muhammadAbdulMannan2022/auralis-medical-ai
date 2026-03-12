import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "nav": {
        "features": "Features",
        "howItWorks": "How It Works",
        "pricing": "Pricing",
        "about": "About",
        "getStarted": "Get Started",
        "demo": "Watch Demo"
      },
      "hero": {
        "badge": "AI-Powered Blood Test Analysis",
        "title1": "Instant Blood Test",
        "title2": "Analysis with AI",
        "description": "Upload blood test results, get comprehensive AI-powered medical analysis in seconds. Auralis helps doctors make faster, more accurate diagnoses with advanced machine learning.",
        "cta": "Explore Features",
        "accuracy": "Accuracy",
        "analysisTime": "Analysis Time",
        "doctors": "Doctors"
      },
      "steps": {
        "badge": "Advanced Medical Technology",
        "title": "Complete Blood Test Analysis Suite",
        "description": "From upload to diagnosis in three simple steps",
        "step1": {
          "title": "Upload Blood Test",
          "desc": "Drag & drop PDF reports or scan with camera. Supports all standard blood test formats.",
          "f1": "PDF Upload",
          "f2": "Camera Scan",
          "f3": "OCR Processing"
        },
        "step2": {
          "title": "AI Analysis",
          "desc": "Advanced machine learning analyzes results against millions of medical cases in real-time.",
          "f1": "Deep Learning",
          "f2": "Pattern Recognition",
          "f3": "Real-time Processing"
        },
        "step3": {
          "title": "Get Diagnosis",
          "desc": "Comprehensive report with abnormal findings, interpretations, and treatment recommendations.",
          "f1": "Detailed Report",
          "f2": "Treatment Plan",
          "f3": "Referral Suggestions"
        }
      },
      "features": {
        "title": "Why Doctors Choose Auralis",
        "description": "Comprehensive features designed for medical professionals",
        "f1": {
          "title": "Smart Blood Test Recognition",
          "desc": "Automatically detects and extracts values from any blood test format with 99.8% accuracy"
        },
        "f2": {
          "title": "AI-Powered Diagnosis",
          "desc": "Neural networks trained on 1M+ medical cases provide instant, accurate diagnostic insights"
        },
        "f3": {
          "title": "Abnormality Detection",
          "desc": "Instantly identifies out-of-range values and potential health concerns with detailed explanations"
        },
        "f4": {
          "title": "Trend Analysis",
          "desc": "Compare patient results over time with interactive charts and visual insights"
        },
        "f5": {
          "title": "Treatment Recommendations",
          "desc": "Get evidence-based treatment suggestions and specialist referral recommendations"
        },
        "f6": {
          "title": "HIPAA & GDPR Compliant",
          "desc": "Military-grade encryption and full compliance with international medical data regulations"
        }
      },
      "stats": {
        "badge": "Powered by Advanced AI",
        "title": "Trained on Millions of Medical Cases",
        "description": "Our AI model is continuously learning from a vast database of medical research, clinical trials, and real-world patient data to provide the most accurate analysis possible.",
        "s1": "Medical Papers Analyzed",
        "s2": "Blood Test Patterns",
        "s3": "Diagnostic Accuracy",
        "s4": "Supported Test Types"
      },
      "testimonials": {
        "title": "Trusted by Leading Medical Professionals",
        "description": "Join 10,000+ doctors revolutionizing patient care",
        "t1": {
          "quote": "Auralis has completely transformed my practice. The AI analysis is incredibly accurate and saves me hours of manual review. My patients get faster diagnoses and better care.",
          "name": "Dr. Sarah Johnson",
          "role": "Internal Medicine Specialist"
        },
        "t2": {
          "quote": "The diagnostic accuracy is phenomenal. It's like having a team of specialists reviewing every case. The detailed reports help me make confident clinical decisions.",
          "name": "Dr. Michael Chen",
          "role": "Chief of Pathology"
        },
        "t3": {
          "quote": "In emergency situations, every second counts. Auralis delivers instant, reliable results that help me identify critical issues and start treatment immediately.",
          "name": "Dr. Emily Rodriguez",
          "role": "Emergency Medicine"
        }
      },
      "pricing": {
        "title": "Choose Your Plan",
        "description": "Flexible pricing for practices of all sizes",
        "starter": {
          "name": "Starter",
          "desc": "Perfect for individual practitioners",
          "cta": "Start Free Trial"
        },
        "professional": {
          "name": "Professional",
          "desc": "For growing practices and clinics",
          "cta": "Start Free Trial",
          "popular": "Most Popular"
        },
        "enterprise": {
          "name": "Enterprise",
          "desc": "For hospitals and large institutions",
          "cta": "Contact Sales"
        },
        "features": {
          "f1": "100 blood test analyses/month",
          "f2": "Basic AI insights & reports",
          "f3": "Email support (24h response)",
          "f4": "HIPAA compliant storage",
          "f5": "Mobile & desktop access",
          "f6": "Export to PDF",
          "f7": "500 blood test analyses/month",
          "f8": "Advanced AI diagnostic insights",
          "f9": "Priority support (4h response)",
          "f10": "Team collaboration tools",
          "f11": "API access & integrations",
          "f12": "Custom branded reports",
          "f13": "Advanced analytics dashboard",
          "f14": "Patient history tracking",
          "f15": "Unlimited analyses",
          "f16": "Dedicated AI model training",
          "f17": "24/7 phone & email support",
          "f18": "On-premise deployment option",
          "f19": "Custom EHR integrations",
          "f20": "Dedicated account manager",
          "f21": "Training & onboarding",
          "f22": "SLA guarantee"
        }
      },
      "cta": {
        "title": "Ready to Revolutionize Your Practice?",
        "description": "Join 10,000+ medical professionals using Auralis to provide faster, more accurate diagnoses and better patient care.",
        "primary": "Explore Our Platform",
        "secondary": "Watch Demo"
      },
      "footer": {
        "about": "Auralis uses advanced artificial intelligence to analyze blood tests and provide instant, accurate medical insights for healthcare professionals worldwide.",
        "product": "Product",
        "company": "Company",
        "legal": "Legal",
        "rights": "© 2026 Auralis Medical AI. All rights reserved."
      }
    }
  },
  fr: {
    translation: {
      "nav": {
        "features": "Fonctionnalités",
        "howItWorks": "Comment ça marche",
        "pricing": "Tarifs",
        "about": "À propos",
        "getStarted": "Commencer",
        "demo": "Voir la démo"
      },
      "hero": {
        "badge": "Analyse de test sanguin propulsée par l'IA",
        "title1": "Analyse de Test Sanguin",
        "title2": "Instantanée avec l'IA",
        "description": "Téléchargez les résultats des tests sanguins, obtenez une analyse médicale complète par IA en quelques secondes. Auralis aide les médecins à poser des diagnostics plus rapides et plus précis grâce à l'apprentissage automatique avancé.",
        "cta": "Explorer les fonctionnalités",
        "accuracy": "Précision",
        "analysisTime": "Temps d'analyse",
        "doctors": "Médecins"
      },
      "steps": {
        "badge": "Technologie Médicale Avancée",
        "title": "Suite Complète d'Analyse de Tests Sanguins",
        "description": "Du téléchargement au diagnostic en trois étapes simples",
        "step1": {
          "title": "Télécharger le Test Sanguin",
          "desc": "Glissez-déposez les rapports PDF ou scannez avec l'appareil photo. Prend en charge tous les formats de tests sanguins standard.",
          "f1": "Téléchargement PDF",
          "f2": "Scan Caméra",
          "f3": "Traitement OCR"
        },
        "step2": {
          "title": "Analyse IA",
          "desc": "L'apprentissage automatique avancé analyse les résultats par rapport à des millions de cas médicaux en temps réel.",
          "f1": "Apprentissage Profond",
          "f2": "Reconnaissance de Formes",
          "f3": "Traitement en temps réel"
        },
        "step3": {
          "title": "Obtenir le Diagnostic",
          "desc": "Rapport complet avec résultats anormaux, interprétations et recommandations de traitement.",
          "f1": "Rapport Détaillé",
          "f2": "Plan de Traitement",
          "f3": "Suggestions de Spécialistes"
        }
      },
      "features": {
        "title": "Pourquoi les Médecins Choississent Auralis",
        "description": "Fonctionnalités complètes conçues pour les professionnels de santé",
        "f1": {
          "title": "Reconnaissance Intelligente de Tests",
          "desc": "Détecte et extrait automatiquement les valeurs de n'importe quel format de test sanguin avec une précision de 99,8%"
        },
        "f2": {
          "title": "Diagnostic Propulsé par l'IA",
          "desc": "Réseaux neuronaux entraînés sur plus d'un million de cas médicaux fournissant des informations diagnostiques instantanées et précises"
        },
        "f3": {
          "title": "Détection d'Anomalies",
          "desc": "Identifie instantanément les valeurs hors limites et les problèmes de santé potentiels avec des explications détaillées"
        },
        "f4": {
          "title": "Analyse des Tendances",
          "desc": "Comparez les résultats des patients au fil du temps avec des graphiques interactifs et des informations visuelles"
        },
        "f5": {
          "title": "Recommandations de Traitement",
          "desc": "Obtenez des suggestions de traitement basées sur des preuves et des recommandations d'orientation vers des spécialistes"
        },
        "f6": {
          "title": "Conforme HIPAA & RGPD",
          "desc": "Chiffrement de niveau militaire et conformité totale avec les réglementations internationales sur les données médicales"
        }
      },
      "stats": {
        "badge": "Propulsé par une IA Avancée",
        "title": "Entraîné sur des Millions de Cas Médicaux",
        "description": "Notre modèle d'IA apprend continuellement d'une vaste base de données de recherches médicales, d'essais cliniques et de données réelles sur les patients pour fournir l'analyse la plus précise possible.",
        "s1": "Articles Médicaux Analysés",
        "s2": "Modèles de Tests Sanguins",
        "s3": "Précision Diagnostique",
        "s4": "Types de Tests Supportés"
      },
      "testimonials": {
        "title": "Approuvé par des Professionnels de Santé de Premier Plan",
        "description": "Rejoignez plus de 10 000 médecins révolutionnant les soins aux patients",
        "t1": {
          "quote": "Auralis a complètement transformé ma pratique. L'analyse par IA est incroyablement précise et me fait gagner des heures de révision manuelle. Mes patients reçoivent des diagnostics plus rapides et de meilleurs soins.",
          "name": "Dr. Sarah Johnson",
          "role": "Spécialiste en Médecine Interne"
        },
        "t2": {
          "quote": "La précision diagnostique est phénoménale. C'est comme avoir une équipe de spécialistes examinant chaque cas. Les rapports détaillés m'aident à prendre des décisions cliniques en toute confiance.",
          "name": "Dr. Michael Chen",
          "role": "Chef de Pathologie"
        },
        "t3": {
          "quote": "Dans les situations d'urgence, chaque seconde compte. Auralis fournit des résultats instantanés et fiables qui m'aident à identifier les problèmes critiques et à commencer le traitement immédiatement.",
          "name": "Dr. Emily Rodriguez",
          "role": "Médecine d'Urgence"
        }
      },
      "pricing": {
        "title": "Choisissez Votre Plan",
        "description": "Des tarifs flexibles pour les cabinets de toutes tailles",
        "starter": {
          "name": "Initial",
          "desc": "Parfait pour les praticiens individuels",
          "cta": "Commencer l'Essai Gratuit"
        },
        "professional": {
          "name": "Professionnel",
          "desc": "Pour les cabinets et cliniques en croissance",
          "cta": "Commencer l'Essai Gratuit",
          "popular": "Plus Populaire"
        },
        "enterprise": {
          "name": "Entreprise",
          "desc": "Pour les hôpitaux et les grandes institutions",
          "cta": "Contacter Ventes"
        },
        "features": {
          "f1": "100 analyses de tests sanguins/mois",
          "f2": "Aperçus et rapports IA de base",
          "f3": "Support par email (réponse 24h)",
          "f4": "Stockage conforme HIPAA",
          "f5": "Accès mobile et bureau",
          "f6": "Exportation en PDF",
          "f7": "500 analyses de tests sanguins/mois",
          "f8": "Aperçus diagnostiques IA avancés",
          "f9": "Support prioritaire (réponse 4h)",
          "f10": "Outils de collaboration d'équipe",
          "f11": "Accès API et intégrations",
          "f12": "Rapports personnalisés à la marque",
          "f13": "Tableau de bord d'analyse avancé",
          "f14": "Suivi de l'historique des patients",
          "f15": "Analyses illimitées",
          "f16": "Entraînement de modèle IA dédié",
          "f17": "Support téléphone & email 24/7",
          "f18": "Option de déploiement sur site",
          "f19": "Intégrations DSI personnalisées",
          "f20": "Gestionnaire de compte dédié",
          "f21": "Formation et intégration",
          "f22": "Garantie de SLA"
        }
      },
      "cta": {
        "title": "Prêt à Révolutionner Votre Pratique ?",
        "description": "Rejoignez plus de 10 000 professionnels de santé utilisant Auralis pour fournir des diagnostics plus rapides, plus précis et de meilleurs soins aux patients.",
        "primary": "Explorer Notre Plateforme",
        "secondary": "Voir la Démo"
      },
      "footer": {
        "about": "Auralis utilise une intelligence artificielle avancée pour analyser les tests sanguins et fournir des informations médicales instantanées et précises pour les professionnels de santé du monde entier.",
        "product": "Produit",
        "company": "Entreprise",
        "legal": "Mentions Légales",
        "rights": "© 2026 Auralis Medical AI. Tous droits réservés."
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    }
  });

export default i18n;
