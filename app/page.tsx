'use client'

import { useState } from 'react'
import { Users, Video, Calendar, Award, ArrowRight, BookOpen, Target, Briefcase } from 'lucide-react'

type UserType = 'entrepreneur' | 'mentor' | null

interface Mentor {
  id: number
  name: string
  expertise: string
  company: string
  experience: string
  availability: string[]
  image: string
}

interface Session {
  id: number
  mentorName: string
  date: string
  time: string
  topic: string
  status: 'upcoming' | 'completed' | 'cancelled'
}

const mentors: Mentor[] = [
  {
    id: 1,
    name: 'Sophie Durand',
    expertise: 'Marketing Digital',
    company: 'TechCorp',
    experience: '12 ans',
    availability: ['Lundi 14h-16h', 'Mercredi 10h-12h'],
    image: '👩‍💼'
  },
  {
    id: 2,
    name: 'Marc Lefebvre',
    expertise: 'Finance & Comptabilité',
    company: 'FinanceHub',
    experience: '15 ans',
    availability: ['Mardi 9h-11h', 'Jeudi 14h-16h'],
    image: '👨‍💼'
  },
  {
    id: 3,
    name: 'Amina Benali',
    expertise: 'Stratégie & Développement',
    company: 'StartupLab',
    experience: '10 ans',
    availability: ['Lundi 10h-12h', 'Vendredi 14h-16h'],
    image: '👩‍💻'
  },
  {
    id: 4,
    name: 'Thomas Martin',
    expertise: 'Technologie & Innovation',
    company: 'InnovTech',
    experience: '8 ans',
    availability: ['Mercredi 14h-16h', 'Jeudi 10h-12h'],
    image: '👨‍💻'
  }
]

