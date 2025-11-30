import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import {
  Code2,
  Coins,
  Gamepad2,
  MessageSquare,
  Brain,
  Zap,
  ChevronRight,
  Database,
  Cpu,
  Home,
  ArrowLeft
} from 'lucide-react';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'AI Document Parser',
      category: 'ai',
      icon: Brain,
      description: 'Система извлечения данных из документов с помощью ML',
      funnyNote: 'Обрабатывает 10К документов в час. Бухгалтеры нервничают 📄🤖',
      tech: ['Python', 'OpenAI', 'Tesseract OCR', 'FastAPI'],
      stats: { docs: '5M+', accuracy: '98%', speed: '< 2s' },
      color: 'from-purple-400 to-pink-500',
      gradient: 'bg-gradient-to-br from-purple-500/20 to-pink-500/20'
    },
    {
      id: 2,
      title: 'Data Pipeline Pro',
      category: 'data',
      icon: Database,
      description: 'ETL пайплайн для структурирования больших данных',
      funnyNote: 'Превращает хаос в порядок быстрее, чем Мари Кондо 📊',
      tech: ['Apache Airflow', 'Python', 'PostgreSQL', 'AWS'],
      stats: { data: '100TB+', pipelines: '50+', uptime: '99.9%' },
      color: 'from-blue-400 to-cyan-500',
      gradient: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20'
    },
    {
      id: 3,
      title: 'Workflow Automation Hub',
      category: 'automation',
      icon: Zap,
      description: 'Платформа для автоматизации бизнес-процессов',
      funnyNote: 'Сэкономили клиенту 200 часов в месяц. Теперь они не знают чем заняться 🤷‍♂️',
      tech: ['Node.js', 'n8n', 'Redis', 'WebSocket'],
      stats: { workflows: '1K+', time_saved: '10K hrs', users: '5K+' },
      color: 'from-yellow-400 to-orange-500',
      gradient: 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20'
    },
    {
      id: 4,
      title: 'CryptoSwap Pro',
      category: 'crypto',
      icon: Coins,
      description: 'Децентрализованная биржа для обмена токенов',
      funnyNote: 'Клиент заработал миллион. Мы получили 5 тысяч. Справедливо? 🤷‍♂️',
      tech: ['Solidity', 'Web3.js', 'React', 'Ethereum'],
      stats: { users: '50K+', volume: '$10M+', uptime: '99.9%' },
      color: 'from-green-400 to-emerald-500',
      gradient: 'bg-gradient-to-br from-green-500/20 to-emerald-500/20'
    },
    {
      id: 5,
      title: 'AI Content Generator',
      category: 'ai',
      icon: Brain,
      description: 'Нейросеть для генерации контента',
      funnyNote: 'Пишет посты лучше SMM-менеджера. И не просит отпуск! 🤖',
      tech: ['Python', 'OpenAI API', 'FastAPI', 'React'],
      stats: { content: '10M+', quality: '95%', speed: '< 5s' },
      color: 'from-pink-400 to-purple-500',
      gradient: 'bg-gradient-to-br from-pink-500/20 to-purple-500/20'
    },
    {
      id: 6,
      title: 'Smart Data Extractor',
      category: 'data',
      icon: Database,
      description: 'ML система для извлечения структурированных данных',
      funnyNote: 'Извлекает данные из любого формата. PDF боятся этого проекта 😱',
      tech: ['Python', 'Pandas', 'spaCy', 'PostgreSQL'],
      stats: { formats: '50+', extracted: '1B+', accuracy: '96%' },
      color: 'from-cyan-400 to-blue-500',
      gradient: 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20'
    },
    {
      id: 7,
      title: 'ShopBot AI',
      category: 'telegram',
      icon: MessageSquare,
      description: 'Telegram бот для автоматизации продаж',
      funnyNote: 'Обрабатывает заказы быстрее, чем менеджер Света отвечает "хорошо" 💬',
      tech: ['Python', 'Telegram API', 'PostgreSQL', 'Redis'],
      stats: { orders: '1M+', response: '< 1s', shops: '5K+' },
      color: 'from-teal-400 to-cyan-500',
      gradient: 'bg-gradient-to-br from-teal-500/20 to-cyan-500/20'
    },
    {
      id: 8,
      title: 'Process Mining AI',
      category: 'automation',
      icon: Cpu,
      description: 'Анализ и оптимизация бизнес-процессов с помощью AI',
      funnyNote: 'Нашли 30 узких мест в процессах клиента. Они до сих пор их исправляют 🔧',
      tech: ['Python', 'PM4Py', 'ML', 'React'],
      stats: { processes: '500+', savings: '$2M+', efficiency: '+45%' },
      color: 'from-indigo-400 to-purple-500',
      gradient: 'bg-gradient-to-br from-indigo-500/20 to-purple-500/20'
    },
    {
      id: 9,
      title: 'MetaRPG Universe',
      category: 'gaming',
      icon: Gamepad2,
      description: 'Мультиплеерная RPG с NFT предметами',
      funnyNote: 'Игроки проводят там больше времени, чем на работе. Mission accomplished! 🎮',
      tech: ['Unity', 'Node.js', 'WebSocket', 'MongoDB'],
      stats: { players: '100K+', playtime: '2M+ hrs', items: '500K+' },
      color: 'from-orange-400 to-red-500',
      gradient: 'bg-gradient-to-br from-orange-500/20 to-red-500/20'
    },
    {
      id: 10,
      title: 'NLP Analytics Platform',
      category: 'ai',
      icon: Brain,
      description: 'Платформа для анализа текстов и настроений',
      funnyNote: 'Анализирует отзывы клиентов. Обнаружили, что все любят кофе ☕',
      tech: ['Python', 'spaCy', 'Transformers', 'React'],
      stats: { texts: '50M+', languages: '30+', accuracy: '94%' },
      color: 'from-red-400 to-pink-500',
      gradient: 'bg-gradient-to-br from-red-500/20 to-pink-500/20'
    },
    {
      id: 11,
      title: 'AI Video Generator',
      category: 'ai',
      icon: Brain,
      description: 'Платформа для генерации видеороликов с помощью ИИ',
      funnyNote: 'Создаёт рекламные ролики за 5 минут. Видеографы в шоке 🎬',
      tech: ['Python', 'Stable Video', 'RunwayML', 'FFmpeg'],
      stats: { videos: '10K+', duration: '500+ hrs', quality: '4K' },
      color: 'from-rose-400 to-orange-500',
      gradient: 'bg-gradient-to-br from-rose-500/20 to-orange-500/20'
    },
    {
      id: 12,
      title: 'VoiceClone Studio',
      category: 'ai',
      icon: Brain,
      description: 'Сервис клонирования и синтеза голоса',
      funnyNote: 'Озвучивает подкасты голосом клиента. Он даже сам не отличает 🎤',
      tech: ['Python', 'ElevenLabs', 'Tortoise TTS', 'React'],
      stats: { voices: '1K+', audio: '100K+ hrs', languages: '25+' },
      color: 'from-violet-400 to-purple-500',
      gradient: 'bg-gradient-to-br from-violet-500/20 to-purple-500/20'
    },
    {
      id: 13,
      title: 'AI Art Factory',
      category: 'ai',
      icon: Brain,
      description: 'Генератор изображений для маркетинга и дизайна',
      funnyNote: 'Дизайнеры говорят "это читерство". Мы говорим "это прогресс" 🎨',
      tech: ['Midjourney', 'DALL-E', 'Stable Diffusion', 'ComfyUI'],
      stats: { images: '500K+', styles: '200+', speed: '< 30s' },
      color: 'from-fuchsia-400 to-pink-500',
      gradient: 'bg-gradient-to-br from-fuchsia-500/20 to-pink-500/20'
    },
    {
      id: 14,
      title: 'MusicGen Pro',
      category: 'ai',
      icon: Brain,
      description: 'Платформа генерации музыки и саундтреков',
      funnyNote: 'Написал джингл для клиента. Теперь он у всех в голове застрял 🎵',
      tech: ['Python', 'MusicGen', 'AudioCraft', 'Suno AI'],
      stats: { tracks: '50K+', genres: '50+', length: '1-10 min' },
      color: 'from-emerald-400 to-teal-500',
      gradient: 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20'
    }
    ];

  const categories = [
    { id: 'all', label: 'Все проекты', icon: Code2 },
    { id: 'ai', label: 'AI & ML', icon: Brain },
    { id: 'data', label: 'Data Engineering', icon: Database },
    { id: 'automation', label: 'Automation', icon: Zap },
    { id: 'crypto', label: 'Crypto', icon: Coins },
    { id: 'telegram', label: 'Telegram', icon: MessageSquare },
    { id: 'gaming', label: 'Gaming', icon: Gamepad2 }
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-black text-green-400 min-h-screen font-mono relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,255,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          animation: 'gridMove 20s linear infinite'
        }}/>
      </div>

      <div className="fixed inset-0 pointer-events-none z-50 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500 to-transparent animate-scan"
             style={{ backgroundSize: '100% 3px', height: '200%' }} />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Back to Home Button - Fixed Position */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-8"
            >
              <Link to={createPageUrl('Home')}>
                <motion.div
                  className="inline-flex items-center gap-3 px-6 py-3 border-2 border-green-500 bg-black/80 backdrop-blur-sm cursor-pointer hover:border-cyan-400 hover:bg-cyan-500/10 transition-all group"
                  whileHover={{ scale: 1.05, x: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    animate={{ x: [0, -5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ArrowLeft className="w-5 h-5 text-green-400 group-hover:text-cyan-400 transition-colors" />
                  </motion.div>
                  <Home className="w-5 h-5 text-green-400 group-hover:text-cyan-400 transition-colors" />
                  <span className="text-green-400 font-bold group-hover:text-cyan-400 transition-colors">На главную</span>
                </motion.div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <motion.div
                className="inline-block mb-6 px-6 py-3 border-2 border-cyan-500 bg-black/50 backdrop-blur-sm"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(0,255,255,0.3)',
                    '0 0 40px rgba(0,255,255,0.6)',
                    '0 0 20px rgba(0,255,255,0.3)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="text-cyan-400 font-bold">// Наши творения</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-cyan-400 to-pink-500">
                  Портфолио проектов
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
                10 проектов, которые реально работают <br/>
                <span className="text-pink-400">(в отличие от ваших планов на понедельник)</span>
              </p>
            </motion.div>

            {/* Category Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-12"
            >
              {categories.map((cat, idx) => (
                <motion.button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`
                    flex items-center gap-2 px-6 py-3 border-2 font-bold transition-all
                    ${selectedCategory === cat.id
                      ? 'bg-cyan-500 border-cyan-500 text-black'
                      : 'bg-black/50 border-green-500 text-green-400 hover:border-cyan-400 hover:text-cyan-400'
                    }
                  `}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <cat.icon className="w-4 h-4" />
                  <span>{cat.label}</span>
                </motion.button>
              ))}
            </motion.div>

            {/* Projects Grid */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    onHoverStart={() => setHoveredProject(project.id)}
                    onHoverEnd={() => setHoveredProject(null)}
                    className="group relative bg-black border-2 border-green-500 overflow-hidden cursor-pointer"
                  >
                    {/* Animated Background */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                    />

                    {/* Corner Accent */}
                    <motion.div
                      className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                      animate={hoveredProject === project.id ? { rotate: 360 } : {}}
                      transition={{ duration: 1 }}
                    />

                    <div className="relative z-10 p-6">
                      {/* Icon */}
                      <motion.div
                        className="mb-4"
                        animate={hoveredProject === project.id ? { rotate: 360, scale: 1.1 } : { rotate: 0, scale: 1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className={`w-16 h-16 rounded-lg ${project.gradient} flex items-center justify-center border-2 border-green-400 group-hover:border-cyan-400 transition-colors`}>
                          <project.icon className="w-8 h-8 text-green-400 group-hover:text-cyan-400 transition-colors" />
                        </div>
                      </motion.div>

                      {/* Title */}
                      <h3 className="text-2xl font-black text-green-400 mb-2 group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-400 text-sm mb-3">
                        {project.description}
                      </p>

                      {/* Funny Note */}
                      <div className="bg-gray-900/50 border-l-2 border-pink-500 p-3 mb-4">
                        <p className="text-xs text-pink-400 italic">
                          {project.funnyNote}
                        </p>
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech, i) => (
                          <span
                            key={i}
                            className="text-xs px-2 py-1 bg-gray-900 border border-gray-700 text-gray-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        {Object.entries(project.stats).map(([key, value], i) => (
                          <div key={i} className="text-center bg-gray-900/50 p-2">
                            <div className="text-cyan-400 font-bold text-sm">{value}</div>
                            <div className="text-gray-500 text-xs capitalize">{key}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hover Glow */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                      style={{
                        boxShadow: `0 0 40px rgba(0,255,255,0.3)`,
                      }}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Fun Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-20 text-center"
            >
              <div className="bg-gradient-to-r from-gray-900 to-black border-2 border-cyan-500 p-8">
                <h2 className="text-3xl font-black text-cyan-400 mb-6">
                  // Статистика которой мы гордимся
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { label: 'Строк кода', value: '2.5M+', icon: Code2 },
                    { label: 'Литров кофе', value: '9000+', icon: Zap },
                    { label: 'Баг фиксов', value: '∞', icon: Brain },
                    { label: 'Счастливых клиентов', value: '100%*', icon: Cpu }
                  ].map((stat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="relative"
                    >
                      <div className="bg-black border-2 border-green-500 p-6 hover:border-cyan-400 transition-colors">
                        <stat.icon className="w-10 h-10 mx-auto mb-3 text-green-400" />
                        <motion.div
                          className="text-4xl font-black text-green-400 mb-2"
                          animate={{
                            textShadow: [
                              '0 0 10px rgba(0,255,0,0.5)',
                              '0 0 20px rgba(0,255,0,0.8)',
                              '0 0 10px rgba(0,255,0,0.5)'
                            ]
                          }}
                          transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                        >
                          {stat.value}
                        </motion.div>
                        <div className="text-gray-400 text-sm">{stat.label}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-6">
                  * Остальные просто не оставили отзыв (мы верим, что они тоже счастливы)
                </p>
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-20 text-center"
            >
              <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-pink-500 p-12 relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-pink-500/10"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
                <div className="relative z-10">
                  <h2 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 mb-4">
                    Хотите такой же проект?
                  </h2>
                  <p className="text-xl text-gray-400 mb-8">
                    Мы сделаем вам круче. Наверное. Точно сделаем! 🚀
                  </p>
                  <motion.a
                    href="https://telegram.me/cryptomeria_application_bot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-block px-8 py-4 sm:px-12 sm:py-5 bg-gradient-to-r from-green-500 to-cyan-500 text-black font-bold text-base sm:text-lg overflow-hidden cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-pink-500"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5" />
                      Заказать проект
                      <ChevronRight className="w-5 h-5" />
                    </span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }

        .animate-scan {
          animation: scan 8s linear infinite;
        }
      `}</style>
    </div>
  );
}