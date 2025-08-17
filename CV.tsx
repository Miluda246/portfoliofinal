import { motion } from 'framer-motion';
import { Download, Mail, Phone, MapPin, Calendar, LinkedinIcon, GraduationCap, Award, Users, Code, BookOpen, Target } from 'lucide-react';

const CV = () => {
  const generatePDF = () => {
    // Créer un lien temporaire pour télécharger le CV PDF
    const link = document.createElement('a');
    link.href = '/cv-milouda-2025.pdf';
    link.download = 'CV_Milouda_BENHAMOU_2025.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Download Button */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 print:hidden"
        >
          <motion.button
            onClick={generatePDF}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all inline-flex items-center gap-2 shadow-lg"
          >
            <Download size={20} />
            Télécharger le CV PDF
          </motion.button>
        </motion.div>

        {/* CV Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white text-gray-900 rounded-2xl shadow-2xl overflow-hidden print:shadow-none print:rounded-none print:bg-white"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/30 flex-shrink-0">
                <img
                  src="/profile-photo-new.png"
                  alt="Milouda BENHAMOU"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left flex-1">
                <h1 className="text-4xl font-bold mb-2">Milouda BENHAMOU</h1>
                <h2 className="text-xl text-blue-100 mb-4">Jeune chercheuse en sciences de l'éducation</h2>
                <p className="text-lg italic text-blue-50">"Innover pour éduquer, éduquer pour innover"</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gray-50 p-6 border-b">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-blue-600" />
                <span>Tabarin, Decheira, Inzegane, Agadir – Maroc</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-blue-600" />
                <span>0767381689</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-blue-600" />
                <span className="break-all">milouda.benhamou21@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-blue-600" />
                <span>01/10/2002 – Célibataire</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <LinkedinIcon size={16} className="text-blue-600" />
              <span className="text-sm">linkedin.com/in/milouda-b-6046242a2</span>
            </div>
          </div>

          <div className="p-8">
            {/* Profil */}
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Target size={16} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Profil Académique</h2>
              </div>
              <p className="text-gray-700 leading-relaxed" style={{ lineHeight: '1.15' }}>
                Jeune chercheuse en sciences de l'éducation, intéressée par la recherche en innovation pédagogique 
                et l'intégration des technologies éducatives et l'usage des outils de l'IA en éducation.
              </p>
            </section>

            {/* Sujet de Master */}
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                  <BookOpen size={16} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Sujet de Master</h2>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">
                  L'impact de l'intelligence artificielle générative sur les pratiques rédactionnelles 
                  des futurs enseignants de la langue française
                </h3>
                <p className="text-purple-700 italic">Cas de l'ÉSEFA</p>
              </div>
            </section>

            {/* Éducation */}
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <GraduationCap size={16} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Éducation</h2>
              </div>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="font-semibold">Master en Technologies Éducatives et Innovation Pédagogique</h3>
                  <p className="text-gray-600">ESEF Agadir • 2023-2025</p>
                  <p className="text-sm text-gray-700 mt-1">
                    <strong>Mémoire :</strong> L'impact de l'intelligence artificielle générative sur les pratiques 
                    rédactionnelles des futurs enseignants de la langue française : Cas de l'ÉSEFA
                  </p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="font-semibold">Licence d'Éducation : Enseignement Secondaire – Langue Française</h3>
                  <p className="text-gray-600">ESEF Agadir • 2020-2023</p>
                  <p className="text-sm text-gray-700 mt-1">
                    <strong>Projet :</strong> Rapport du stage d'immersion 1 et 2 dans le milieu éducatif
                  </p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="font-semibold">Baccalauréat Sciences Physiques – Option française</h3>
                  <p className="text-gray-600">Lycée Qualifiant Aoulouz • 2020</p>
                </div>
              </div>
            </section>

            {/* Langues */}
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <Award size={16} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Langues</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold">Français</h3>
                  <p className="text-blue-600">Courant</p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <h3 className="font-semibold">Arabe</h3>
                  <p className="text-green-600">Courant</p>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <h3 className="font-semibold">Anglais</h3>
                  <p className="text-purple-600">Intermédiaire</p>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <h3 className="font-semibold">Amazigh</h3>
                  <p className="text-orange-600">Langue maternelle</p>
                </div>
              </div>
            </section>

            {/* Activités Principales (sélection) */}
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                  <Users size={16} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Activités Para-universitaires & Associatives</h2>
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <strong>2022-2024 :</strong> Présidente du Club de Lecture et de Créativité – ESEF Agadir
                </div>
                <div>
                  <strong>2022 :</strong> Fondatrice du club de culture et de créativité Au-delà du Livre
                </div>
                <div>
                  <strong>2023-2025 :</strong> Fondation du projet Reader ESEFA : lecture hebdomadaire pendant trois années
                </div>
                <div>
                  <strong>2022-2025 :</strong> Organisation de l'activité culturelle La Poésie en Fête (4 éditions)
                </div>
                <div>
                  <strong>2024 :</strong> Participation à la réunion avec l'ANEQAQ en tant que présidente du club
                </div>
              </div>
            </section>

            {/* Expériences Techniques */}
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
                  <Code size={16} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Expériences Techniques</h2>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <strong>2022 :</strong> Création de la page web de la bibliothèque d'échange de livres
                </div>
                <div>
                  <strong>2025 :</strong> Création de la page web Lugha Academy pour l'apprentissage de l'arabe
                </div>
                <div>
                  <strong>2025 :</strong> Création de la page web أكاديمية الحفظ المكين
                </div>
                <div>
                  <strong>2025 :</strong> Création de la page web Edu Ally pour enfants avec troubles des apprentissages
                </div>
              </div>
            </section>

            {/* Compétences */}
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                  <Target size={16} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Compétences Clés</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h3 className="font-semibold text-blue-700 mb-2">Pédagogiques</h3>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Conception de cours</li>
                    <li>• Supports interactifs</li>
                    <li>• Gestion de classe</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-green-700 mb-2">Technologiques</h3>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Moodle, Google Classroom</li>
                    <li>• Canva, Genially, Prezi</li>
                    <li>• HTML, CSS, développement web</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-purple-700 mb-2">Méthodologiques</h3>
                  <ul className="space-y-1 text-gray-700">
                    <li>• Analyse de questionnaires</li>
                    <li>• Gestion de projets éducatifs</li>
                    <li>• Recherche qualitative</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Formations */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center">
                  <Award size={16} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Formations</h2>
              </div>
              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="font-semibold">Formation autour du code 212</h3>
                <p className="text-gray-600">Centre Code 212 de l'Université Ibn Zohr (UIZ) • Décembre 2024</p>
                <p className="text-sm text-gray-700 mt-1">
                  Formation intensive sur les technologies web modernes et les bonnes pratiques de développement
                </p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CV;