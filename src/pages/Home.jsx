import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Code2, Zap, Database, Brain, Cpu, ChevronRight, Github, Mail, MessageSquare, Rocket, Shield, Globe, Lock, Server, Coffee } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import MatrixRain from '../components/MatrixRain';
import InteractiveCard from '../components/InteractiveCard';
import LiveCounter from '../components/LiveCounter';
import PixelMiner from '../components/PixelMiner';
import PixelBackground from '../components/PixelBackground';

export default function Home() {
  const [terminalText, setTerminalText] = useState('');
  const [glitchActive, setGlitchActive] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);
  const [activeService, setActiveService] = useState(null);
  const [cursorTrail, setCursorTrail] = useState([]);
  const [showMatrix, setShowMatrix] = useState(false);
  
  // Interactive terminal states
  const [terminalLines, setTerminalLines] = useState([]);
  const [currentCommand, setCurrentCommand] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [terminalHistory, setTerminalHistory] = useState([]);
  
  const heroRef = useRef(null);
  const terminalInputRef = useRef(null);
  const terminalContentRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  
  const fullText = '$ sudo apt install awesome_ai_solutions --force-yes';
  
  // Funny terminal commands that auto-play
  const funnyCommands = [
    { 
      cmd: 'whoami',
      response: 'root@devstudio (aka: AI Wizard 🧙‍♂️)',
      delay: 1000
    },
    {
      cmd: 'cat /etc/motivation',
      response: '"Кофе не пьёшь - ИИ не обучаешь" - Древняя программистская мудрость',
      delay: 2000
    },
    {
      cmd: 'ps aux | grep bugs',
      response: 'Найдено: 404 процессов. Все уже исправлены! (наверное...)',
      delay: 1500
    },
    {
      cmd: 'curl https://api.coffee.io/brew',
      response: '☕ Brewing coffee... Done! Energy level: 9000+',
      delay: 2000
    },
    {
      cmd: 'git blame',
      response: 'Это не баг, это фича! 🐛✨',
      delay: 1000
    },
    {
      cmd: 'sudo rm -rf bugs/*',
      response: 'Permission granted! Bugs deleted successfully. Deploy away! 🚀',
      delay: 1500
    },
    {
      cmd: 'npm run deploy --production',
      response: '🚀 Deploying to production...\n✅ Build successful!\n🎉 Live in 3... 2... 1...\n💥 DEPLOYED! (надеемся, всё работает)',
      delay: 2000
    },
    {
      cmd: 'cat /dev/random | head -1',
      response: '💡 Случайная мысль дня: "Работает на моей машине" - это не оправдание',
      delay: 1500
    },
    {
      cmd: 'ping google.com',
      response: '🌐 PING google.com (142.250.185.46)\n64 bytes: icmp_seq=1 ttl=117 time=0.1ms\n✅ Интернет работает! Можно продолжать прокрастинировать',
      delay: 1800
    },
    {
      cmd: 'fortune',
      response: '🔮 "Лучший код - это код, который не нужно писать"\n- Мудрый программист, 2024',
      delay: 1200
    },
  ];

  // Available commands for user input
  const availableCommands = {
    help: '📋 Доступные команды:\n- help: показать эту справку\n- about: информация о нас\n- services: наши услуги\n- coffee: сварить кофе ☕\n- hire: нанять нас 💼\n- joke: рандомная шутка 😂\n- hack: взломать систему 🔐\n- deploy: задеплоить в прод 🚀\n- pizza: заказать пиццу 🍕\n- motivate: мотивация на работу 💪\n- fortune: случайная мудрость 🔮\n- matrix: enter the matrix 🕶️\n- stackoverflow: открыть магию 📚\n- clear: очистить терминал 🧹\n- time: текущие дата и время ⏰\n- status: наш текущий статус 📊',
    
    about: '🚀 fullFaq.dev - AI & Data Engineering студия с 2020 года.\n🤖 Специализируемся на ИИ и автоматизации\n📊 Структурируем неструктурированные данные\n⚡ Автоматизируем процессы от А до Я\n💻 Full-stack разработка на высшем уровне\n🎯 100% наших AI-решений работают в продакшене',
    
    services: '⚡ Наши услуги:\n🤖 AI/ML Solutions (GPT интеграции, custom ML модели)\n📊 Data Engineering (структурирование больших данных)\n🔄 Process Automation (автоматизация бизнес-процессов)\n🧠 NLP & Document Processing (обработка текстов и документов)\n⚙️ Workflow Automation (от Zapier до custom решений)\n🔗 API Integrations (интеграции с любыми сервисами)\n💼 Full-Stack Development (веб и мобильные приложения)',
    
    coffee: '☕ Brewing coffee...\n[████████████] 100%\n✨ Кофе готов! \n🔋 Энергия: +9000!\n💪 Продуктивность: МАКСИМУМ!\n⚡ Статус: Готов обучать нейросети 24/7',
    
    hire: '🎉 Отличное решение!\n📧 Email: hello@fullfaq.dev\n💬 Telegram: @fullfaq_team\n💰 Цены: договорные (принимаем кофе и биткоины)\n⏰ Время ответа: быстрее, чем обучается GPT-4\n🚀 Начнём прямо сейчас!',
    
    joke: '🤣 Почему программисты путают Хэллоуин и Рождество?\n\n🎃 Oct 31 == Dec 25 🎄\n\n(если не понял шутку - переведи числа в разные системы счисления)',
    
    hack: '🔐 Initiating hack sequence...\n🕐 Bypassing firewall...\n🕑 Cracking passwords...\n🕒 Accessing mainframe...\n▓▓▓▓▓▓▓▓▓▓ 100%\n✅ ACCESS GRANTED!\n\n😎 Шучу! Мы белые хакеры.\n🛡️ Только этичный взлом и защита ваших систем!',
    
    deploy: '🚀 Initiating deployment sequence...\n📦 Building application...\n✅ Tests passed (удивительно!)\n🔄 Pushing to production...\n🌍 Going live...\n\n💥 DEPLOYED!\n✨ Всё работает! (пока никто не заметил баги)',
    
    pizza: '🍕 Connecting to pizzahut.ru...\n📞 Calling: +7-800-...\n⏰ Delivery time: 30 min\n\n🎉 Пицца заказана!\n💡 А пока можно написать ещё пару функций...\n(на самом деле нет, это просто симуляция)',
    
    motivate: '💪 МОТИВАЦИОННАЯ РЕЧЬ:\n\n"Ты лучший программист! 👨‍💻\nТвой код идеален! ✨\nБагов не будет! 🐛❌\n\n...сказал никто и никогда.\n\nНо продолжай стараться! 🚀\nКофе поможет! ☕"',
    
    fortune: '🔮 Случайная мудрость дня:\n\n"' + [
      'Лучший способ предсказать будущее - написать его в коде',
      'Кофе - это не напиток, это способ жизни программиста',
      'Работает на моей машине ™',
      'Если код работает - не трогай его',
      'Баги - это не ошибки, это недокументированные фичи',
      'Ctrl+Z - лучший друг разработчика',
      'npm install решает 50% проблем. Остальные 50% - кофе',
    ][Math.floor(Math.random() * 7)] + '"\n\n- Мудрый программист',
    
    matrix: '🕶️ Wake up, Neo...\n\n⚫⚫⚫⚫⚫⚫⚫⚫⚫⚫\n⚫⚫⚫⚫⚫⚫⚫⚫⚫⚫\n⚫⚫⚫⚫⚫⚫⚫⚫⚫⚫\n\n💊 Выбери таблетку:\n🔴 Красная - увидишь наш код\n🔵 Синяя - продолжишь жить в неведении\n\n(спойлер: обе ведут к нашему портфолио)',
    
    stackoverflow: '📚 Opening StackOverflow...\n\n🔍 Search: "how to center a div"\n📊 Results: 2,847,392 answers\n\n🤔 Копируем первый ответ...\n📋 Copied!\n✅ Проблема решена!\n\n(так все делают, не отрицай)',
    
    clear: 'CLEAR',
    
    time: `⏰ Текущее время: ${new Date().toLocaleTimeString('ru-RU')}\n📅 Дата: ${new Date().toLocaleDateString('ru-RU')}\n\n⏳ Времени до дедлайна: всегда мало\n☕ Времени на кофе: всегда есть`,
    
    status: '🟢 STATUS: ONLINE\n💻 CPU: 99.9% (работаем на пределе)\n🧠 RAM: 15.9/16GB (как всегда Chrome...)\n☕ Coffee Level: CRITICAL ⚠️\n🚀 Проектов в работе: 42\n🐛 Активных багов: 0 (официально)\n💪 Готовность к новым проектам: 💯%',
    
    sudo: '🔐 [sudo] password for user:\n\n⚠️ Nice try!\n❌ Access denied!\n\n(думал, это сработает? 😏)',
    
    ls: '📁 Listing files...\n\n📄 awesome-project.js\n📄 another-cool-app.tsx\n📄 secret-sauce.ts\n📄 magic.css\n📁 node_modules/ (10GB)\n📄 package.json\n📄 README.md (никто не читает)\n\n✨ Всё чисто и организованно!',
    
    cat: '😺 Мяу?\n\nОшибка: кот не найден.\nНо можем показать cat README.md:\n\n"# Awesome Project\nTODO: написать документацию"\n\n...всегда так.',
  };
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setTerminalText(fullText.slice(0, i + 1));
        i++;
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 4000);
    return () => clearInterval(glitchInterval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setCursorTrail(prev => [...prev.slice(-20), { x: e.clientX, y: e.clientY, id: Date.now() }]);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  // Auto-play funny commands
  useEffect(() => {
    let commandIndex = 0;
    let timeoutId;
    
    const playNextCommand = () => {
      if (commandIndex >= funnyCommands.length) {
        commandIndex = 0;
      }
      
      const command = funnyCommands[commandIndex];
      setIsTyping(true);
      
      let i = 0;
      const typingInterval = setInterval(() => {
        if (i <= command.cmd.length) {
          setCurrentCommand(command.cmd.slice(0, i));
          i++;
        } else {
          clearInterval(typingInterval);
          
          timeoutId = setTimeout(() => {
            setTerminalLines(prev => [
              ...prev,
              { type: 'command', text: command.cmd },
              { type: 'response', text: command.response }
            ]);
            setCurrentCommand('');
            setIsTyping(false);
            commandIndex++;
            
            timeoutId = setTimeout(playNextCommand, command.delay + 2000);
          }, 500);
        }
      }, 50);
    };
    
    timeoutId = setTimeout(playNextCommand, 3000);
    
    return () => {
      clearTimeout(timeoutId);
      setIsTyping(false);
    };
  }, []);

  useEffect(() => {
    if (terminalContentRef.current) {
      terminalContentRef.current.scrollTop = terminalContentRef.current.scrollHeight;
    }
  }, [terminalLines, isTyping, currentCommand]);

  const handleTerminalInput = (e) => {
    if (e.key === 'Enter' && currentCommand.trim() && !isTyping) {
      const cmd = currentCommand.trim().toLowerCase();
      
      if (cmd === 'clear') {
        setTerminalLines([]);
        setTerminalHistory(prev => [...prev, cmd]);
      } else {
        const response = availableCommands[cmd] || `❌ Команда "${cmd}" не найдена. Введите "help" для списка команд.`;
        
        setTerminalLines(prev => [
          ...prev,
          { type: 'command', text: currentCommand },
          { type: 'response', text: response }
        ]);
        setTerminalHistory(prev => [...prev, cmd]);
      }
      
      setCurrentCommand('');
    }
  };

  const services = [
    { 
      icon: Brain, 
      title: 'AI & Machine Learning', 
      desc: 'От GPT интеграций до custom нейросетей. Обучаем ИИ быть умнее вашего конкурента',
      color: 'from-purple-400 to-pink-500',
      hoverColor: 'shadow-purple-500/50'
    },
    { 
      icon: Database, 
      title: 'Data Engineering', 
      desc: 'Структурируем ваши терабайты хаоса в организованные данные. Как Unstructured, но лучше',
      color: 'from-blue-400 to-cyan-500',
      hoverColor: 'shadow-blue-500/50'
    },
    { 
      icon: Zap, 
      title: 'Process Automation', 
      desc: 'Автоматизируем всё: от рутины до сложных бизнес-процессов. Ваши сотрудники скажут спасибо',
      color: 'from-yellow-400 to-orange-500',
      hoverColor: 'shadow-yellow-500/50'
    },
    { 
      icon: Code2,
      title: 'NLP & Documents', 
      desc: 'Обрабатываем любые тексты и документы. OCR, извлечение данных, семантический анализ',
      color: 'from-green-400 to-emerald-500',
      hoverColor: 'shadow-green-500/50'
    },
    { 
      icon: Globe,
      title: 'API Integrations', 
      desc: 'Интегрируем с любыми сервисами. Если есть API - мы это свяжем',
      color: 'from-cyan-400 to-teal-500',
      hoverColor: 'shadow-cyan-500/50'
    },
    { 
      icon: Cpu,
      title: 'Full-Stack Development', 
      desc: 'Web, Mobile, Backend - создаём полный продукт под ключ',
      color: 'from-indigo-400 to-purple-500',
      hoverColor: 'shadow-indigo-500/50'
    },
    { 
      icon: Rocket,
      title: 'AI Генерация контента', 
      desc: 'Видео, изображения, голос, музыка — создаём любой контент с помощью нейросетей. Ваш креатив на автопилоте',
      color: 'from-rose-400 to-orange-500',
      hoverColor: 'shadow-rose-500/50'
    },
  ];

  const techStack = [
    { name: 'React', color: '#61DAFB', icon: '⚛️' },
    { name: 'Node.js', color: '#339933', icon: '🟢' },
    { name: 'Python', color: '#3776AB', icon: '🐍' },
    { name: 'PostgreSQL', color: '#336791', icon: '🐘' },
    { name: 'MongoDB', color: '#47A248', icon: '🍃' },
    { name: 'Docker', color: '#2496ED', icon: '🐳' },
    { name: 'AWS', color: '#FF9900', icon: '☁️' },
    { name: 'TypeScript', color: '#3178C6', icon: '📘' },
    { name: 'GraphQL', color: '#E10098', icon: '◈' },
    { name: 'Redis', color: '#DC382D', icon: '⚡' },
    { name: 'Kubernetes', color: '#326CE5', icon: '☸️' },
    { name: 'Next.js', color: '#000000', icon: '▲' },
  ];

  const stats = [
    { value: '500+', label: 'Чашек кофе', icon: Coffee, suffix: '/месяц' },
    { value: '99.9%', label: 'Uptime', icon: Server, suffix: '' },
    { value: '42', label: 'Проектов', icon: Rocket, suffix: '& counting' },
    { value: '∞', label: 'Строк кода', icon: Terminal, suffix: 'и ещё пишем' },
  ];

  const team = [
    { name: 'The Architect', role: 'CEO', status: 'coding', avatar: '👨‍💻' },
    { name: 'Debug Queen', role: 'CTO', status: 'debugging', avatar: '👩‍💻' },
    { name: 'Code Ninja', role: 'Lead Dev', status: 'online', avatar: '🥷' },
    { name: 'Pixel Master', role: 'Designer', status: 'designing', avatar: '🎨' },
  ];

  return (
    <div className="bg-black text-green-400 min-h-screen overflow-hidden relative font-mono">
      {/* Pixel Background */}
      <PixelBackground />

      {/* Matrix Rain Effect */}
      {showMatrix && <MatrixRain />}

      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            initial={{ x: `${particle.x}vw`, y: `${particle.y}vh`, opacity: 0 }}
            animate={{
              y: ['0vh', '100vh'],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'linear',
            }}
            style={{ width: particle.size, height: particle.size }}
          />
        ))}
      </div>

      {/* Cursor Trail */}
      {cursorTrail.map((point, index) => (
        <motion.div
          key={point.id}
          className="fixed w-2 h-2 bg-cyan-400 rounded-full pointer-events-none mix-blend-screen"
          initial={{ x: point.x, y: point.y, opacity: 0.8, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.5 }}
          style={{ zIndex: 9999, imageRendering: 'pixelated' }}
        />
      ))}

      {/* Scanlines */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500 to-transparent animate-scan" 
             style={{ backgroundSize: '100% 3px', height: '200%' }} />
      </div>

      {/* Grid Background */}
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

      {/* Hero Section */}
      <motion.section 
        ref={heroRef}
        style={{ opacity, scale }}
        className="min-h-screen flex items-center justify-center relative px-4 pt-20"
      >
        {/* Glowing orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl opacity-20"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="max-w-6xl w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Status Badge */}
            <motion.div
              className="inline-block mb-8 px-6 py-3 border-2 border-green-500 bg-black/50 backdrop-blur-sm"
              style={{ imageRendering: 'pixelated' }}
              animate={{
                boxShadow: [
                  '0 0 20px rgba(0,255,0,0.3)',
                  '0 0 40px rgba(0,255,0,0.6)',
                  '0 0 20px rgba(0,255,0,0.3)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="flex items-center gap-3">
                <motion.div
                  className="w-3 h-3 bg-green-400 rounded-full"
                  style={{ imageRendering: 'pixelated' }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-green-400 font-bold">STATUS: ONLINE & READY TO HACK</span>
              </div>
            </motion.div>
            
            {/* Terminal Line */}
            <div className="mb-8 text-cyan-400 text-lg bg-black/50 backdrop-blur-sm p-4 border-l-4 border-cyan-400">
              {terminalText}<motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >█</motion.span>
            </div>
            
            {/* Main Title */}
            <motion.h1 
              className={`text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black mb-8 ${glitchActive ? 'glitch' : ''}`}
              data-text="<fullFaq.dev/>"
              whileHover={{ scale: 1.02 }}
              style={{ imageRendering: 'pixelated' }}
            >
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-cyan-400 to-pink-500 animate-gradient-x">
                  {'<fullFaq.dev/>'}
                </span>
                <motion.span
                  className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-cyan-400 to-green-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: glitchActive ? [0, 0.3, 0] : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {'<fullFaq.dev/>'}
                </motion.span>
              </span>
            </motion.h1>
            
            {/* Subtitle */}
            <motion.div 
              className="border-l-4 border-pink-500 pl-6 mb-12 bg-black/30 backdrop-blur-sm py-4"
              whileHover={{ borderColor: '#00ffff', paddingLeft: '2rem' }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-2xl md:text-4xl text-gray-300 mb-4 font-bold">
                // AI × Data × Automation
              </p>
              <p className="text-lg md:text-xl text-gray-400">
                Структурируем ваши данные, автоматизируем процессы и внедряем ИИ там, где другие видят только хаос
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-6 items-center sm:items-start">
              {/* SUPER Interactive Order Button */}
              <motion.a
                href="https://telegram.me/cryptomeria_application_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-10 py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white font-bold text-lg overflow-hidden cursor-pointer"
                style={{ imageRendering: 'pixelated' }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(236, 72, 153, 0.5), 0 0 40px rgba(139, 92, 246, 0.3)',
                    '0 0 40px rgba(236, 72, 153, 0.8), 0 0 60px rgba(139, 92, 246, 0.5), 0 0 80px rgba(6, 182, 212, 0.3)',
                    '0 0 20px rgba(236, 72, 153, 0.5), 0 0 40px rgba(139, 92, 246, 0.3)',
                  ],
                }}
                transition={{ 
                  boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-500"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{ backgroundSize: '200% 200%' }}
                />
                
                {/* Glitter effect */}
                <motion.div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%)',
                    backgroundSize: '200% 200%',
                  }}
                  animate={{
                    backgroundPosition: ['-100% -100%', '200% 200%'],
                  }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Pulsing border */}
                <motion.div
                  className="absolute inset-0 border-2 border-white/50"
                  animate={{
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                
                <span className="relative z-10 flex items-center gap-3">
                  <motion.span
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                  >
                    🚀
                  </motion.span>
                  <span className="font-black tracking-wide">ЗАКАЗАТЬ ПРОЕКТ</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  >
                    <MessageSquare className="w-5 h-5" />
                  </motion.span>
                </span>
              </motion.a>

              <motion.button
                className="group relative px-10 py-5 bg-gradient-to-r from-green-500 to-cyan-500 text-black font-bold text-lg overflow-hidden"
                style={{ imageRendering: 'pixelated' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowMatrix(!showMatrix)}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-pink-500"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  <Rocket className="w-5 h-5" />
                  {showMatrix ? 'Выход из Matrix' : '>> Войти в Matrix'}
                </span>
              </motion.button>
              
              <div className="relative">
                    {/* Pixel Miner стоит на краю кнопки */}
                    <motion.div
                      className="absolute z-20 hidden sm:block"
                      style={{ 
                        bottom: '100%',
                        left: '8px',
                        filter: 'drop-shadow(0 0 10px rgba(0, 255, 255, 0.5))',
                        imageRendering: 'pixelated',
                      }}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.5, duration: 0.5 }}
                    >
                      <PixelMiner />
                    </motion.div>

                    <Link to={createPageUrl('Projects')}>
                  <motion.button
                    className="relative px-10 py-5 border-2 border-cyan-400 text-cyan-400 font-bold text-lg overflow-hidden group"
                    style={{ imageRendering: 'pixelated' }}
                    whileHover={{ scale: 1.05, borderColor: '#ff00ff' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-cyan-400"
                      initial={{ y: '100%' }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10 group-hover:text-black transition-colors flex items-center gap-2">
                      <Code2 className="w-5 h-5" />
                      {'<Портфолио/>'}
                    </span>
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Code Snippets */}
        <motion.div
          className="absolute top-20 right-10 text-xs text-green-500 opacity-40 hidden lg:block bg-black/50 backdrop-blur-sm p-4 border border-green-500"
          style={{ imageRendering: 'pixelated' }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <pre>{`const ai = await GPT.analyze(data);
const structured = unstructured(chaos);
return automate(everything);`}</pre>
        </motion.div>

        <motion.div
          className="absolute bottom-40 left-10 text-xs text-cyan-500 opacity-40 hidden lg:block bg-black/50 backdrop-blur-sm p-4 border border-cyan-500"
          style={{ imageRendering: 'pixelated' }}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        >
          <pre>{`pipeline.extract(documents)
  .structure()
  .automate();`}</pre>
        </motion.div>
      </motion.section>

      {/* Interactive Stats Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-black mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400"
            style={{ imageRendering: 'pixelated' }}
          >
            // Живая статистика
          </motion.h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <InteractiveCard icon={Brain} title="AI Models" value={<LiveCounter end={127} suffix="+" />} delay={0} />
            <InteractiveCard icon={Database} title="Data TB" value={<LiveCounter end={850} suffix=" TB" />} delay={0.1} />
            <InteractiveCard icon={Zap} title="Automations" value={<LiveCounter end={1543} suffix="+" />} delay={0.2} />
            <InteractiveCard icon={Coffee} title="Coffee" value={<LiveCounter end={9001} suffix="☕" />} delay={0.3} />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 border-t border-green-900 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-12 md:mb-16 text-cyan-400"
            style={{ imageRendering: 'pixelated' }}
          >
            <span className="inline-block">{'//'}</span>{' '}
            <motion.span
              className="inline-block"
              animate={{ 
                textShadow: [
                  '0 0 20px rgba(0,255,255,0.5)',
                  '0 0 40px rgba(0,255,255,0.8)',
                  '0 0 20px rgba(0,255,255,0.5)'
                ] 
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Наши услуги
            </motion.span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                onHoverStart={() => setActiveService(idx)}
                onHoverEnd={() => setActiveService(null)}
                className="group relative bg-black border-2 border-green-500 p-8 cursor-pointer overflow-hidden"
                style={{ imageRendering: 'pixelated' }}
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                />
                
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cyan-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={activeService === idx ? { rotate: 360 } : {}}
                  transition={{ duration: 1 }}
                />

                <div className="relative z-10">
                  <motion.div
                    animate={activeService === idx ? { rotate: 360, scale: 1.2 } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <service.icon className="w-14 h-14 text-green-400 mb-4 group-hover:text-cyan-400 transition-colors" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-green-400 mb-3 group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {service.desc}
                  </p>

                  <motion.div
                    className="flex items-center gap-2 text-pink-400 text-sm font-bold"
                    initial={{ x: -10, opacity: 0 }}
                    animate={activeService === idx ? { x: 0, opacity: 1 } : { x: -10, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span>Узнать больше</span>
                    <ChevronRight className="w-4 h-4" />
                  </motion.div>
                </div>

                <motion.div
                  className={`absolute inset-0 ${service.hoverColor} opacity-0 group-hover:opacity-100 pointer-events-none`}
                  style={{ boxShadow: `0 0 30px` }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-4 border-t border-green-900 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-6xl font-black mb-12 md:mb-16 text-center"
            style={{ imageRendering: 'pixelated' }}
          >
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              // Технологический арсенал
            </span>
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {techStack.map((tech, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.1, 
                  rotate: [0, -5, 5, 0],
                  zIndex: 50,
                }}
                className="group relative"
                style={{ imageRendering: 'pixelated' }}
              >
                <div className="bg-black border-2 border-gray-700 p-6 text-center group-hover:border-cyan-400 transition-all">
                  <motion.div
                    className="text-4xl mb-3"
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: idx * 0.2 }}
                  >
                    {tech.icon}
                  </motion.div>
                  <div className="text-green-400 font-bold group-hover:text-cyan-400 transition-colors">
                    {tech.name}
                  </div>
                  
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                    style={{ 
                      boxShadow: `0 0 30px ${tech.color}`,
                      filter: 'blur(10px)'
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-gray-500 text-sm">
              ... и еще куча модных аббревиатур типа <span className="text-pink-400">REST</span>, <span className="text-cyan-400">gRPC</span>, <span className="text-green-400">WebSocket</span>, <span className="text-yellow-400">SSR</span>, <span className="text-purple-400">SSG</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 border-t border-green-900 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-6xl font-black mb-12 md:mb-16 text-center text-green-400"
            style={{ imageRendering: 'pixelated' }}
          >
            // Команда киборгов
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, rotateY: 90 }}
                whileInView={{ opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="group relative"
                style={{ imageRendering: 'pixelated' }}
              >
                <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-green-500 p-6 text-center group-hover:border-cyan-400 transition-all">
                  <motion.div
                    className="text-6xl mb-4"
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: idx * 0.5 }}
                  >
                    {member.avatar}
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-green-400 mb-1 group-hover:text-cyan-400 transition-colors">
                    {member.name}
                  </h3>
                  
                  <div className="text-gray-400 text-sm mb-3">{member.role}</div>
                  
                  <div className="flex items-center justify-center gap-2">
                    <motion.div
                      className="w-2 h-2 bg-green-400 rounded-full"
                      style={{ imageRendering: 'pixelated' }}
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="text-xs text-green-400">{member.status}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Terminal Contact Section */}
      <section className="py-20 px-4 border-t border-green-900 relative">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black mb-12 text-center"
            style={{ imageRendering: 'pixelated' }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-500">
              // Интерактивный терминал
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-500 overflow-hidden relative"
            style={{ imageRendering: 'pixelated' }}
          >
            <motion.div
              className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-pink-500"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-pink-500"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            />

            {/* Terminal Header */}
            <div className="bg-gray-800 px-6 py-3 flex items-center justify-between border-b-2 border-cyan-500">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <motion.div 
                    className="w-3 h-3 rounded-full bg-red-500"
                    style={{ imageRendering: 'pixelated' }}
                    whileHover={{ scale: 1.3 }}
                  />
                  <motion.div 
                    className="w-3 h-3 rounded-full bg-yellow-500"
                    style={{ imageRendering: 'pixelated' }}
                    whileHover={{ scale: 1.3 }}
                  />
                  <motion.div 
                    className="w-3 h-3 rounded-full bg-green-500"
                    style={{ imageRendering: 'pixelated' }}
                    whileHover={{ scale: 1.3 }}
                  />
                </div>
                <span className="text-cyan-400 text-sm">root@fullfaq:~/terminal$</span>
              </div>
              <div className="text-xs text-gray-500">
                Попробуйте: <span className="text-cyan-400">help</span> или <span className="text-pink-400">joke</span>
              </div>
            </div>

            {/* Terminal Content */}
            <div 
              ref={terminalContentRef}
              className="p-6 space-y-2 min-h-[400px] max-h-[500px] overflow-y-auto bg-black/50 scroll-smooth"
            >
              <div className="text-green-400 text-sm mb-4">
                <p>🚀 Добро пожаловать в интерактивный терминал fullFaq.dev!</p>
                <p>Введите "help" для списка доступных команд</p>
                <p className="text-cyan-400 mt-2">{'>'} Или просто смотрите, как мы автоматически показываем магию...</p>
              </div>

              {/* Terminal Lines */}
              <AnimatePresence>
                {terminalLines.map((line, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-sm"
                  >
                    {line.type === 'command' ? (
                      <div className="flex items-center gap-2 text-cyan-400">
                        <span className="text-pink-400">$</span>
                        <span>{line.text}</span>
                      </div>
                    ) : (
                      <div className="text-green-400 pl-4 whitespace-pre-wrap mb-3 bg-gray-900/50 p-2 border-l-2 border-green-500">
                        {line.text}
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Current typing command (for auto-play) */}
              {isTyping && (
                <div className="flex items-center gap-2 text-cyan-400 text-sm">
                  <span className="text-pink-400">$</span>
                  <span>{currentCommand}</span>
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >
                    █
                  </motion.span>
                </div>
              )}

              {/* User Input Line (only if not auto-typing) */}
              {!isTyping && (
                <div className="flex items-center gap-2 text-cyan-400 text-sm">
                  <span className="text-pink-400">$</span>
                  <input
                    ref={terminalInputRef}
                    type="text"
                    value={currentCommand}
                    onChange={(e) => setCurrentCommand(e.target.value)}
                    onKeyDown={handleTerminalInput}
                    onClick={(e) => e.currentTarget.focus()}
                    className="flex-1 bg-transparent outline-none border-none text-green-400 font-mono"
                    placeholder="введите команду..."
                    autoComplete="off"
                  />
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  >
                    █
                  </motion.span>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-900 border-t-2 border-cyan-500 px-6 py-4">
              <div className="flex flex-wrap gap-2 mb-4">
                {['help', 'services', 'coffee', 'joke', 'hack', 'deploy', 'pizza'].map((cmd) => (
                  <motion.button
                    key={cmd}
                    onClick={() => {
                      if (isTyping) return;
                      const response = availableCommands[cmd];
                      if (cmd === 'clear') {
                        setTerminalLines([]);
                      } else {
                        setTerminalLines(prev => [
                          ...prev,
                          { type: 'command', text: cmd },
                          { type: 'response', text: response }
                        ]);
                      }
                      setTerminalHistory(prev => [...prev, cmd]);
                      setCurrentCommand('');
                      if (terminalInputRef.current) {
                        terminalInputRef.current.focus();
                      }
                    }}
                    className="px-3 py-1 border border-green-500 text-green-400 hover:bg-green-500 hover:text-black transition-all text-xs font-bold"
                    style={{ imageRendering: 'pixelated' }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isTyping}
                  >
                    {cmd}
                  </motion.button>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                {[
                  { icon: Mail, label: 'Email', href: 'mailto:hello@fullfaq.dev', external: false },
                  { icon: MessageSquare, label: 'Telegram', href: 'https://telegram.me/cryptomeria_application_bot', external: true },
                  { icon: Github, label: 'GitHub', href: '#', external: false }
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-2 px-4 py-2 border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-black transition-all relative overflow-hidden"
                    style={{ imageRendering: 'pixelated' }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-green-500"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <social.icon className="w-4 h-4 relative z-10" />
                    <span className="relative z-10 font-bold text-sm">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center space-y-4"
          >
            <p className="text-gray-500 text-sm">
              © 2026 fullFaq.dev. Все права защищены 256-битным шифрованием
            </p>
            <p className="text-xs text-gray-600">
              // Работает на чистом кофеине и энтузиазме
            </p>
            <motion.p 
              className="text-xs text-cyan-400 font-mono"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              v2.0.0-cyberpunk-pixel-edition 🎮
            </motion.p>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(60px, 60px); }
        }

        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-gradient-x {
          background-size: 200% auto;
          animation: gradient-x 3s ease infinite;
        }

        .animate-scan {
          animation: scan 8s linear infinite;
        }

        .glitch {
          position: relative;
        }

        .glitch::before,
        .glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: transparent;
        }

        .glitch::before {
          left: 2px;
          text-shadow: -2px 0 #ff00de;
          clip: rect(24px, 9999px, 90px, 0);
          animation: glitch-anim-2 3s infinite linear alternate-reverse;
        }

        .glitch::after {
          left: -2px;
          text-shadow: -2px 0 #00fff9;
          clip: rect(85px, 9999px, 140px, 0);
          animation: glitch-anim 2.5s infinite linear alternate-reverse;
        }

        @keyframes glitch-anim {
          0% { clip: rect(89px, 9999px, 94px, 0); transform: skew(0.3deg); }
          10% { clip: rect(60px, 9999px, 35px, 0); transform: skew(0.5deg); }
          20% { clip: rect(23px, 9999px, 100px, 0); transform: skew(0.2deg); }
          30% { clip: rect(70px, 9999px, 15px, 0); transform: skew(0.8deg); }
          40% { clip: rect(50px, 9999px, 80px, 0); transform: skew(0.1deg); }
          50% { clip: rect(10px, 9999px, 120px, 0); transform: skew(0.6deg); }
          60% { clip: rect(90px, 9999px, 40px, 0); transform: skew(0.4deg); }
          70% { clip: rect(30px, 9999px, 90px, 0); transform: skew(0.7deg); }
          80% { clip: rect(75px, 9999px, 20px, 0); transform: skew(0.3deg); }
          90% { clip: rect(45px, 9999px, 110px, 0); transform: skew(0.5deg); }
          100% { clip: rect(65px, 9999px, 55px, 0); transform: skew(0.2deg); }
        }

        @keyframes glitch-anim-2 {
          0% { clip: rect(65px, 9999px, 119px, 0); transform: skew(0.5deg); }
          10% { clip: rect(90px, 9999px, 25px, 0); transform: skew(0.7deg); }
          20% { clip: rect(10px, 9999px, 80px, 0); transform: skew(0.3deg); }
          30% { clip: rect(40px, 9999px, 60px, 0); transform: skew(0.6deg); }
          40% { clip: rect(95px, 9999px, 5px, 0); transform: skew(0.4deg); }
          50% { clip: rect(20px, 9999px, 100px, 0); transform: skew(0.8deg); }
          60% { clip: rect(85px, 9999px, 30px, 0); transform: skew(0.2deg); }
          70% { clip: rect(55px, 9999px, 75px, 0); transform: skew(0.5deg); }
          80% { clip: rect(15px, 9999px, 95px, 0); transform: skew(0.6deg); }
          90% { clip: rect(70px, 9999px, 45px, 0); transform: skew(0.3deg); }
          100% { clip: rect(35px, 9999px, 85px, 0); transform: skew(0.7deg); }
        }
      `}</style>
    </div>
  );
}