export default function Home() {
  const [userType, setUserType] = useState<UserType>(null)
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null)
  const [showBooking, setShowBooking] = useState(false)
  const [sessions, setSessions] = useState<Session[]>([
    {
      id: 1,
      mentorName: 'Sophie Durand',
      date: '2024-01-20',
      time: '14:00',
      topic: 'Stratégie Marketing',
      status: 'upcoming'
    }
  ])

  const handleBookSession = (mentor: Mentor, slot: string) => {
    const [day, timeRange] = slot.split(' ')
    const newSession: Session = {
      id: sessions.length + 1,
      mentorName: mentor.name,
      date: '2024-01-25',
      time: timeRange.split('-')[0],
      topic: `Session avec ${mentor.expertise}`,
      status: 'upcoming'
    }
    setSessions([...sessions, newSession])
    setShowBooking(false)
    setSelectedMentor(null)
    alert(`Session réservée avec ${mentor.name} le ${day} à ${timeRange}`)
  }

  if (!userType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Users className="w-8 h-8 text-primary" />
                <h1 className="text-2xl font-bold text-gray-900">MentorConnect</h1>
              </div>
              <div className="flex space-x-4">
                <a href="#features" className="text-gray-600 hover:text-primary">Fonctionnalités</a>
                <a href="#about" className="text-gray-600 hover:text-primary">À propos</a>
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Plateforme de Mentorat en Ligne
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Connectez-vous avec des mentors expérimentés pour développer votre projet entrepreneurial
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div
              onClick={() => setUserType('entrepreneur')}
              className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform hover:scale-105 transition-all hover:shadow-2xl border-2 border-transparent hover:border-blue-500"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Jeune Entrepreneur</h3>
              <p className="text-gray-600 mb-6">
                Trouvez un mentor pour vous guider dans votre parcours entrepreneurial et bénéficiez de sessions personnalisées
              </p>
              <button className="flex items-center text-blue-600 font-semibold">
                Commencer <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>

            <div
              onClick={() => setUserType('mentor')}
              className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform hover:scale-105 transition-all hover:shadow-2xl border-2 border-transparent hover:border-purple-500"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
                <Briefcase className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Mentor Employé</h3>
              <p className="text-gray-600 mb-6">
                Partagez votre expertise et accompagnez les jeunes entrepreneurs dans leurs projets via des sessions virtuelles
              </p>
              <button className="flex items-center text-purple-600 font-semibold">
                Devenir Mentor <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>

          <div id="features" className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-4">
                <Video className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Sessions Virtuelles</h4>
              <p className="text-gray-600">
                Rencontrez vos mentors en ligne via des sessions vidéo sécurisées
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mx-auto mb-4">
                <Calendar className="w-8 h-8 text-orange-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Planification Facile</h4>
              <p className="text-gray-600">
                Réservez des créneaux selon vos disponibilités et celles de votre mentor
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mx-auto mb-4">
                <Award className="w-8 h-8 text-pink-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Expertise Professionnelle</h4>
              <p className="text-gray-600">
                Accédez à des mentors expérimentés dans divers domaines d'activité
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (userType === 'entrepreneur') {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Users className="w-8 h-8 text-primary" />
                <h1 className="text-2xl font-bold text-gray-900">MentorConnect</h1>
              </div>
              <button
                onClick={() => setUserType(null)}
                className="text-gray-600 hover:text-primary"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Tableau de Bord Entrepreneur</h2>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Sessions Totales</p>
                  <p className="text-3xl font-bold text-gray-900">{sessions.length}</p>
                </div>
                <Calendar className="w-10 h-10 text-blue-500" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Sessions à venir</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {sessions.filter(s => s.status === 'upcoming').length}
                  </p>
                </div>
                <Video className="w-10 h-10 text-green-500" />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Mentors Actifs</p>
                  <p className="text-3xl font-bold text-gray-900">{mentors.length}</p>
                </div>
                <Users className="w-10 h-10 text-purple-500" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <h3 className="text-xl font-bold text-gray-900">Mes Sessions</h3>
              </div>
              <div className="p-6">
                {sessions.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Aucune session réservée</p>
                ) : (
                  <div className="space-y-4">
                    {sessions.map(session => (
                      <div key={session.id} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-gray-900">{session.topic}</h4>
                            <p className="text-sm text-gray-600">avec {session.mentorName}</p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                              <span className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                {new Date(session.date).toLocaleDateString('fr-FR')}
                              </span>
                              <span>{session.time}</span>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            session.status === 'upcoming' ? 'bg-green-100 text-green-800' :
                            session.status === 'completed' ? 'bg-gray-100 text-gray-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {session.status === 'upcoming' ? 'À venir' :
                             session.status === 'completed' ? 'Terminée' : 'Annulée'}
                          </span>
                        </div>
                        {session.status === 'upcoming' && (
                          <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center">
                            <Video className="w-4 h-4 mr-2" />
                            Rejoindre la session
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <h3 className="text-xl font-bold text-gray-900">Trouver un Mentor</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mentors.map(mentor => (
                    <div key={mentor.id} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-start space-x-4">
                        <div className="text-4xl">{mentor.image}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{mentor.name}</h4>
                          <p className="text-sm text-blue-600">{mentor.expertise}</p>
                          <p className="text-sm text-gray-600">{mentor.company} • {mentor.experience}</p>
                          <button
                            onClick={() => {
                              setSelectedMentor(mentor)
                              setShowBooking(true)
                            }}
                            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
                          >
                            Réserver une session
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {showBooking && selectedMentor && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Réserver avec {selectedMentor.name}
              </h3>
              <p className="text-gray-600 mb-6">{selectedMentor.expertise}</p>
              <h4 className="font-semibold text-gray-900 mb-3">Créneaux disponibles:</h4>
              <div className="space-y-2 mb-6">
                {selectedMentor.availability.map((slot, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleBookSession(selectedMentor, slot)}
                    className="w-full border-2 border-gray-200 rounded-lg p-3 hover:border-blue-500 hover:bg-blue-50 text-left"
                  >
                    {slot}
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  setShowBooking(false)
                  setSelectedMentor(null)
                }}
                className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300"
              >
                Annuler
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-gray-900">MentorConnect</h1>
            </div>
            <button
              onClick={() => setUserType(null)}
              className="text-gray-600 hover:text-primary"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Tableau de Bord Mentor</h2>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Sessions Menées</p>
                <p className="text-3xl font-bold text-gray-900">24</p>
              </div>
              <Video className="w-10 h-10 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Entrepreneurs Aidés</p>
                <p className="text-3xl font-bold text-gray-900">12</p>
              </div>
              <Users className="w-10 h-10 text-blue-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Note Moyenne</p>
                <p className="text-3xl font-bold text-gray-900">4.8</p>
              </div>
              <Award className="w-10 h-10 text-yellow-500" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b">
              <h3 className="text-xl font-bold text-gray-900">Sessions Prochaines</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">Stratégie Marketing Digital</h4>
                      <p className="text-sm text-gray-600">avec Pierre Dubois</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          20 Jan 2024
                        </span>
                        <span>14:00 - 15:00</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                      Confirmée
                    </span>
                  </div>
                  <button className="mt-3 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 flex items-center justify-center">
                    <Video className="w-4 h-4 mr-2" />
                    Démarrer la session
                  </button>
                </div>
                <div className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">Développement Business</h4>
                      <p className="text-sm text-gray-600">avec Marie Leblanc</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          22 Jan 2024
                        </span>
                        <span>10:00 - 11:00</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
                      En attente
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b">
              <h3 className="text-xl font-bold text-gray-900">Mon Profil Mentor</h3>
            </div>
            <div className="p-6">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">👨‍💼</div>
                <h4 className="text-xl font-bold text-gray-900">Jean Mentor</h4>
                <p className="text-blue-600">Expert en Marketing Digital</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Domaines d'expertise
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Marketing</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Stratégie</span>
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">Digital</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Disponibilités
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between border rounded p-2">
                      <span className="text-sm">Lundi 14h-16h</span>
                      <button className="text-red-600 text-sm">Retirer</button>
                    </div>
                    <div className="flex items-center justify-between border rounded p-2">
                      <span className="text-sm">Mercredi 10h-12h</span>
                      <button className="text-red-600 text-sm">Retirer</button>
                    </div>
                    <button className="w-full border-2 border-dashed border-gray-300 rounded p-2 text-sm text-gray-600 hover:border-blue-500 hover:text-blue-600">
                      + Ajouter un créneau
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
