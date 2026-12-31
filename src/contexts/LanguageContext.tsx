import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'pt' | 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  pt: {
    'nav.home': 'Início',
    'nav.portfolio': 'Trabalhos',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.cta': 'Chamar no WhatsApp',

    'hero.badge': 'Agenda aberta · Novos projetos',
    'hero.title.main': 'Edição de vídeo com ritmo, história e identidade.',
    'hero.desc.main': 'Sou o Guironas. Edito videoclipes, vlogs de viagem, receitas, reels e vídeos comerciais — respeitando o clima de cada gravação e entregando no combinado.',
    'hero.cta.whatsapp': 'Conversar sobre um vídeo',
    'hero.cta.portfolio': 'Explorar pastas',

    'projects.section_tag': 'Portfólio em pastas',
    'projects.section_title': 'Escolha o que você quer assistir',
    'projects.watch': 'Assistir com áudio',
    'projects.featured_label': 'Destaque 16:9 · Videoclipe Oficial',

    'projects.folder.videoclipe': 'Videoclipes',
    'projects.folder.videoclipe.badge': '16:9 · Destaque',
    'projects.folder.videoclipe.desc': 'Sincronia na batida, speed ramps e acabamento visual para a música ganhar força na tela.',

    'projects.folder.vlogs': 'Vlogs de Viagem',
    'projects.folder.vlogs.badge': '9:16 · Viagem',
    'projects.folder.vlogs.desc': 'Viagens, ruas e bastidores editados com leveza, som ambiente e ritmo gostoso de acompanhar.',

    'projects.folder.receitas': 'Receitas',
    'projects.folder.receitas.badge': '9:16 · Cozinha',
    'projects.folder.receitas.desc': 'Preparos leves, som real de cozinha, cortes diretos e legendas fáceis de ler no celular.',

    'projects.folder.curtos': 'Anúncios & Curtos',
    'projects.folder.curtos.badge': 'Reels & Comercial',
    'projects.folder.curtos.desc': 'Reels, Shorts e vídeos comerciais rápidos pensados para prender o olhar logo nos primeiros segundos.',

    'projects.clip.category': 'Videoclipe Oficial · 16:9',
    'projects.clip.title': 'MC Tom da VG — Cadê Você',
    'projects.clip.client': 'MC Tom da VG & DJ IAM',
    'projects.clip.desc': 'Clipe editado em 60 FPS com cortes cravados na batida, speed ramps suaves e tratamento de cor pensado para segurar o clima da música do início ao fim.',
    'projects.clip.note': 'Clima noturno, sincro milimétrica no beat e ritmo de cinema em tela cheia.',

    'projects.tailandia.category': 'Vlog de Viagem · 9:16',
    'projects.tailandia.title': 'Night Market na Tailândia',
    'projects.tailandia.client': 'Viagem & Cultura de Rua',
    'projects.tailandia.desc': 'Passeio pelo Ao Nang Night Market mostrando comidas típicas, movimento das ruas e bastidores da viagem com ritmo leve e envolvente.',
    'projects.tailandia.note': 'Cortes ágeis, som ambiente e sensação de caminhar junto pela feira noturna.',

    'projects.gordinho.category': 'Videoclipe · 16:9',
    'projects.gordinho.title': 'Lembra Daquele Gordinho',
    'projects.gordinho.client': 'Videoclipe Oficial',
    'projects.gordinho.desc': 'Videoclipe editado em 16:9 com cortes no ritmo da faixa, transições marcantes e tratamento de cor para destacar a história e a energia da música.',
    'projects.gordinho.note': 'Narrativa musical com cortes precisos na batida e acabamento de cinema em 16:9.',

    'projects.receita.category': 'Receita & Rotina · 9:16',
    'projects.receita.title': 'Café da Manhã & Bebida de Morango',
    'projects.receita.client': 'Cozinha · Pré-Campeonato',
    'projects.receita.desc': 'Preparo matinal na cozinha com bebida de morango, pão e ovos — cortes dinâmicos no ritmo da fala, som natural e legendas claras.',
    'projects.receita.note': 'Leveza de rotina real na cozinha, sem exageros e gostoso de assistir.',

    'projects.produtos.category': 'Comercial · 9:16',
    'projects.produtos.title': 'Produtos — Unboxing & Apresentação',
    'projects.produtos.client': 'Marca & E-commerce',
    'projects.produtos.desc': 'Vídeo curto apresentando o produto de forma natural e direta, valorizando detalhes reais e ritmo fluido para redes sociais.',
    'projects.produtos.note': 'Foco no produto, cortes limpos e clareza para quem está rolando o feed.',

    'projects.treino.category': 'Reels · 9:16',
    'projects.treino.title': 'Treino de Pernas Motivacional',
    'projects.treino.client': 'Esporte & Energia',
    'projects.treino.desc': 'Edição rápida na academia com cortes na batida e sound design marcante para passar a intensidade do treino em poucos segundos.',
    'projects.treino.note': 'Energia alta, cortes sincronizados e impacto visual do começo ao fim.',

    'about.title.1': 'Não é só cortar vídeo.',
    'about.subtitle.1': 'É sentir o ritmo e respeitar a história de quem está na tela.',
    'about.tags.1': 'Ritmo',
    'about.tags.2': 'História',
    'about.tags.3': 'Videoclipes',
    'about.tags.4': 'Vlogs',
    'about.tags.5': 'Sound Design',
    'about.title.2': 'Do bruto ao vídeo pronto',
    'about.raw': 'Material Bruto',
    'about.final': 'Edição Final',
    'about.steps': 'Decupagem · Ritmo · Motion · Sound Design · Legendas · Cor',
    'about.title.3': 'Prazer, sou o Gui.',
    'about.desc': 'Sou editor de vídeo e gosto de transitar entre estilos diferentes — de um videoclipe cheio de energia até um vlog de viagem leve ou uma receita gravada em casa.',
    'about.pipeline.title': 'Ferramentas que uso no dia a dia',
    'about.pipeline.desc': 'Adobe Premiere Pro · After Effects · DaVinci Resolve · CapCut Pro · Color Grading · Sound Design',

    'clients.title': 'Quem já trabalhou comigo',
    'clients.role.1': 'Criadora de Conteúdo',
    'clients.quote.1': 'O Guironas não apenas edita, ele entende exatamente o ritmo que o meu público gosta. Meus vídeos nunca tiveram tanta interação e resposta como agora. Trabalho impecável e entrega sempre no prazo.',
    'clients.role.2': 'Cosplayer & Influenciadora',
    'clients.quote.2': 'Incrível como ele consegue captar a essência do personagem e transformar em uma edição cinematográfica para o Reels. A agilidade no Same-Day Edit fez toda a diferença no evento.',
    'clients.role.3': 'Diretor de Marketing',
    'clients.quote.3': 'A comunicação é excelente. O processo flui de forma muito profissional desde a ideia até a entrega final. A sensibilidade para alinhar estética e objetivo da nossa marca foi fundamental.',

    'workflow.tag': 'Como trabalho',
    'workflow.title': 'Um processo simples e transparente',
    'workflow.subtitle': 'Sem burocracia: alinhamos o estilo do vídeo, edito com cuidado e ajustamos juntos até ficar com a sua cara.',
    'workflow.step1.title': 'Conversa e Referências',
    'workflow.step1.desc': 'Você me manda o material e conta o clima que imagina para o vídeo — trilha, ritmo e referências.',
    'workflow.step2.title': 'Edição, Som e Cor',
    'workflow.step2.desc': 'Faço a decupagem, cortes no tempo certo, tratamento de cor, legendas e efeitos sonoros na medida.',
    'workflow.step3.title': 'Revisão Tranquila',
    'workflow.step3.desc': 'Você assiste, aponta o que quiser ajustar e refinamos juntos até ficar exatamente como esperava.',
    'workflow.step4.title': 'Arquivo Pronto pra Postar',
    'workflow.step4.desc': 'Entrega em alta definição (até 4K/60FPS) no formato certo para YouTube, Reels, TikTok ou onde publicar.',
    'workflow.step1.badge': 'Alinhamento',
    'workflow.step2.badge': 'Edição & Som',
    'workflow.step3.badge': 'Ajustes Juntos',
    'workflow.step4.badge': '4K · 60 FPS',
    'workflow.step.label': 'Etapa',
    'workflow.step.of': 'de',
    'workflow.cta.question': 'Tem um prazo apertado ou uma ideia diferente?',
    'workflow.cta.button': 'Me chama direto no WhatsApp',

    'contact.title': 'Vamos tirar seu próximo vídeo do papel?',
    'contact.desc': 'Escolha abaixo o tipo de vídeo que você tem em mente para já abrir o WhatsApp com a mensagem pronta — respondo pessoalmente.',
    'contact.qualify.label': 'O que você quer editar?',
    'contact.qualify.clip': 'Videoclipe ou YouTube',
    'contact.qualify.clip.hint': 'Clipes musicais, vlogs longos e histórias em 16:9',
    'contact.qualify.short': 'Reels, Viagem, Receita ou Curto',
    'contact.qualify.short.hint': 'Vídeos verticais 9:16 com ritmo e legenda limpa',
    'contact.qualify.clip_msg': 'Olá Gui! Vi seu portfólio e quero conversar sobre a edição de um videoclipe ou vídeo para YouTube.',
    'contact.qualify.short_msg': 'Olá Gui! Vi seu portfólio e quero conversar sobre a edição de vídeos curtos (Reels, vlog ou receita).',
    'contact.cta.primary': 'Conversar no WhatsApp',
    'contact.cta.secondary': 'Ver as pastas de novo',

    'floating.cta': 'Conversar sobre um vídeo',
    'floating.whatsapp_msg': 'Olá Gui! Vi seu portfólio e gostaria de conversar sobre um vídeo.',

    'footer.tagline': 'Edição de vídeo com ritmo, história e variedade',
    'footer.payments': 'Pagamentos no Brasil (Pix) e exterior (Wise)',
    'footer.terms': 'Termos',
    'footer.privacy': 'Privacidade',
    'footer.terms.title': 'Termos de Uso',
    'footer.terms.p1': 'Estes termos regulam o acesso e o uso deste site de portfólio profissional.',
    'footer.terms.p2': 'Todo o conteúdo audiovisual, imagens, textos e design apresentados aqui pertencem a Guilherme Rodrigues (Guironas) ou aos seus respectivos clientes, sendo protegidos por direitos autorais.',
    'footer.terms.p3': 'Não é permitida a reprodução, distribuição ou uso comercial de qualquer material deste site sem autorização prévia.',
    'footer.terms.p4': 'Ao entrar em contato pelos canais disponíveis, você concorda em usar as informações de forma respeitosa e profissional.',
    'footer.privacy.title': 'Política de Privacidade',
    'footer.privacy.p1': 'Sua privacidade é respeitada aqui. Esta página explica de forma simples como lidamos com seus dados.',
    'footer.privacy.p2': 'As informações compartilhadas por e-mail ou WhatsApp são usadas apenas para responder mensagens e conversar sobre projetos.',
    'footer.privacy.p3': 'Não compartilhamos, vendemos ou repassamos seus dados para terceiros.',
    'footer.privacy.p4': 'O site armazena apenas preferências simples no navegador, como tema claro/escuro e idioma.',
  },
  en: {
    'nav.home': 'Home',
    'nav.portfolio': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cta': 'Chat on WhatsApp',

    'hero.badge': 'Booking open · New projects',
    'hero.title.main': 'Video editing with rhythm, story, and personality.',
    'hero.desc.main': "I'm Guironas. I edit music videos, travel vlogs, recipes, reels, and short commercials — matching the mood of each shoot and delivering on time.",
    'hero.cta.whatsapp': 'Chat about a video',
    'hero.cta.portfolio': 'Browse folders',

    'projects.section_tag': 'Work by folder',
    'projects.section_title': 'Pick what you want to watch',
    'projects.watch': 'Watch with sound',
    'projects.featured_label': '16:9 Spotlight · Official Music Video',

    'projects.folder.videoclipe': 'Music Videos',
    'projects.folder.videoclipe.badge': '16:9 · Featured',
    'projects.folder.videoclipe.desc': 'Beat-synced cuts, smooth speed ramps, and cinematic finishing that bring the track to life.',

    'projects.folder.vlogs': 'Travel Vlogs',
    'projects.folder.vlogs.badge': '9:16 · Travel',
    'projects.folder.vlogs.desc': 'Trips, street culture, and behind-the-scenes edited with a natural, engaging flow.',

    'projects.folder.receitas': 'Recipes',
    'projects.folder.receitas.badge': '9:16 · Kitchen',
    'projects.folder.receitas.desc': 'Warm kitchen edits with natural cooking sounds, clean pacing, and easy-to-read mobile captions.',

    'projects.folder.curtos': 'Ads & Shorts',
    'projects.folder.curtos.badge': 'Reels & Commercial',
    'projects.folder.curtos.desc': 'Reels, Shorts, and crisp short-form promos crafted to catch the eye right from the start.',

    'projects.clip.category': 'Official Music Video · 16:9',
    'projects.clip.title': 'MC Tom da VG — Cadê Você',
    'projects.clip.client': 'MC Tom da VG & DJ IAM',
    'projects.clip.desc': 'Edited at 60 FPS with tight beat-synced cuts, fluid speed ramps, and rich color grading designed to carry the energy of the song from start to finish.',
    'projects.clip.note': 'Late-night atmosphere, millimeter beat sync, and widescreen cinematic flow.',

    'projects.tailandia.category': 'Travel Vlog · 9:16',
    'projects.tailandia.title': 'Thailand Night Market',
    'projects.tailandia.client': 'Travel & Street Culture',
    'projects.tailandia.desc': 'A walk through Ao Nang Night Market showcasing street food, colorful stalls, and travel moments with a light, upbeat pace.',
    'projects.tailandia.note': 'Snappy cuts, ambient street audio, and an immersive walk-through feel.',

    'projects.gordinho.category': 'Music Video · 16:9',
    'projects.gordinho.title': 'Lembra Daquele Gordinho',
    'projects.gordinho.client': 'Official Music Video',
    'projects.gordinho.desc': '16:9 music video edited with beat-synced cuts, punchy transitions, and rich color grading to bring out the story and energy of the track.',
    'projects.gordinho.note': 'Musical storytelling with tight beat sync and widescreen cinematic polish.',

    'projects.receita.category': 'Recipe & Routine · 9:16',
    'projects.receita.title': 'Morning Recipe & Strawberry Drink',
    'projects.receita.client': 'Kitchen · Prep Routine',
    'projects.receita.desc': 'Morning kitchen routine making a strawberry drink, bread, and eggs — crisp cuts following the voice, natural audio, and clean subtitles.',
    'projects.receita.note': 'Real-life kitchen vibe with breezy cuts and clear on-screen captions.',

    'projects.produtos.category': 'Commercial · 9:16',
    'projects.produtos.title': 'Products — Unboxing & Showcase',
    'projects.produtos.client': 'Brand & E-commerce',
    'projects.produtos.desc': 'Short-form product showcase with a natural, upbeat rhythm highlighting real product details cleanly for social feeds.',
    'projects.produtos.note': 'Product-first framing, clean transitions, and clear pacing.',

    'projects.treino.category': 'Reels · 9:16',
    'projects.treino.title': 'Motivational Leg Workout',
    'projects.treino.client': 'Fitness & Energy',
    'projects.treino.desc': 'Fast-paced gym edit with beat-synced cuts and punchy sound design capturing the intensity of the session in seconds.',
    'projects.treino.note': 'High energy, rhythmic cuts, and punchy audio from the first frame.',

    'about.title.1': "It's not just cutting clips.",
    'about.subtitle.1': "It's feeling the rhythm and honoring the story on screen.",
    'about.tags.1': 'Rhythm',
    'about.tags.2': 'Story',
    'about.tags.3': 'Music Videos',
    'about.tags.4': 'Vlogs',
    'about.tags.5': 'Sound Design',
    'about.title.2': 'From raw footage to final cut',
    'about.raw': 'Raw Footage',
    'about.final': 'Final Edit',
    'about.steps': 'Selection · Pacing · Motion · Sound Design · Captions · Color',
    'about.title.3': "Nice to meet you, I'm Gui.",
    'about.desc': "I'm a video editor who loves working across different styles — from a high-energy music video to a breezy travel vlog or a homemade kitchen recipe.",
    'about.pipeline.title': 'Tools I use every day',
    'about.pipeline.desc': 'Adobe Premiere Pro · After Effects · DaVinci Resolve · CapCut Pro · Color Grading · Sound Design',

    'clients.title': "People I've worked with",
    'clients.role.1': 'Content Creator',
    'clients.quote.1': "Guironas doesn't just edit — he gets the exact rhythm my audience loves. My videos have never had this much engagement. Great work and always delivered on time.",
    'clients.role.2': 'Cosplayer & Influencer',
    'clients.quote.2': 'Amazing how he captures the essence of a character and turns it into a cinematic Reels edit. His quick turnaround on our Same-Day Edit made a huge difference at the event.',
    'clients.role.3': 'Marketing Director',
    'clients.quote.3': 'Great communication from day one. The workflow is super smooth from initial idea to final export, always balancing aesthetics with what our brand needed.',

    'workflow.tag': 'How I work',
    'workflow.title': 'A simple, clear process',
    'workflow.subtitle': 'No red tape: we align on the vibe, I craft the edit with care, and we polish it together until it feels right.',
    'workflow.step1.title': 'Chat & References',
    'workflow.step1.desc': 'Send over your footage and tell me the mood, music, and style you have in mind.',
    'workflow.step2.title': 'Edit, Sound & Color',
    'workflow.step2.desc': 'I handle selection, rhythmic cuts, color grading, captions, and tailored sound design.',
    'workflow.step3.title': 'Easy Revisions',
    'workflow.step3.desc': 'You watch the cut, share any tweaks, and we refine it together until you love the result.',
    'workflow.step4.title': 'Ready to Post',
    'workflow.step4.desc': 'Exported in crisp quality (up to 4K/60FPS) formatted for YouTube, Reels, TikTok, or wherever you publish.',
    'workflow.step1.badge': 'Alignment',
    'workflow.step2.badge': 'Edit & Sound',
    'workflow.step3.badge': 'Fine-Tuning',
    'workflow.step4.badge': '4K · 60 FPS',
    'workflow.step.label': 'Step',
    'workflow.step.of': 'of',
    'workflow.cta.question': 'Got a tight deadline or a custom idea?',
    'workflow.cta.button': 'Message me directly on WhatsApp',

    'contact.title': 'Ready to bring your next video to life?',
    'contact.desc': 'Pick the type of video you have in mind below to open WhatsApp with a ready-to-send note — I reply personally.',
    'contact.qualify.label': 'What would you like to edit?',
    'contact.qualify.clip': 'Music Video or YouTube',
    'contact.qualify.clip.hint': 'Music videos, longer vlogs, and 16:9 stories',
    'contact.qualify.short': 'Reels, Travel, Recipe or Short',
    'contact.qualify.short.hint': '9:16 vertical videos with great rhythm and clean captions',
    'contact.qualify.clip_msg': 'Hi Gui! I checked out your portfolio and would love to chat about editing a music video or YouTube video.',
    'contact.qualify.short_msg': 'Hi Gui! I checked out your portfolio and would love to chat about editing short videos (Reels, travel vlog, or recipe).',
    'contact.cta.primary': 'Chat on WhatsApp',
    'contact.cta.secondary': 'Browse folders again',

    'floating.cta': 'Chat about a video',
    'floating.whatsapp_msg': 'Hi Gui! I checked out your portfolio and would like to chat about a video.',

    'footer.tagline': 'Video editing with rhythm, story, and variety',
    'footer.payments': 'Worldwide payments accepted via Wise / Wire',
    'footer.terms': 'Terms',
    'footer.privacy': 'Privacy',
    'footer.terms.title': 'Terms of Use',
    'footer.terms.p1': 'These terms govern access to and use of this portfolio website.',
    'footer.terms.p2': 'All audiovisual content, images, copy, and design featured here belong to Guilherme Rodrigues (Guironas) or his respective clients and are protected by copyright.',
    'footer.terms.p3': 'Reproduction, distribution, or commercial use of any material on this site without prior permission is prohibited.',
    'footer.terms.p4': 'By reaching out through the contact links provided, you agree to communicate respectfully and professionally.',
    'footer.privacy.title': 'Privacy Policy',
    'footer.privacy.p1': 'Your privacy matters. This page explains simply how your information is handled.',
    'footer.privacy.p2': 'Details shared via email or WhatsApp are used solely to reply to your message and discuss video projects.',
    'footer.privacy.p3': 'We never share, sell, or pass your personal information to third parties.',
    'footer.privacy.p4': 'This site only stores basic browser preferences such as light/dark theme and language.',
  },
  es: {
    'nav.home': 'Inicio',
    'nav.portfolio': 'Trabajos',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',
    'nav.cta': 'Hablar por WhatsApp',

    'hero.badge': 'Agenda abierta · Nuevos proyectos',
    'hero.title.main': 'Edición de video con ritmo, historia e identidad.',
    'hero.desc.main': 'Soy Guironas. Edito videoclips, vlogs de viaje, recetas, reels y videos comerciales — respetando el clima de cada grabación y cumpliendo siempre el plazo.',
    'hero.cta.whatsapp': 'Hablemos de tu video',
    'hero.cta.portfolio': 'Ver carpetas',

    'projects.section_tag': 'Portafolio en carpetas',
    'projects.section_title': 'Elige lo que quieres ver',
    'projects.watch': 'Ver con audio',
    'projects.featured_label': 'Destacado 16:9 · Videoclip Oficial',

    'projects.folder.videoclipe': 'Videoclips',
    'projects.folder.videoclipe.badge': '16:9 · Destacado',
    'projects.folder.videoclipe.desc': 'Sincronía en el beat, speed ramps y acabado visual para que la música brille en pantalla.',

    'projects.folder.vlogs': 'Vlogs de Viaje',
    'projects.folder.vlogs.badge': '9:16 · Viajes',
    'projects.folder.vlogs.desc': 'Viajes, calles y detrás de cámaras editados con frescura, sonido ambiente y buen ritmo.',

    'projects.folder.receitas': 'Recetas',
    'projects.folder.receitas.badge': '9:16 · Cocina',
    'projects.folder.receitas.desc': 'Videos de cocina cercanos y sabrosos, con cortes ágiles, sonido real y subtítulos claros.',

    'projects.folder.curtos': 'Anuncios & Cortos',
    'projects.folder.curtos.badge': 'Reels & Comercial',
    'projects.folder.curtos.desc': 'Reels, Shorts y piezas cortas pensadas para atrapar la mirada desde los primeros segundos.',

    'projects.clip.category': 'Videoclip Oficial · 16:9',
    'projects.clip.title': 'MC Tom da VG — Cadê Você',
    'projects.clip.client': 'MC Tom da VG & DJ IAM',
    'projects.clip.desc': 'Videoclip editado en 60 FPS con cortes precisos al ritmo de la base, speed ramps fluidos y corrección de color para sostener la energía del tema.',
    'projects.clip.note': 'Ambiente nocturno, sincronía exacta en el beat y ritmo cinematográfico en 16:9.',

    'projects.tailandia.category': 'Vlog de Viaje · 9:16',
    'projects.tailandia.title': 'Night Market en Tailandia',
    'projects.tailandia.client': 'Viajes & Cultura Callejera',
    'projects.tailandia.desc': 'Recorrido por el Ao Nang Night Market mostrando comida callejera, ambiente local y momentos de viaje con un ritmo ágil y cercano.',
    'projects.tailandia.note': 'Cortes dinámicos, sonido ambiente y sensación de caminar por el mercado.',

    'projects.gordinho.category': 'Videoclip · 16:9',
    'projects.gordinho.title': 'Lembra Daquele Gordinho',
    'projects.gordinho.client': 'Videoclip Oficial',
    'projects.gordinho.desc': 'Videoclip editado en 16:9 con cortes al ritmo del tema, transiciones marcadas y corrección de color para resaltar la historia y energía de la canción.',
    'projects.gordinho.note': 'Narrativa musical con cortes exactos en el beat y acabado cinematográfico en 16:9.',

    'projects.receita.category': 'Receta & Rutina · 9:16',
    'projects.receita.title': 'Desayuno & Bebida de Fresa',
    'projects.receita.client': 'Cocina · Pre-Campeonato',
    'projects.receita.desc': 'Rutina matutina en la cocina preparando bebida de fresa, pan y huevos — cortes ágiles al ritmo de la voz, sonido natural y subtítulos limpios.',
    'projects.receita.note': 'Cocina real con edición ligera, clara y agradable de ver en el celular.',

    'projects.produtos.category': 'Comercial · 9:16',
    'projects.produtos.title': 'Productos — Unboxing & Presentación',
    'projects.produtos.client': 'Marca & E-commerce',
    'projects.produtos.desc': 'Video corto mostrando el producto de manera natural y directa, resaltando detalles reales con fluidez para redes sociales.',
    'projects.produtos.note': 'Foco en el producto, cortes limpios y lectura fácil en redes.',

    'projects.treino.category': 'Reels · 9:16',
    'projects.treino.title': 'Entrenamiento de Piernas Motivacional',
    'projects.treino.client': 'Deporte & Energía',
    'projects.treino.desc': 'Edición rápida en el gimnasio con cortes al beat y sound design potente para transmitir toda la intensidad en pocos segundos.',
    'projects.treino.note': 'Alta energía, cortes sincronizados e impacto visual de inicio a fin.',

    'about.title.1': 'No es solo cortar videos.',
    'about.subtitle.1': 'Es sentir el ritmo y respetar la historia de quien está en pantalla.',
    'about.tags.1': 'Ritmo',
    'about.tags.2': 'Historia',
    'about.tags.3': 'Videoclips',
    'about.tags.4': 'Vlogs',
    'about.tags.5': 'Sound Design',
    'about.title.2': 'Del material bruto al video final',
    'about.raw': 'Material Bruto',
    'about.final': 'Edición Final',
    'about.steps': 'Selección · Ritmo · Motion · Sound Design · Subtítulos · Color',
    'about.title.3': 'Mucho gusto, soy Gui.',
    'about.desc': 'Soy editor de video y disfruto moverme entre distintos estilos — desde un videoclip lleno de energía hasta un vlog de viaje ligero o una receta grabada en casa.',
    'about.pipeline.title': 'Herramientas de trabajo diario',
    'about.pipeline.desc': 'Adobe Premiere Pro · After Effects · DaVinci Resolve · CapCut Pro · Color Grading · Sound Design',

    'clients.title': 'Quienes ya trabajaron conmigo',
    'clients.role.1': 'Creadora de Contenido',
    'clients.quote.1': 'Guironas no solo edita, entiende con precisión el ritmo que le gusta a mi audiencia. Mis videos nunca tuvieron tanta respuesta como ahora. Trabajo impecable y siempre a tiempo.',
    'clients.role.2': 'Cosplayer & Influencer',
    'clients.quote.2': 'Increíble cómo capta la esencia del personaje y la transforma en una edición cinematográfica para Reels. Su agilidad en el Same-Day Edit marcó la diferencia en el evento.',
    'clients.role.3': 'Director de Marketing',
    'clients.quote.3': 'La comunicación es excelente. El proceso fluye de forma muy profesional desde la idea hasta la entrega final, cuidando la estética y lo que necesitaba nuestra marca.',

    'workflow.tag': 'Cómo trabajo',
    'workflow.title': 'Un proceso simple y transparente',
    'workflow.subtitle': 'Sin complicaciones: alineamos el estilo del video, edito con cuidado y afinamos juntos hasta que quede tal como imaginabas.',
    'workflow.step1.title': 'Charla y Referencias',
    'workflow.step1.desc': 'Me envías el material y me cuentas el estilo, la música y el ritmo que buscas.',
    'workflow.step2.title': 'Edición, Sonido y Color',
    'workflow.step2.desc': 'Hago la selección, cortes en el tiempo justo, corrección de color, subtítulos y sonido.',
    'workflow.step3.title': 'Revisión Tranquila',
    'workflow.step3.desc': 'Ves el avance, me dices qué ajustar y pulimos juntos hasta que quedes feliz con el resultado.',
    'workflow.step4.title': 'Listo para Publicar',
    'workflow.step4.desc': 'Entrega en alta calidad (hasta 4K/60FPS) en el formato ideal para YouTube, Reels o TikTok.',
    'workflow.step1.badge': 'Alineación',
    'workflow.step2.badge': 'Edición & Sonido',
    'workflow.step3.badge': 'Ajustes Juntos',
    'workflow.step4.badge': '4K · 60 FPS',
    'workflow.step.label': 'Paso',
    'workflow.step.of': 'de',
    'workflow.cta.question': '¿Tienes un plazo corto o una idea especial?',
    'workflow.cta.button': 'Escríbeme directo en WhatsApp',

    'contact.title': '¿Hacemos realidad tu próximo video?',
    'contact.desc': 'Elige abajo el tipo de video que tienes en mente para abrir WhatsApp con el mensaje listo — respondo personalmente.',
    'contact.qualify.label': '¿Qué te gustaría editar?',
    'contact.qualify.clip': 'Videoclip o YouTube',
    'contact.qualify.clip.hint': 'Videoclips musicales, vlogs largos e historias en 16:9',
    'contact.qualify.short': 'Reels, Viaje, Receta o Corto',
    'contact.qualify.short.hint': 'Videos verticales 9:16 con buen ritmo y subtítulos limpios',
    'contact.qualify.clip_msg': '¡Hola Gui! Vi tu portafolio y quiero conversar sobre la edición de un videoclip o video para YouTube.',
    'contact.qualify.short_msg': '¡Hola Gui! Vi tu portafolio y quiero conversar sobre la edición de videos cortos (Reels, vlog o receta).',
    'contact.cta.primary': 'Hablar por WhatsApp',
    'contact.cta.secondary': 'Ver las carpetas otra vez',

    'floating.cta': 'Hablemos de tu video',
    'floating.whatsapp_msg': '¡Hola Gui! Vi tu portafolio y me gustaría conversar sobre un video.',

    'footer.tagline': 'Edición de video con ritmo, historia y variedad',
    'footer.payments': 'Pagos internacionales aceptados vía Wise / Transferencia',
    'footer.terms': 'Términos',
    'footer.privacy': 'Privacidad',
    'footer.terms.title': 'Términos de Uso',
    'footer.terms.p1': 'Estos términos regulan el acceso y uso de este sitio de portafolio profesional.',
    'footer.terms.p2': 'Todo el contenido audiovisual, imágenes, textos y diseño aquí presentados pertenecen a Guilherme Rodrigues (Guironas) o a sus respectivos clientes y están protegidos por derechos de autor.',
    'footer.terms.p3': 'Está prohibida la reproducción, distribución o uso comercial de cualquier material sin autorización previa.',
    'footer.terms.p4': 'Al contactarnos por los canales disponibles, aceptas comunicarte de manera respetuosa y profesional.',
    'footer.privacy.title': 'Política de Privacidad',
    'footer.privacy.p1': 'Tu privacidad es importante. Aquí explicamos de forma simple cómo manejamos tus datos.',
    'footer.privacy.p2': 'La información compartida por correo o WhatsApp se usa únicamente para responder mensajes y conversar sobre proyectos.',
    'footer.privacy.p3': 'No compartimos, vendemos ni cedemos tus datos personales a terceros.',
    'footer.privacy.p4': 'El sitio guarda solo preferencias simples del navegador como tema claro/oscuro e idioma.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('pt');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['pt']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
