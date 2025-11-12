import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './Tools.css';

const Tools = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [vibeOpen, setVibeOpen] = useState(true);
  const [writingOpen, setWritingOpen] = useState(true);
  const [presentationOpen, setPresentationOpen] = useState(true);
  const [languageOpen, setLanguageOpen] = useState(true);
  const [videoOpen, setVideoOpen] = useState(true);
  const [voiceOpen, setVoiceOpen] = useState(true);
  const [audioExtendedOpen, setAudioExtendedOpen] = useState(true);
  const [codeDevOpen, setCodeDevOpen] = useState(true);
  const [designCreativeOpen, setDesignCreativeOpen] = useState(true);
  const [healthcareOpen, setHealthcareOpen] = useState(true);
  const [educationOpen, setEducationOpen] = useState(true);
  const [translationOpen, setTranslationOpen] = useState(true);
  const [gamingOpen, setGamingOpen] = useState(true);
  const [foodOpen, setFoodOpen] = useState(true);
  const [imageOpen, setImageOpen] = useState(true);
  const [codingOpen, setCodingOpen] = useState(true);
  const [videoAnimOpen, setVideoAnimOpen] = useState(true);
  const [conversationalOpen, setConversationalOpen] = useState(true);
  const [textWritingOpen, setTextWritingOpen] = useState(true);

  // Vibe Coding featured tools (5 items)
  const vibeTools = [
    {
      id: 'v1',
      name: 'Cursor',
      description: 'AI code editor to write, refactor, and ship faster.',
      url: 'https://www.cursor.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.cursor.com.ico'
    },
    {
      id: 'v2',
      name: 'Lovable',
      description: 'Turn ideas into full‑stack apps collaboratively with AI.',
      url: 'https://lovable.dev/',
      logo: 'https://icons.duckduckgo.com/ip3/lovable.dev.ico'
    },
    {
      id: 'v3',
      name: 'Blot',
      description: 'Rapid app scaffolding from natural language prompts.',
      url: 'https://bolt.new/',
      logo: 'https://icons.duckduckgo.com/ip3/bolt.new.ico'
    },
    {
      id: 'v4',
      name: 'Replit',
      description: 'Cloud IDE with AI to build, host, and deploy instantly.',
      url: 'https://replit.com/',
      logo: 'https://icons.duckduckgo.com/ip3/replit.com.ico'
    },
    {
      id: 'v5',
      name: 'Rocket',
      description: 'Generate production apps and iterate with an AI builder.',
      url: 'https://www.rockethq.ai/',
      logo: 'https://icons.duckduckgo.com/ip3/www.rockethq.ai.ico'
    }
  ];

  // Writing & Editing featured tools (5 items)
  const writingTools = [
    {
      id: 'w1',
      name: 'Grammarly',
      description: 'Grammar, tone, and clarity suggestions for better writing.',
      url: 'https://www.grammarly.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.grammarly.com.ico'
    },
    {
      id: 'w2',
      name: 'QuillBot',
      description: 'Paraphrasing, summarizing, and citation assistance.',
      url: 'https://quillbot.com/',
      logo: 'https://icons.duckduckgo.com/ip3/quillbot.com.ico'
    },
    {
      id: 'w3',
      name: 'ChatGPT',
      description: 'Generate and refine content with conversational AI.',
      url: 'https://chat.openai.com/',
      logo: 'https://icons.duckduckgo.com/ip3/chat.openai.com.ico'
    },
    {
      id: 'w4',
      name: 'Paperpal',
      description: 'Academic writing, language polishing, and journal prep.',
      url: 'https://www.paperpal.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.paperpal.com.ico'
    },
    {
      id: 'w5',
      name: 'Jenni AI',
      description: 'AI co‑writer for essays, blogs, and research drafts.',
      url: 'https://jenni.ai/',
      logo: 'https://icons.duckduckgo.com/ip3/jenni.ai.ico'
    }
  ];

  // Presentation & Design featured tools (5 items)
  const presentationTools = [
    {
      id: 'p1',
      name: 'Canva (Magic Studio)',
      description: 'Design presentations fast with Magic Design and AI assist.',
      url: 'https://www.canva.com/magic-studio/',
      logo: 'https://icons.duckduckgo.com/ip3/www.canva.com.ico'
    },
    {
      id: 'p2',
      name: 'Beautiful.ai',
      description: 'AI presentation maker that designs slides for you.',
      url: 'https://www.beautiful.ai/',
      logo: 'https://icons.duckduckgo.com/ip3/www.beautiful.ai.ico'
    },
    {
      id: 'p3',
      name: 'Gamma',
      description: 'Generate decks, docs, and webpages from prompts.',
      url: 'https://gamma.app/',
      logo: 'https://icons.duckduckgo.com/ip3/gamma.app.ico'
    },
    {
      id: 'p4',
      name: 'Copilot for PowerPoint',
      description: 'Draft and edit PowerPoint slides with Microsoft Copilot.',
      url: 'https://copilot.microsoft.com/',
      logo: 'https://icons.duckduckgo.com/ip3/copilot.microsoft.com.ico'
    },
    {
      id: 'p5',
      name: 'SlidesAI',
      description: 'Turn text into Google Slides presentations using AI.',
      url: 'https://www.slidesai.io/',
      logo: 'https://icons.duckduckgo.com/ip3/www.slidesai.io.ico'
    }
  ];

  // Language Learning featured tools (5 items)
  const languageTools = [
    {
      id: 'l1',
      name: 'Duolingo (Max)',
      description: 'Gamified lessons with conversational AI practice.',
      url: 'https://www.duolingo.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.duolingo.com.ico'
    },
    {
      id: 'l2',
      name: 'Preply',
      description: '1:1 language tutoring with AI‑assisted lesson plans.',
      url: 'https://preply.com/',
      logo: 'https://icons.duckduckgo.com/ip3/preply.com.ico'
    },
    {
      id: 'l3',
      name: 'Memrise',
      description: 'Real‑world videos and spaced repetition to learn faster.',
      url: 'https://www.memrise.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.memrise.com.ico'
    },
    {
      id: 'l4',
      name: 'Babbel',
      description: 'Structured courses with interactive exercises and reviews.',
      url: 'https://www.babbel.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.babbel.com.ico'
    },
    {
      id: 'l5',
      name: 'Rosetta Stone',
      description: 'Immersive language learning with TruAccent speech tech.',
      url: 'https://www.rosettastone.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.rosettastone.com.ico'
    }
  ];

  // Video Creation & Editing featured tools (5 items)
  const videoTools = [
    {
      id: 'vdo1',
      name: 'Synthesia',
      description: 'Create AI avatar videos from text in minutes.',
      url: 'https://www.synthesia.io/',
      logo: 'https://icons.duckduckgo.com/ip3/www.synthesia.io.ico'
    },
    {
      id: 'vdo2',
      name: 'Loom AI',
      description: 'Record, edit, and share async video messages with AI help.',
      url: 'https://www.loom.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.loom.com.ico'
    },
    {
      id: 'vdo3',
      name: 'Descript',
      description: 'Edit videos by editing text, overdub, and screen record.',
      url: 'https://www.descript.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.descript.com.ico'
    },
    {
      id: 'vdo4',
      name: 'Runway ML',
      description: 'Generative video, green screen, and powerful AI tools.',
      url: 'https://runwayml.com/',
      logo: 'https://icons.duckduckgo.com/ip3/runwayml.com.ico'
    },
    {
      id: 'vdo5',
      name: 'InVideo AI',
      description: 'Turn prompts into videos with templates and stock media.',
      url: 'https://invideo.io/ai/',
      logo: 'https://icons.duckduckgo.com/ip3/invideo.io.ico'
    }
  ];

  // Voice & Audio featured tools (5 items)
  const voiceTools = [
    {
      id: 'va1',
      name: 'ElevenLabs',
      description: 'Ultra‑realistic text‑to‑speech and voice cloning.',
      url: 'https://elevenlabs.io/',
      logo: 'https://icons.duckduckgo.com/ip3/elevenlabs.io.ico'
    },
    {
      id: 'va2',
      name: 'Otter.ai',
      description: 'Meeting notes with live transcription and summaries.',
      url: 'https://otter.ai/',
      logo: 'https://icons.duckduckgo.com/ip3/otter.ai.ico'
    },
    {
      id: 'va3',
      name: 'Murf AI',
      description: 'Voiceovers from lifelike AI voices for videos and ads.',
      url: 'https://murf.ai/',
      logo: 'https://icons.duckduckgo.com/ip3/murf.ai.ico'
    },
    {
      id: 'va4',
      name: 'Speechify',
      description: 'Listen to any text with natural‑sounding voices.',
      url: 'https://speechify.com/',
      logo: 'https://icons.duckduckgo.com/ip3/speechify.com.ico'
    },
    {
      id: 'va5',
      name: 'Adobe Podcast AI',
      description: 'Enhance speech and record studio‑quality audio online.',
      url: 'https://podcast.adobe.com/',
      logo: 'https://icons.duckduckgo.com/ip3/podcast.adobe.com.ico'
    }
  ];

  // AUDIO & VOICE (extended list 30 items)
  const audioVoiceExtended = [
    { id: 'av101', name: 'ElevenLabs', description: 'Ultra‑realistic TTS and voice cloning.', url: 'https://elevenlabs.io/', logo: 'https://icons.duckduckgo.com/ip3/elevenlabs.io.ico' },
    { id: 'av102', name: 'Murf', description: 'Studio‑quality AI voiceovers for creators.', url: 'https://murf.ai/', logo: 'https://icons.duckduckgo.com/ip3/murf.ai.ico' },
    { id: 'av103', name: 'Speechify', description: 'Listen to any text with natural voices.', url: 'https://speechify.com/', logo: 'https://icons.duckduckgo.com/ip3/speechify.com.ico' },
    { id: 'av104', name: 'Amazon Polly', description: 'AWS text‑to‑speech with lifelike voices.', url: 'https://aws.amazon.com/polly/', logo: 'https://icons.duckduckgo.com/ip3/aws.amazon.com.ico' },
    { id: 'av105', name: 'Google Text‑to‑Speech', description: 'Cloud TTS with WaveNet voices.', url: 'https://cloud.google.com/text-to-speech', logo: 'https://icons.duckduckgo.com/ip3/cloud.google.com.ico' },
    { id: 'av106', name: 'Azure Speech', description: 'Microsoft Azure Cognitive Services Speech.', url: 'https://azure.microsoft.com/en-us/products/cognitive-services/speech-services', logo: 'https://icons.duckduckgo.com/ip3/azure.microsoft.com.ico' },
    { id: 'av107', name: 'Natural Reader', description: 'Simple TTS for documents and web pages.', url: 'https://www.naturalreaders.com/', logo: 'https://icons.duckduckgo.com/ip3/www.naturalreaders.com.ico' },
    { id: 'av108', name: 'Descript Overdub', description: 'Clone your voice and edit by text.', url: 'https://www.descript.com/overdub', logo: 'https://icons.duckduckgo.com/ip3/www.descript.com.ico' },
    { id: 'av109', name: 'Resemble AI', description: 'Custom synthetic voices and cloning.', url: 'https://www.resemble.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.resemble.ai.ico' },
    { id: 'av110', name: 'WellSaid Labs', description: 'High‑quality professional voice overs.', url: 'https://www.wellsaidlabs.com/', logo: 'https://icons.duckduckgo.com/ip3/www.wellsaidlabs.com.ico' },
    { id: 'av111', name: 'LOVO', description: 'AI voice generator and TTS.', url: 'https://lovo.ai/', logo: 'https://icons.duckduckgo.com/ip3/lovo.ai.ico' },
    { id: 'av112', name: 'Speechelo', description: 'Natural‑sounding TTS for videos.', url: 'https://speechelo.com/', logo: 'https://icons.duckduckgo.com/ip3/speechelo.com.ico' },
    { id: 'av113', name: 'Voicemod', description: 'Real‑time voice changer and soundboard.', url: 'https://www.voicemod.net/', logo: 'https://icons.duckduckgo.com/ip3/www.voicemod.net.ico' },
    { id: 'av114', name: 'Krisp', description: 'AI noise cancellation for calls.', url: 'https://krisp.ai/', logo: 'https://icons.duckduckgo.com/ip3/krisp.ai.ico' },
    { id: 'av115', name: 'Otter.ai', description: 'Live meeting transcription and notes.', url: 'https://otter.ai/', logo: 'https://icons.duckduckgo.com/ip3/otter.ai.ico' },
    { id: 'av116', name: 'Rev.ai', description: 'Speech‑to‑text APIs for developers.', url: 'https://www.rev.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.rev.ai.ico' },
    { id: 'av117', name: 'Trint', description: 'Automatic transcription and collaboration.', url: 'https://trint.com/', logo: 'https://icons.duckduckgo.com/ip3/trint.com.ico' },
    { id: 'av118', name: 'Happy Scribe', description: 'Transcription and subtitles in minutes.', url: 'https://www.happyscribe.com/', logo: 'https://icons.duckduckgo.com/ip3/www.happyscribe.com.ico' },
    { id: 'av119', name: 'Sonix', description: 'Fast, accurate AI transcription.', url: 'https://sonix.ai/', logo: 'https://icons.duckduckgo.com/ip3/sonix.ai.ico' },
    { id: 'av120', name: 'AssemblyAI', description: 'Powerful speech‑to‑text API.', url: 'https://www.assemblyai.com/', logo: 'https://icons.duckduckgo.com/ip3/www.assemblyai.com.ico' },
    { id: 'av121', name: 'Fireflies.ai', description: 'Meeting recorder and AI notes.', url: 'https://fireflies.ai/', logo: 'https://icons.duckduckgo.com/ip3/fireflies.ai.ico' },
    { id: 'av122', name: 'Gong.io', description: 'Revenue intelligence from conversation data.', url: 'https://gong.io/', logo: 'https://icons.duckduckgo.com/ip3/gong.io.ico' },
    { id: 'av123', name: 'Chorus.ai', description: 'Conversation intelligence for sales teams.', url: 'https://www.chorus.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.chorus.ai.ico' },
    { id: 'av124', name: 'AIVA', description: 'AI composer for original music.', url: 'https://www.aiva.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.aiva.ai.ico' },
    { id: 'av125', name: 'Amper Music', description: 'AI music creation for content.', url: 'https://www.shutterstock.com/brands/amper', logo: 'https://icons.duckduckgo.com/ip3/www.shutterstock.com.ico' },
    { id: 'av126', name: 'SOUNDRAW', description: 'Generate royalty‑free tracks with AI.', url: 'https://soundraw.io/', logo: 'https://icons.duckduckgo.com/ip3/soundraw.io.ico' },
    { id: 'av127', name: 'Boomy', description: 'Make original songs instantly.', url: 'https://boomy.com/', logo: 'https://icons.duckduckgo.com/ip3/boomy.com.ico' },
    { id: 'av128', name: 'Endel', description: 'Personalized soundscapes for focus and sleep.', url: 'https://endel.io/', logo: 'https://icons.duckduckgo.com/ip3/endel.io.ico' },
    { id: 'av129', name: 'Brain.fm', description: 'Music designed for focus and relaxation.', url: 'https://www.brain.fm/', logo: 'https://icons.duckduckgo.com/ip3/www.brain.fm.ico' },
    { id: 'av130', name: 'Splice AI', description: 'AI tools for music creators on Splice.', url: 'https://splice.com/', logo: 'https://icons.duckduckgo.com/ip3/splice.com.ico' }
  ];

  // CODE & DEVELOPMENT (131–160)
  const codeDevTools = [
    { id: 'cd131', name: 'GitHub Copilot', description: 'AI pair programmer by GitHub.', url: 'https://github.com/features/copilot', logo: 'https://icons.duckduckgo.com/ip3/github.com.ico' },
    { id: 'cd132', name: 'Cursor', description: 'AI code editor to build faster.', url: 'https://www.cursor.com/', logo: 'https://icons.duckduckgo.com/ip3/www.cursor.com.ico' },
    { id: 'cd133', name: 'Replit AI', description: 'Cloud IDE with AI coding.', url: 'https://replit.com/', logo: 'https://icons.duckduckgo.com/ip3/replit.com.ico' },
    { id: 'cd134', name: 'Tabnine', description: 'AI autocomplete for many IDEs.', url: 'https://www.tabnine.com/', logo: 'https://icons.duckduckgo.com/ip3/www.tabnine.com.ico' },
    { id: 'cd135', name: 'Codeium', description: 'Free AI code completion & chat.', url: 'https://codeium.com/', logo: 'https://icons.duckduckgo.com/ip3/codeium.com.ico' },
    { id: 'cd136', name: 'Amazon CodeWhisperer', description: 'AI coding companion by AWS.', url: 'https://aws.amazon.com/codewhisperer/', logo: 'https://icons.duckduckgo.com/ip3/aws.amazon.com.ico' },
    { id: 'cd137', name: 'IntelliCode', description: 'AI-assisted development in VS/VS Code.', url: 'https://visualstudio.microsoft.com/services/intellicode/', logo: 'https://icons.duckduckgo.com/ip3/visualstudio.microsoft.com.ico' },
    { id: 'cd138', name: 'Kite', description: 'Legacy AI autocomplete (archived).', url: 'https://www.kite.com/', logo: 'https://icons.duckduckgo.com/ip3/www.kite.com.ico' },
    { id: 'cd139', name: 'DeepCode (Snyk)', description: 'AI static analysis via Snyk Code.', url: 'https://snyk.io/product/snyk-code/', logo: 'https://icons.duckduckgo.com/ip3/snyk.io.ico' },
    { id: 'cd140', name: 'CodeT5', description: 'Code gen & understanding model.', url: 'https://huggingface.co/Salesforce/codeT5-base', logo: 'https://icons.duckduckgo.com/ip3/huggingface.co.ico' },
    { id: 'cd141', name: 'OpenAI Codex', description: 'General code generation model.', url: 'https://openai.com/research/codex', logo: 'https://icons.duckduckgo.com/ip3/openai.com.ico' },
    { id: 'cd142', name: 'Sourcery', description: 'Refactor Python code automatically.', url: 'https://sourcery.ai/', logo: 'https://icons.duckduckgo.com/ip3/sourcery.ai.ico' },
    { id: 'cd143', name: 'Codiga', description: 'Code analysis and security checks.', url: 'https://www.codiga.io/', logo: 'https://icons.duckduckgo.com/ip3/www.codiga.io.ico' },
    { id: 'cd144', name: 'Mintlify', description: 'AI docs and codebase search.', url: 'https://www.mintlify.com/', logo: 'https://icons.duckduckgo.com/ip3/www.mintlify.com.ico' },
    { id: 'cd145', name: 'Whisk', description: 'Explain, search, and refactor code.', url: 'https://whisk.ai/', logo: 'https://icons.duckduckgo.com/ip3/whisk.ai.ico' },
    { id: 'cd146', name: 'v0 by Vercel', description: 'Generate UI from prompts, ship with React.', url: 'https://v0.dev/', logo: 'https://icons.duckduckgo.com/ip3/v0.dev.ico' },
    { id: 'cd147', name: 'Buildt', description: 'Ask your codebase natural questions.', url: 'https://www.buildt.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.buildt.ai.ico' },
    { id: 'cd148', name: 'Stenography', description: 'Code explanation and docs using AI.', url: 'https://stenography.dev/', logo: 'https://icons.duckduckgo.com/ip3/stenography.dev.ico' },
    { id: 'cd149', name: 'Blackbox AI', description: 'Search and autocomplete for code.', url: 'https://www.useblackbox.io/', logo: 'https://icons.duckduckgo.com/ip3/www.useblackbox.io.ico' },
    { id: 'cd150', name: 'CodeGPT', description: 'AI coding chat inside VS Code.', url: 'https://codegpt.co/', logo: 'https://icons.duckduckgo.com/ip3/codegpt.co.ico' },
    { id: 'cd151', name: 'Figstack', description: 'Explain code, time complexity, and more.', url: 'https://www.figstack.com/', logo: 'https://icons.duckduckgo.com/ip3/www.figstack.com.ico' },
    { id: 'cd152', name: 'AskCodi', description: 'AI assistant to generate and fix code.', url: 'https://www.askcodi.com/', logo: 'https://icons.duckduckgo.com/ip3/www.askcodi.com.ico' },
    { id: 'cd153', name: 'CodeSquire', description: 'SQL, Python, JS code from natural language.', url: 'https://codesquire.ai/', logo: 'https://icons.duckduckgo.com/ip3/codesquire.ai.ico' },
    { id: 'cd154', name: 'Mutable AI', description: 'AI pair programmer for IDEs.', url: 'https://mutable.ai/', logo: 'https://icons.duckduckgo.com/ip3/mutable.ai.ico' },
    { id: 'cd155', name: 'Codemate', description: 'AI assistant for code generation.', url: 'https://www.codemate.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.codemate.ai.ico' },
    { id: 'cd156', name: 'Autocode', description: 'Build bots and APIs from code snippets.', url: 'https://autocode.com/', logo: 'https://icons.duckduckgo.com/ip3/autocode.com.ico' },
    { id: 'cd157', name: 'DeepSource', description: 'Automated code reviews and fixes.', url: 'https://deepsource.com/', logo: 'https://icons.duckduckgo.com/ip3/deepsource.com.ico' },
    { id: 'cd158', name: 'SonarCloud AI', description: 'AI-assisted code quality in the cloud.', url: 'https://sonarcloud.io/', logo: 'https://icons.duckduckgo.com/ip3/sonarcloud.io.ico' },
    { id: 'cd159', name: 'Code Climate Velocity/Quality', description: 'Quality metrics and insights.', url: 'https://codeclimate.com/', logo: 'https://icons.duckduckgo.com/ip3/codeclimate.com.ico' },
    { id: 'cd160', name: 'Bito AI', description: 'AI coder for JetBrains & VS Code.', url: 'https://bito.ai/', logo: 'https://icons.duckduckgo.com/ip3/bito.ai.ico' }
  ];

  // DESIGN & CREATIVE (236–260)
  const designCreativeTools = [
    { id: 'dc236', name: 'Figma AI', description: 'Speed up product design with AI features.', url: 'https://www.figma.com/ai/', logo: 'https://icons.duckduckgo.com/ip3/www.figma.com.ico' },
    { id: 'dc237', name: 'Adobe Creative Cloud AI', description: 'Firefly and Sensei AI across Adobe apps.', url: 'https://www.adobe.com/creativecloud.html', logo: 'https://icons.duckduckgo.com/ip3/www.adobe.com.ico' },
    { id: 'dc238', name: 'Sketch AI', description: 'Design with assistant plugins and automation.', url: 'https://www.sketch.com/', logo: 'https://icons.duckduckgo.com/ip3/www.sketch.com.ico' },
    { id: 'dc239', name: 'Canva Magic Design', description: 'Generate on‑brand designs from prompts.', url: 'https://www.canva.com/magic-design/', logo: 'https://icons.duckduckgo.com/ip3/www.canva.com.ico' },
    { id: 'dc240', name: 'Looka', description: 'AI logo maker and brand kit builder.', url: 'https://looka.com/', logo: 'https://icons.duckduckgo.com/ip3/looka.com.ico' },
    { id: 'dc241', name: 'Logomaker', description: 'Create custom logos in minutes.', url: 'https://www.logomaker.com/', logo: 'https://icons.duckduckgo.com/ip3/www.logomaker.com.ico' },
    { id: 'dc242', name: 'Brandmark', description: 'AI logo generator and identity kit.', url: 'https://brandmark.io/', logo: 'https://icons.duckduckgo.com/ip3/brandmark.io.ico' },
    { id: 'dc243', name: 'Tailor Brands', description: 'Automated branding, logo, and website.', url: 'https://www.tailorbrands.com/', logo: 'https://icons.duckduckgo.com/ip3/www.tailorbrands.com.ico' },
    { id: 'dc244', name: 'Designs.ai', description: 'Create logos, videos, banners, and more.', url: 'https://designs.ai/', logo: 'https://icons.duckduckgo.com/ip3/designs.ai.ico' },
    { id: 'dc245', name: 'Beautiful.ai', description: 'AI presentation maker with smart slides.', url: 'https://www.beautiful.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.beautiful.ai.ico' },
    { id: 'dc246', name: 'Gamma', description: 'Generate decks, docs, and pages from prompts.', url: 'https://gamma.app/', logo: 'https://icons.duckduckgo.com/ip3/gamma.app.ico' },
    { id: 'dc247', name: 'Tome', description: 'Narrative presentations powered by AI.', url: 'https://tome.app/', logo: 'https://icons.duckduckgo.com/ip3/tome.app.ico' },
    { id: 'dc248', name: 'Pitch AI', description: 'Create modern presentations faster.', url: 'https://pitch.com/', logo: 'https://icons.duckduckgo.com/ip3/pitch.com.ico' },
    { id: 'dc249', name: 'Decktopus', description: 'Auto‑format decks with AI assistance.', url: 'https://www.decktopus.com/', logo: 'https://icons.duckduckgo.com/ip3/www.decktopus.com.ico' },
    { id: 'dc250', name: 'SlidesAI', description: 'Turn text into Google Slides presentations.', url: 'https://www.slidesai.io/', logo: 'https://icons.duckduckgo.com/ip3/www.slidesai.io.ico' },
    { id: 'dc251', name: 'Simplified', description: 'Design, write, and edit with AI in one app.', url: 'https://simplified.com/', logo: 'https://icons.duckduckgo.com/ip3/simplified.com.ico' },
    { id: 'dc252', name: 'Bannerbear', description: 'Auto‑generate banners, images, and video.', url: 'https://www.bannerbear.com/', logo: 'https://icons.duckduckgo.com/ip3/www.bannerbear.com.ico' },
    { id: 'dc253', name: 'Placeit', description: 'Mockups and design templates online.', url: 'https://placeit.net/', logo: 'https://icons.duckduckgo.com/ip3/placeit.net.ico' },
    { id: 'dc254', name: 'Crello AI', description: 'Quick designs with AI (now VistaCreate).', url: 'https://crello.com/', logo: 'https://icons.duckduckgo.com/ip3/crello.com.ico' },
    { id: 'dc255', name: 'VistaCreate AI', description: 'Design visuals with templates and AI.', url: 'https://vistacreate.com/', logo: 'https://icons.duckduckgo.com/ip3/vistacreate.com.ico' },
    { id: 'dc256', name: 'Uizard', description: 'Wireframes and mockups from hand‑drawn sketches.', url: 'https://uizard.io/', logo: 'https://icons.duckduckgo.com/ip3/uizard.io.ico' },
    { id: 'dc257', name: 'Mockup AI', description: 'Generate UI mockups from text.', url: 'https://www.mockupai.com/', logo: 'https://icons.duckduckgo.com/ip3/www.mockupai.com.ico' },
    { id: 'dc258', name: 'Khroma', description: 'AI color palette generator you train.', url: 'https://khroma.co/', logo: 'https://icons.duckduckgo.com/ip3/khroma.co.ico' },
    { id: 'dc259', name: 'Coolors AI', description: 'Generate and explore color palettes.', url: 'https://coolors.co/', logo: 'https://icons.duckduckgo.com/ip3/coolors.co.ico' },
    { id: 'dc260', name: 'Paletton AI', description: 'Color scheme designer for web and UI.', url: 'https://paletton.com/', logo: 'https://icons.duckduckgo.com/ip3/paletton.com.ico' }
  ];

  // HEALTHCARE & LIFE SCIENCES (291–325)
  const healthcareTools = [
    { id: 'hc291', name: 'IBM Watson Health', description: 'AI insights for healthcare and research.', url: 'https://www.ibm.com/watson-health', logo: 'https://icons.duckduckgo.com/ip3/www.ibm.com.ico' },
    { id: 'hc292', name: 'Google DeepMind Health', description: 'AI for medical imaging and research.', url: 'https://www.deepmind.com/', logo: 'https://icons.duckduckgo.com/ip3/www.deepmind.com.ico' },
    { id: 'hc293', name: 'PathAI', description: 'AI‑powered pathology for accurate diagnosis.', url: 'https://www.pathai.com/', logo: 'https://icons.duckduckgo.com/ip3/www.pathai.com.ico' },
    { id: 'hc294', name: 'Tempus', description: 'Precision medicine and clinical data platform.', url: 'https://www.tempus.com/', logo: 'https://icons.duckduckgo.com/ip3/www.tempus.com.ico' },
    { id: 'hc295', name: 'Butterfly Network', description: 'Handheld ultrasound with AI guidance.', url: 'https://www.butterflynetwork.com/', logo: 'https://icons.duckduckgo.com/ip3/www.butterflynetwork.com.ico' },
    { id: 'hc296', name: 'Zebra Medical Vision', description: 'AI radiology insights (Nanox).', url: 'https://www.zebra-med.com/', logo: 'https://icons.duckduckgo.com/ip3/www.zebra-med.com.ico' },
    { id: 'hc297', name: 'Aidoc', description: 'AI triage for medical imaging.', url: 'https://www.aidoc.com/', logo: 'https://icons.duckduckgo.com/ip3/www.aidoc.com.ico' },
    { id: 'hc298', name: 'Caption Health', description: 'AI ultrasound guidance and analysis.', url: 'https://captionhealth.com/', logo: 'https://icons.duckduckgo.com/ip3/captionhealth.com.ico' },
    { id: 'hc299', name: 'Paige', description: 'Computational pathology for oncology.', url: 'https://paige.ai/', logo: 'https://icons.duckduckgo.com/ip3/paige.ai.ico' },
    { id: 'hc300', name: 'GRAIL', description: 'Early cancer detection blood tests.', url: 'https://grail.com/', logo: 'https://icons.duckduckgo.com/ip3/grail.com.ico' },
    { id: 'hc301', name: 'Freenome', description: 'Multiomics for early cancer detection.', url: 'https://freenome.com/', logo: 'https://icons.duckduckgo.com/ip3/freenome.com.ico' },
    { id: 'hc302', name: 'Verily', description: 'Alphabet’s life sciences initiatives.', url: 'https://verily.com/', logo: 'https://icons.duckduckgo.com/ip3/verily.com.ico' },
    { id: 'hc303', name: '23andMe', description: 'Genetic testing and health reports.', url: 'https://www.23andme.com/', logo: 'https://icons.duckduckgo.com/ip3/www.23andme.com.ico' },
    { id: 'hc304', name: 'Flatiron Health', description: 'Real‑world oncology data platform.', url: 'https://flatiron.com/', logo: 'https://icons.duckduckgo.com/ip3/flatiron.com.ico' },
    { id: 'hc305', name: 'Cerner AI', description: 'Oracle Health clinical AI solutions.', url: 'https://www.oracle.com/industries/healthcare/', logo: 'https://icons.duckduckgo.com/ip3/www.oracle.com.ico' },
    { id: 'hc306', name: 'Epic AI', description: 'Clinical decision support in Epic.', url: 'https://www.epic.com/', logo: 'https://icons.duckduckgo.com/ip3/www.epic.com.ico' },
    { id: 'hc307', name: 'Allscripts AI', description: 'Healthcare analytics (Veradigm).', url: 'https://veradigm.com/', logo: 'https://icons.duckduckgo.com/ip3/veradigm.com.ico' },
    { id: 'hc308', name: 'Philips HealthSuite', description: 'Healthcare platform with AI services.', url: 'https://www.philips.com/healthtech', logo: 'https://icons.duckduckgo.com/ip3/www.philips.com.ico' },
    { id: 'hc309', name: 'GE Healthcare AI', description: 'Imaging and workflow AI solutions.', url: 'https://www.gehealthcare.com/', logo: 'https://icons.duckduckgo.com/ip3/www.gehealthcare.com.ico' },
    { id: 'hc310', name: 'Siemens Healthineers AI', description: 'AI for imaging and diagnostics.', url: 'https://www.siemens-healthineers.com/', logo: 'https://icons.duckduckgo.com/ip3/www.siemens-healthineers.com.ico' },
    { id: 'hc311', name: 'Medtronic AI', description: 'Intelligent devices and surgical platforms.', url: 'https://www.medtronic.com/', logo: 'https://icons.duckduckgo.com/ip3/www.medtronic.com.ico' },
    { id: 'hc312', name: 'Abbott AI', description: 'Diagnostics and devices with AI.', url: 'https://www.abbott.com/', logo: 'https://icons.duckduckgo.com/ip3/www.abbott.com.ico' },
    { id: 'hc313', name: 'Johnson & Johnson AI', description: 'Medtech and pharma innovation.', url: 'https://www.jnj.com/', logo: 'https://icons.duckduckgo.com/ip3/www.jnj.com.ico' },
    { id: 'hc314', name: 'Pfizer AI', description: 'Drug discovery and trial optimization.', url: 'https://www.pfizer.com/', logo: 'https://icons.duckduckgo.com/ip3/www.pfizer.com.ico' },
    { id: 'hc315', name: 'Roche AI', description: 'Diagnostics and pharma data science.', url: 'https://www.roche.com/', logo: 'https://icons.duckduckgo.com/ip3/www.roche.com.ico' },
    { id: 'hc316', name: 'Novartis AI', description: 'AI for research and development.', url: 'https://www.novartis.com/', logo: 'https://icons.duckduckgo.com/ip3/www.novartis.com.ico' },
    { id: 'hc317', name: 'Merck AI', description: 'ML for discovery and manufacturing.', url: 'https://www.merck.com/', logo: 'https://icons.duckduckgo.com/ip3/www.merck.com.ico' },
    { id: 'hc318', name: 'Babylon Health', description: 'Digital GP and symptom checker.', url: 'https://www.babylonhealth.com/', logo: 'https://icons.duckduckgo.com/ip3/www.babylonhealth.com.ico' },
    { id: 'hc319', name: 'Ada Health', description: 'Personal symptom assessment.', url: 'https://ada.com/', logo: 'https://icons.duckduckgo.com/ip3/ada.com.ico' },
    { id: 'hc320', name: 'Buoy Health', description: 'AI triage and care navigation.', url: 'https://www.buoyhealth.com/', logo: 'https://icons.duckduckgo.com/ip3/www.buoyhealth.com.ico' },
    { id: 'hc321', name: 'Your.MD', description: 'Self‑care health tools (Healthily).', url: 'https://www.your.md/', logo: 'https://icons.duckduckgo.com/ip3/www.your.md.ico' },
    { id: 'hc322', name: 'K Health', description: '24/7 care with AI doctors and chat.', url: 'https://www.khealth.com/', logo: 'https://icons.duckduckgo.com/ip3/www.khealth.com.ico' },
    { id: 'hc323', name: 'Symptomate', description: 'Multi‑language symptom checker.', url: 'https://symptomate.com/', logo: 'https://icons.duckduckgo.com/ip3/symptomate.com.ico' },
    { id: 'hc324', name: 'Infermedica', description: 'Triage and symptom checking APIs.', url: 'https://infermedica.com/', logo: 'https://icons.duckduckgo.com/ip3/infermedica.com.ico' },
    { id: 'hc325', name: 'HealthTap AI', description: 'Virtual primary care and Q&A.', url: 'https://www.healthtap.com/', logo: 'https://icons.duckduckgo.com/ip3/www.healthtap.com.ico' }
  ];

  // EDUCATION & LEARNING (361–390)
  const educationTools = [
    { id: 'ed361', name: 'Duolingo AI', description: 'Gamified language learning with AI practice.', url: 'https://www.duolingo.com/', logo: 'https://icons.duckduckgo.com/ip3/www.duolingo.com.ico' },
    { id: 'ed362', name: 'Khan Academy AI', description: 'Khanmigo tutor for math, coding, and more.', url: 'https://www.khanacademy.org/khan-labs', logo: 'https://icons.duckduckgo.com/ip3/www.khanacademy.org.ico' },
    { id: 'ed363', name: 'Coursera AI', description: 'AI‑powered learning paths and courses.', url: 'https://www.coursera.org/', logo: 'https://icons.duckduckgo.com/ip3/www.coursera.org.ico' },
    { id: 'ed364', name: 'Udemy AI', description: 'AI courses and personalized recommendations.', url: 'https://www.udemy.com/', logo: 'https://icons.duckduckgo.com/ip3/www.udemy.com.ico' },
    { id: 'ed365', name: 'edX AI', description: 'University courses with AI tracks.', url: 'https://www.edx.org/', logo: 'https://icons.duckduckgo.com/ip3/www.edx.org.ico' },
    { id: 'ed366', name: 'Grammarly for Education', description: 'Writing support for students and schools.', url: 'https://www.grammarly.com/edu', logo: 'https://icons.duckduckgo.com/ip3/www.grammarly.com.ico' },
    { id: 'ed367', name: 'Turnitin', description: 'Plagiarism detection with AI writing checks.', url: 'https://www.turnitin.com/', logo: 'https://icons.duckduckgo.com/ip3/www.turnitin.com.ico' },
    { id: 'ed368', name: 'Gradescope', description: 'AI‑assisted grading and rubric tools.', url: 'https://www.gradescope.com/', logo: 'https://icons.duckduckgo.com/ip3/www.gradescope.com.ico' },
    { id: 'ed369', name: 'Century Tech', description: 'Adaptive learning platform for schools.', url: 'https://www.century.tech/', logo: 'https://icons.duckduckgo.com/ip3/www.century.tech.ico' },
    { id: 'ed370', name: 'Squirrel AI', description: 'Intelligent tutoring system for K‑12.', url: 'https://squirrelai.com/', logo: 'https://icons.duckduckgo.com/ip3/squirrelai.com.ico' },
    { id: 'ed371', name: 'ALEKS', description: 'Adaptive math and science learning.', url: 'https://www.aleks.com/', logo: 'https://icons.duckduckgo.com/ip3/www.aleks.com.ico' },
    { id: 'ed372', name: 'DreamBox', description: 'K‑8 adaptive math curriculum.', url: 'https://www.dreambox.com/', logo: 'https://icons.duckduckgo.com/ip3/www.dreambox.com.ico' },
    { id: 'ed373', name: 'Carnegie Learning', description: 'AI‑driven math solutions and platforms.', url: 'https://www.carnegielearning.com/', logo: 'https://icons.duckduckgo.com/ip3/www.carnegielearning.com.ico' },
    { id: 'ed374', name: 'Knewton', description: 'Adaptive learning technology by Wiley.', url: 'https://www.knewton.com/', logo: 'https://icons.duckduckgo.com/ip3/www.knewton.com.ico' },
    { id: 'ed375', name: 'Smart Sparrow', description: 'Adaptive e‑learning authoring tools.', url: 'https://www.smartsparrow.com/', logo: 'https://icons.duckduckgo.com/ip3/www.smartsparrow.com.ico' },
    { id: 'ed376', name: 'Pearson AI', description: 'Assessment and learning with AI.', url: 'https://www.pearson.com/', logo: 'https://icons.duckduckgo.com/ip3/www.pearson.com.ico' },
    { id: 'ed377', name: 'McGraw Hill AI', description: 'Adaptive learning and ALEKS platform.', url: 'https://www.mheducation.com/', logo: 'https://icons.duckduckgo.com/ip3/www.mheducation.com.ico' },
    { id: 'ed378', name: 'Blackboard AI', description: 'Teaching and learning platform with AI.', url: 'https://www.blackboard.com/', logo: 'https://icons.duckduckgo.com/ip3/www.blackboard.com.ico' },
    { id: 'ed379', name: 'Canvas AI', description: 'Instructure LMS with AI capabilities.', url: 'https://www.instructure.com/canvas', logo: 'https://icons.duckduckgo.com/ip3/www.instructure.com.ico' },
    { id: 'ed380', name: 'Moodle AI', description: 'Open‑source LMS; AI plugins available.', url: 'https://moodle.org/', logo: 'https://icons.duckduckgo.com/ip3/moodle.org.ico' },
    { id: 'ed381', name: 'Google Classroom AI', description: 'Classroom tools and AI features by Google.', url: 'https://edu.google.com/products/classroom/', logo: 'https://icons.duckduckgo.com/ip3/edu.google.com.ico' },
    { id: 'ed382', name: 'Microsoft Teams for Education AI', description: 'Collaboration with learning insights.', url: 'https://www.microsoft.com/education/products/teams', logo: 'https://icons.duckduckgo.com/ip3/www.microsoft.com.ico' },
    { id: 'ed383', name: 'Zoom for Education AI', description: 'Video learning with AI features.', url: 'https://explore.zoom.us/education/', logo: 'https://icons.duckduckgo.com/ip3/explore.zoom.us.ico' },
    { id: 'ed384', name: 'Proctorio', description: 'Automated remote proctoring.', url: 'https://proctorio.com/', logo: 'https://icons.duckduckgo.com/ip3/proctorio.com.ico' },
    { id: 'ed385', name: 'Respondus AI', description: 'LockDown Browser and proctoring tools.', url: 'https://web.respondus.com/', logo: 'https://icons.duckduckgo.com/ip3/web.respondus.com.ico' },
    { id: 'ed386', name: 'Honorlock', description: 'Online exam proctoring with AI.', url: 'https://honorlock.com/', logo: 'https://icons.duckduckgo.com/ip3/honorlock.com.ico' },
    { id: 'ed387', name: 'ExamSoft AI', description: 'Assessment and proctoring analytics.', url: 'https://examsoft.com/', logo: 'https://icons.duckduckgo.com/ip3/examsoft.com.ico' },
    { id: 'ed388', name: 'Questionmark AI', description: 'Enterprise assessments with analytics.', url: 'https://www.questionmark.com/', logo: 'https://icons.duckduckgo.com/ip3/www.questionmark.com.ico' },
    { id: 'ed389', name: 'Brightspace AI', description: 'D2L LMS with AI insights.', url: 'https://www.d2l.com/brightspace/', logo: 'https://icons.duckduckgo.com/ip3/www.d2l.com.ico' },
    { id: 'ed390', name: 'Schoology AI', description: 'K‑12 LMS with integrations and analytics.', url: 'https://www.schoology.com/', logo: 'https://icons.duckduckgo.com/ip3/www.schoology.com.ico' }
  ];

  // TRANSLATION & LANGUAGE (391–410)
  const translationTools = [
    { id: 'tr391', name: 'DeepL Translator', description: 'High‑quality neural machine translation.', url: 'https://www.deepl.com/translator', logo: 'https://icons.duckduckgo.com/ip3/www.deepl.com.ico' },
    { id: 'tr392', name: 'Google Translate AI', description: 'Translate text, images, and docs instantly.', url: 'https://translate.google.com/', logo: 'https://icons.duckduckgo.com/ip3/translate.google.com.ico' },
    { id: 'tr393', name: 'Bing Translator', description: 'Microsoft Translator for text and speech.', url: 'https://www.bing.com/translator', logo: 'https://icons.duckduckgo.com/ip3/www.bing.com.ico' },
    { id: 'tr394', name: 'Lilt', description: 'Human‑in‑the‑loop AI translation platform.', url: 'https://lilt.com/', logo: 'https://icons.duckduckgo.com/ip3/lilt.com.ico' },
    { id: 'tr395', name: 'Unbabel', description: 'AI + human translation for support teams.', url: 'https://unbabel.com/', logo: 'https://icons.duckduckgo.com/ip3/unbabel.com.ico' },
    { id: 'tr396', name: 'ModernMT', description: 'Adaptive machine translation engine.', url: 'https://www.modernmt.com/', logo: 'https://icons.duckduckgo.com/ip3/www.modernmt.com.ico' },
    { id: 'tr397', name: 'SYSTRAN', description: 'Enterprise machine translation solutions.', url: 'https://www.systransoft.com/', logo: 'https://icons.duckduckgo.com/ip3/www.systransoft.com.ico' },
    { id: 'tr398', name: 'Translated', description: 'Professional translation with MT support.', url: 'https://translated.com/', logo: 'https://icons.duckduckgo.com/ip3/translated.com.ico' },
    { id: 'tr399', name: 'Memsource (Phrase Translate)', description: 'TMS with translation memory and MT.', url: 'https://phrase.com/', logo: 'https://icons.duckduckgo.com/ip3/phrase.com.ico' },
    { id: 'tr400', name: 'Phrase TMS', description: 'Full localization suite for teams.', url: 'https://phrase.com/products/phrase-tms/', logo: 'https://icons.duckduckgo.com/ip3/phrase.com.ico' },
    { id: 'tr401', name: 'SDL Trados AI', description: 'CAT tools with MT and terminology.', url: 'https://www.rws.com/language/weaver-ai/', logo: 'https://icons.duckduckgo.com/ip3/www.rws.com.ico' },
    { id: 'tr402', name: 'Wordfast AI', description: 'Computer‑assisted translation tools.', url: 'https://wordfast.com/', logo: 'https://icons.duckduckgo.com/ip3/wordfast.com.ico' },
    { id: 'tr403', name: 'MemoQ AI', description: 'Localization platform and CAT tools.', url: 'https://www.memoq.com/', logo: 'https://icons.duckduckgo.com/ip3/www.memoq.com.ico' },
    { id: 'tr404', name: 'Lokalise AI', description: 'Automation and AI for app localization.', url: 'https://lokalise.com/', logo: 'https://icons.duckduckgo.com/ip3/lokalise.com.ico' },
    { id: 'tr405', name: 'Crowdin AI', description: 'Localization management for apps and docs.', url: 'https://crowdin.com/', logo: 'https://icons.duckduckgo.com/ip3/crowdin.com.ico' },
    { id: 'tr406', name: 'Transifex AI', description: 'Continuous localization platform.', url: 'https://www.transifex.com/', logo: 'https://icons.duckduckgo.com/ip3/www.transifex.com.ico' },
    { id: 'tr407', name: 'Smartling AI', description: 'Enterprise translation management.', url: 'https://www.smartling.com/', logo: 'https://icons.duckduckgo.com/ip3/www.smartling.com.ico' },
    { id: 'tr408', name: 'Lionbridge AI', description: 'Localization and data services with AI.', url: 'https://lionbridge.ai/', logo: 'https://icons.duckduckgo.com/ip3/lionbridge.ai.ico' },
    { id: 'tr409', name: 'LanguageWire AI', description: 'Translation services and platform.', url: 'https://www.languagewire.com/', logo: 'https://icons.duckduckgo.com/ip3/www.languagewire.com.ico' },
    { id: 'tr410', name: 'TextMaster AI', description: 'On‑demand translation and copywriting.', url: 'https://www.textmaster.com/', logo: 'https://icons.duckduckgo.com/ip3/www.textmaster.com.ico' }
  ];

  // GAMING & ESPORTS (631–650)
  const gamingTools = [
    { id: 'g631', name: 'Unity AI', description: 'AI tools and services for Unity engine.', url: 'https://unity.com/', logo: 'https://icons.duckduckgo.com/ip3/unity.com.ico' },
    { id: 'g632', name: 'Unreal Engine AI', description: 'Epic’s Unreal Engine features and AI tools.', url: 'https://www.unrealengine.com/', logo: 'https://icons.duckduckgo.com/ip3/www.unrealengine.com.ico' },
    { id: 'g633', name: 'Steam (Valve)', description: 'Steam platform and developer tools.', url: 'https://store.steampowered.com/', logo: 'https://icons.duckduckgo.com/ip3/store.steampowered.com.ico' },
    { id: 'g634', name: 'Epic Games', description: 'Epic Games developer ecosystem and tools.', url: 'https://www.epicgames.com/', logo: 'https://icons.duckduckgo.com/ip3/www.epicgames.com.ico' },
    { id: 'g635', name: 'Riot Games', description: 'Riot’s tech blog and AI initiatives.', url: 'https://www.riotgames.com/', logo: 'https://icons.duckduckgo.com/ip3/www.riotgames.com.ico' },
    { id: 'g636', name: 'Blizzard', description: 'Blizzard developer news and platforms.', url: 'https://www.blizzard.com/', logo: 'https://icons.duckduckgo.com/ip3/www.blizzard.com.ico' },
    { id: 'g637', name: 'Activision', description: 'Publishing tech and data initiatives.', url: 'https://www.activision.com/', logo: 'https://icons.duckduckgo.com/ip3/www.activision.com.ico' },
    { id: 'g638', name: 'Electronic Arts', description: 'EA tech, Frostbite and AI programs.', url: 'https://www.ea.com/', logo: 'https://icons.duckduckgo.com/ip3/www.ea.com.ico' },
    { id: 'g639', name: 'Ubisoft', description: 'Ubisoft R&D, La Forge and tools.', url: 'https://www.ubisoft.com/', logo: 'https://icons.duckduckgo.com/ip3/www.ubisoft.com.ico' },
    { id: 'g640', name: 'Take‑Two', description: 'Take‑Two Interactive studios and tech.', url: 'https://www.take2games.com/', logo: 'https://icons.duckduckgo.com/ip3/www.take2games.com.ico' },
    { id: 'g641', name: 'Square Enix', description: 'Square Enix developer resources.', url: 'https://www.square-enix.com/', logo: 'https://icons.duckduckgo.com/ip3/www.square-enix.com.ico' },
    { id: 'g642', name: 'Capcom', description: 'Capcom R&D news and releases.', url: 'https://www.capcom.com/', logo: 'https://icons.duckduckgo.com/ip3/www.capcom.com.ico' },
    { id: 'g643', name: 'Konami', description: 'Konami digital entertainment.', url: 'https://www.konami.com/', logo: 'https://icons.duckduckgo.com/ip3/www.konami.com.ico' },
    { id: 'g644', name: 'Bandai Namco', description: 'Bandai Namco studios and labs.', url: 'https://www.bandainamcoent.com/', logo: 'https://icons.duckduckgo.com/ip3/www.bandainamcoent.com.ico' },
    { id: 'g645', name: 'Sega', description: 'SEGA corporate and developer info.', url: 'https://www.sega.com/', logo: 'https://icons.duckduckgo.com/ip3/www.sega.com.ico' },
    { id: 'g646', name: 'Nintendo', description: 'Nintendo developer portal and news.', url: 'https://www.nintendo.com/', logo: 'https://icons.duckduckgo.com/ip3/www.nintendo.com.ico' },
    { id: 'g647', name: 'Sony Interactive', description: 'PlayStation developer resources.', url: 'https://www.playstation.com/', logo: 'https://icons.duckduckgo.com/ip3/www.playstation.com.ico' },
    { id: 'g648', name: 'Microsoft Xbox', description: 'Xbox developer and ID@Xbox programs.', url: 'https://www.xbox.com/', logo: 'https://icons.duckduckgo.com/ip3/www.xbox.com.ico' },
    { id: 'g649', name: 'Valve', description: 'Valve developer community and docs.', url: 'https://developer.valvesoftware.com/', logo: 'https://icons.duckduckgo.com/ip3/developer.valvesoftware.com.ico' },
    { id: 'g650', name: 'Rockstar Games', description: 'Rockstar tech and production news.', url: 'https://www.rockstargames.com/', logo: 'https://icons.duckduckgo.com/ip3/www.rockstargames.com.ico' }
  ];

  // FOOD & BEVERAGE (691–710)
  const foodTools = [
    { id: 'f691', name: "McDonald's", description: 'AI drive‑thru, ordering and ops initiatives.', url: 'https://www.mcdonalds.com/', logo: 'https://icons.duckduckgo.com/ip3/www.mcdonalds.com.ico' },
    { id: 'f692', name: 'Starbucks', description: 'Deep Brew AI for personalization and stores.', url: 'https://www.starbucks.com/', logo: 'https://icons.duckduckgo.com/ip3/www.starbucks.com.ico' },
    { id: 'f693', name: 'Subway', description: 'Digital ordering and AI‑driven experiences.', url: 'https://www.subway.com/', logo: 'https://icons.duckduckgo.com/ip3/www.subway.com.ico' },
    { id: 'f694', name: 'KFC', description: 'Automation and data‑driven restaurant tech.', url: 'https://global.kfc.com/', logo: 'https://icons.duckduckgo.com/ip3/global.kfc.com.ico' },
    { id: 'f695', name: 'Pizza Hut', description: 'Digital ordering platform & recommendations.', url: 'https://www.pizzahut.com/', logo: 'https://icons.duckduckgo.com/ip3/www.pizzahut.com.ico' },
    { id: 'f696', name: "Domino's", description: 'Domino’s AnyWare, voice & prediction tools.', url: 'https://www.dominos.com/', logo: 'https://icons.duckduckgo.com/ip3/www.dominos.com.ico' },
    { id: 'f697', name: 'Taco Bell', description: 'Mobile ordering and personalization.', url: 'https://www.tacobell.com/', logo: 'https://icons.duckduckgo.com/ip3/www.tacobell.com.ico' },
    { id: 'f698', name: 'Burger King', description: 'Digital loyalty and AI‑powered campaigns.', url: 'https://www.bk.com/', logo: 'https://icons.duckduckgo.com/ip3/www.bk.com.ico' },
    { id: 'f699', name: "Wendy's", description: 'Drive‑thru automation and order AI.', url: 'https://www.wendys.com/', logo: 'https://icons.duckduckgo.com/ip3/www.wendys.com.ico' },
    { id: 'f700', name: "Dunkin'", description: 'App personalization and offers engine.', url: 'https://www.dunkindonuts.com/', logo: 'https://icons.duckduckgo.com/ip3/www.dunkindonuts.com.ico' },
    { id: 'f701', name: 'Chipotle', description: 'Digital makeline and robotics initiatives.', url: 'https://www.chipotle.com/', logo: 'https://icons.duckduckgo.com/ip3/www.chipotle.com.ico' },
    { id: 'f702', name: 'Panera Bread', description: 'MyPanera loyalty and personalization.', url: 'https://www.panerabread.com/', logo: 'https://icons.duckduckgo.com/ip3/www.panerabread.com.ico' },
    { id: 'f703', name: 'Chick‑fil‑A', description: 'Kitchen automation and forecasting.', url: 'https://www.chick-fil-a.com/', logo: 'https://icons.duckduckgo.com/ip3/www.chick-fil-a.com.ico' },
    { id: 'f704', name: 'In‑N‑Out', description: 'Operations and digital experience.', url: 'https://www.in-n-out.com/', logo: 'https://icons.duckduckgo.com/ip3/www.in-n-out.com.ico' },
    { id: 'f705', name: 'Five Guys', description: 'Ordering and loyalty experiences.', url: 'https://www.fiveguys.com/', logo: 'https://icons.duckduckgo.com/ip3/www.fiveguys.com.ico' },
    { id: 'f706', name: 'Shake Shack', description: 'Digital kiosks and AI‑assisted ops.', url: 'https://www.shakeshack.com/', logo: 'https://icons.duckduckgo.com/ip3/www.shakeshack.com.ico' },
    { id: 'f707', name: 'White Castle', description: 'Robotics and AI fry cook pilots.', url: 'https://www.whitecastle.com/', logo: 'https://icons.duckduckgo.com/ip3/www.whitecastle.com.ico' },
    { id: 'f708', name: 'Sonic Drive‑In', description: 'Personalized menus and offers.', url: 'https://www.sonicdrivein.com/', logo: 'https://icons.duckduckgo.com/ip3/www.sonicdrivein.com.ico' },
    { id: 'f709', name: 'Dairy Queen', description: 'DQ app ordering and loyalty.', url: 'https://www.dairyqueen.com/', logo: 'https://icons.duckduckgo.com/ip3/www.dairyqueen.com.ico' },
    { id: 'f710', name: "Papa John's", description: 'Delivery tracking and suggestive sell.', url: 'https://www.papajohns.com/', logo: 'https://icons.duckduckgo.com/ip3/www.papajohns.com.ico' }
  ];

  // Image & Design featured tools (5 items)
  const imageTools = [
    {
      id: 'img1',
      name: 'DALL-E 2',
      description: 'Generate images from text prompts by OpenAI.',
      url: 'https://labs.openai.com/',
      logo: 'https://icons.duckduckgo.com/ip3/labs.openai.com.ico'
    },
    {
      id: 'img2',
      name: 'Midjourney',
      description: 'Create stunning visuals from text in Discord.',
      url: 'https://www.midjourney.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.midjourney.com.ico'
    },
    {
      id: 'img3',
      name: 'Canva AI',
      description: 'Design faster with AI tools integrated in Canva.',
      url: 'https://www.canva.com/ai/',
      logo: 'https://icons.duckduckgo.com/ip3/www.canva.com.ico'
    },
    {
      id: 'img4',
      name: 'Remove.bg',
      description: 'Remove image backgrounds instantly with AI.',
      url: 'https://www.remove.bg/',
      logo: 'https://icons.duckduckgo.com/ip3/www.remove.bg.ico'
    },
    {
      id: 'img5',
      name: 'Figma AI',
      description: 'Speed up design workflows with AI in Figma.',
      url: 'https://www.figma.com/ai/',
      logo: 'https://icons.duckduckgo.com/ip3/www.figma.com.ico'
    }
  ];

  // Coding & Programming featured tools (5 items)
  const codingTools = [
    {
      id: 'c1',
      name: 'GitHub Copilot',
      description: 'AI pair programmer that completes code and functions.',
      url: 'https://github.com/features/copilot',
      logo: 'https://icons.duckduckgo.com/ip3/github.com.ico'
    },
    {
      id: 'c2',
      name: 'Replit AI',
      description: 'Cloud IDE with AI coding and one‑click deploy.',
      url: 'https://replit.com/',
      logo: 'https://icons.duckduckgo.com/ip3/replit.com.ico'
    },
    {
      id: 'c3',
      name: 'CodeT5',
      description: 'Code generation and understanding by Salesforce Research.',
      url: 'https://huggingface.co/Salesforce/codeT5-base',
      logo: 'https://icons.duckduckgo.com/ip3/huggingface.co.ico'
    },
    {
      id: 'c4',
      name: 'Tabnine',
      description: 'Context‑aware AI autocompletion for many IDEs.',
      url: 'https://www.tabnine.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.tabnine.com.ico'
    },
    {
      id: 'c5',
      name: 'DeepCode (Snyk Code)',
      description: 'AI‑powered static analysis to find security issues.',
      url: 'https://snyk.io/product/snyk-code/',
      logo: 'https://icons.duckduckgo.com/ip3/snyk.io.ico'
    }
  ];

  // VIDEO & ANIMATION (25 items)
  const videoAnimationTools = [
    { id: 'va76', name: 'Synthesia', description: 'Create AI avatar videos from text.', url: 'https://www.synthesia.io/', logo: 'https://icons.duckduckgo.com/ip3/www.synthesia.io.ico' },
    { id: 'va77', name: 'Runway Gen-2', description: 'Text-to-video and powerful AI video tools.', url: 'https://runwayml.com/', logo: 'https://icons.duckduckgo.com/ip3/runwayml.com.ico' },
    { id: 'va78', name: 'Pika Labs', description: 'Generate videos from prompts with Pika.', url: 'https://pika.art/', logo: 'https://icons.duckduckgo.com/ip3/pika.art.ico' },
    { id: 'va79', name: 'Kaiber', description: 'Turn ideas into videos with styles and music.', url: 'https://www.kaiber.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.kaiber.ai.ico' },
    { id: 'va80', name: 'D-ID', description: 'Talking avatars and face animation from text.', url: 'https://www.d-id.com/', logo: 'https://icons.duckduckgo.com/ip3/www.d-id.com.ico' },
    { id: 'va81', name: 'Hour One', description: 'AI presenters and training videos at scale.', url: 'https://hourone.ai/', logo: 'https://icons.duckduckgo.com/ip3/hourone.ai.ico' },
    { id: 'va82', name: 'Elai.io', description: 'Make videos with AI presenters in minutes.', url: 'https://elai.io/', logo: 'https://icons.duckduckgo.com/ip3/elai.io.ico' },
    { id: 'va83', name: 'Pictory', description: 'Auto-create videos from scripts or articles.', url: 'https://pictory.ai/', logo: 'https://icons.duckduckgo.com/ip3/pictory.ai.ico' },
    { id: 'va84', name: 'Lumen5', description: 'Turn blog posts into social videos.', url: 'https://lumen5.com/', logo: 'https://icons.duckduckgo.com/ip3/lumen5.com.ico' },
    { id: 'va85', name: 'InVideo AI', description: 'Prompt to video with templates and stock.', url: 'https://invideo.io/ai/', logo: 'https://icons.duckduckgo.com/ip3/invideo.io.ico' },
    { id: 'va86', name: 'Fliki', description: 'AI voiceovers and script-to-video.', url: 'https://fliki.ai/', logo: 'https://icons.duckduckgo.com/ip3/fliki.ai.ico' },
    { id: 'va87', name: 'Steve AI', description: 'Animate videos from text using AI.', url: 'https://www.steve.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.steve.ai.ico' },
    { id: 'va88', name: 'Raw Shorts', description: 'Explainer video maker with AI.', url: 'https://www.rawshorts.com/', logo: 'https://icons.duckduckgo.com/ip3/www.rawshorts.com.ico' },
    { id: 'va89', name: 'Animoto', description: 'Create marketing videos quickly online.', url: 'https://animoto.com/', logo: 'https://icons.duckduckgo.com/ip3/animoto.com.ico' },
    { id: 'va90', name: 'Descript', description: 'Edit audio/video by editing text.', url: 'https://www.descript.com/', logo: 'https://icons.duckduckgo.com/ip3/www.descript.com.ico' },
    { id: 'va91', name: 'Wondershare Filmora AI', description: 'AI effects and editing assistance.', url: 'https://filmora.wondershare.com/', logo: 'https://icons.duckduckgo.com/ip3/filmora.wondershare.com.ico' },
    { id: 'va92', name: 'Adobe Premiere Pro AI', description: 'Premiere Pro features powered by Sensei AI.', url: 'https://www.adobe.com/products/premiere.html', logo: 'https://icons.duckduckgo.com/ip3/www.adobe.com.ico' },
    { id: 'va93', name: 'Kapwing AI', description: 'Smart video editor with AI tools.', url: 'https://www.kapwing.com/ai', logo: 'https://icons.duckduckgo.com/ip3/www.kapwing.com.ico' },
    { id: 'va94', name: 'Colossyan', description: 'AI video with presenters and multi-language.', url: 'https://www.colossyan.com/', logo: 'https://icons.duckduckgo.com/ip3/www.colossyan.com.ico' },
    { id: 'va95', name: 'HeyGen', description: 'Create spokesperson and talking head videos.', url: 'https://www.heygen.com/', logo: 'https://icons.duckduckgo.com/ip3/www.heygen.com.ico' },
    { id: 'va96', name: 'Rephrase.ai', description: 'Hyper-personalized video messages at scale.', url: 'https://www.rephrase.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.rephrase.ai.ico' },
    { id: 'va97', name: 'Yepic AI', description: 'Text-to-video presenter and auto-subtitles.', url: 'https://www.yepic.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.yepic.ai.ico' },
    { id: 'va98', name: 'BHuman', description: 'Personalized video generation for outreach.', url: 'https://www.bhuman.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.bhuman.ai.ico' },
    { id: 'va99', name: 'DeepBrain AI', description: 'AI human avatars for news and training.', url: 'https://www.deepbrain.io/', logo: 'https://icons.duckduckgo.com/ip3/www.deepbrain.io.ico' },
    { id: 'va100', name: 'Movio', description: 'AI presenter videos from scripts or prompts.', url: 'https://www.movio.la/', logo: 'https://icons.duckduckgo.com/ip3/www.movio.la.ico' }
  ];

  // Conversational AI & General Assistants (15 items)
  const conversationalTools = [
    { id: 'ca1', name: 'ChatGPT (OpenAI)', description: 'Versatile conversational AI for tasks and research.', url: 'https://chat.openai.com/', logo: 'https://icons.duckduckgo.com/ip3/chat.openai.com.ico' },
    { id: 'ca2', name: 'Claude (Anthropic)', description: 'Helpful, harmless AI assistant for complex reasoning.', url: 'https://claude.ai/', logo: 'https://icons.duckduckgo.com/ip3/claude.ai.ico' },
    { id: 'ca3', name: 'Gemini (Google)', description: 'Google’s multimodal assistant for text, image, and code.', url: 'https://gemini.google.com/', logo: 'https://icons.duckduckgo.com/ip3/gemini.google.com.ico' },
    { id: 'ca4', name: 'Bing Chat (Microsoft)', description: 'Copilot chat with web grounding and citations.', url: 'https://copilot.microsoft.com/', logo: 'https://icons.duckduckgo.com/ip3/copilot.microsoft.com.ico' },
    { id: 'ca5', name: 'Perplexity AI', description: 'Answer engine with citations and real‑time browsing.', url: 'https://www.perplexity.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.perplexity.ai.ico' },
    { id: 'ca6', name: 'Character.AI', description: 'Create and chat with AI characters and personas.', url: 'https://character.ai/', logo: 'https://icons.duckduckgo.com/ip3/character.ai.ico' },
    { id: 'ca7', name: 'Replika', description: 'Personal AI companion for conversation and wellness.', url: 'https://replika.com/', logo: 'https://icons.duckduckgo.com/ip3/replika.com.ico' },
    { id: 'ca8', name: 'Poe by Quora', description: 'Access multiple AI bots in one interface.', url: 'https://poe.com/', logo: 'https://icons.duckduckgo.com/ip3/poe.com.ico' },
    { id: 'ca9', name: 'You.com', description: 'Private AI assistant with web results and apps.', url: 'https://you.com/', logo: 'https://icons.duckduckgo.com/ip3/you.com.ico' },
    { id: 'ca10', name: 'Pi by Inflection AI', description: 'Friendly personal AI coach and companion.', url: 'https://pi.ai/', logo: 'https://icons.duckduckgo.com/ip3/pi.ai.ico' },
    { id: 'ca11', name: 'LaMDA (Google)', description: 'Google’s dialog model research showcase.', url: 'https://ai.google/', logo: 'https://icons.duckduckgo.com/ip3/ai.google.ico' },
    { id: 'ca12', name: 'ChatSonic', description: 'Writesonic’s chat assistant with web awareness.', url: 'https://writesonic.com/chat', logo: 'https://icons.duckduckgo.com/ip3/writesonic.com.ico' },
    { id: 'ca13', name: 'Cohere Generate', description: 'Prompt Cohere models for text generation.', url: 'https://cohere.com/', logo: 'https://icons.duckduckgo.com/ip3/cohere.com.ico' },
    { id: 'ca14', name: 'Anthropic Constitutional AI', description: 'Principle‑driven AI approach; learn the framework.', url: 'https://www.anthropic.com/constitutional-ai', logo: 'https://icons.duckduckgo.com/ip3/www.anthropic.com.ico' },
    { id: 'ca15', name: 'Hugging Face Transformers', description: 'Open models and demos for chat and NLP.', url: 'https://huggingface.co/transformers/', logo: 'https://icons.duckduckgo.com/ip3/huggingface.co.ico' }
  ];

  // TEXT & WRITING TOOLS (30 items)
  const textWritingTools = [
    { id: 'tw1', name: 'Grammarly', description: 'Grammar, tone, and clarity suggestions.', url: 'https://www.grammarly.com/', logo: 'https://icons.duckduckgo.com/ip3/www.grammarly.com.ico' },
    { id: 'tw2', name: 'Jasper', description: 'AI content platform for teams and marketers.', url: 'https://www.jasper.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.jasper.ai.ico' },
    { id: 'tw3', name: 'Copy.ai', description: 'Generate marketing copy and blog content.', url: 'https://www.copy.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.copy.ai.ico' },
    { id: 'tw4', name: 'Writesonic', description: 'AI writer for blogs, ads, and landing pages.', url: 'https://writesonic.com/', logo: 'https://icons.duckduckgo.com/ip3/writesonic.com.ico' },
    { id: 'tw5', name: 'Rytr', description: 'Fast AI writing assistant for short/long form.', url: 'https://rytr.me/', logo: 'https://icons.duckduckgo.com/ip3/rytr.me.ico' },
    { id: 'tw6', name: 'Wordtune', description: 'Rewrite sentences with better flow and style.', url: 'https://www.wordtune.com/', logo: 'https://icons.duckduckgo.com/ip3/www.wordtune.com.ico' },
    { id: 'tw7', name: 'QuillBot', description: 'Paraphrasing and summarizing tools.', url: 'https://quillbot.com/', logo: 'https://icons.duckduckgo.com/ip3/quillbot.com.ico' },
    { id: 'tw8', name: 'Notion AI', description: 'Generate and edit content inside Notion.', url: 'https://www.notion.so/product/ai', logo: 'https://icons.duckduckgo.com/ip3/www.notion.so.ico' },
    { id: 'tw9', name: 'Hemingway Editor', description: 'Make writing bold and clear; fix complexity.', url: 'https://hemingwayapp.com/', logo: 'https://icons.duckduckgo.com/ip3/hemingwayapp.com.ico' },
    { id: 'tw10', name: 'ProWritingAid', description: 'Style, grammar, and readability checks.', url: 'https://prowritingaid.com/', logo: 'https://icons.duckduckgo.com/ip3/prowritingaid.com.ico' },
    { id: 'tw11', name: 'Sudowrite', description: 'Creative writing partner for fiction and more.', url: 'https://www.sudowrite.com/', logo: 'https://icons.duckduckgo.com/ip3/www.sudowrite.com.ico' },
    { id: 'tw12', name: 'ShortlyAI', description: 'Distraction‑free long‑form AI writing.', url: 'https://www.shortlyai.com/', logo: 'https://icons.duckduckgo.com/ip3/www.shortlyai.com.ico' },
    { id: 'tw13', name: 'Anyword', description: 'Predictive copywriting with performance scores.', url: 'https://anyword.com/', logo: 'https://icons.duckduckgo.com/ip3/anyword.com.ico' },
    { id: 'tw14', name: 'Peppertype.ai', description: 'Generate marketing content quickly.', url: 'https://www.peppertype.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.peppertype.ai.ico' },
    { id: 'tw15', name: 'ContentBot', description: 'AI content ideas, blogs, and automations.', url: 'https://contentbot.ai/', logo: 'https://icons.duckduckgo.com/ip3/contentbot.ai.ico' },
    { id: 'tw16', name: 'Longshot AI', description: 'Research‑driven long‑form blog writing.', url: 'https://www.longshot.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.longshot.ai.ico' },
    { id: 'tw17', name: 'Frase', description: 'Research topics and draft SEO content.', url: 'https://www.frase.io/', logo: 'https://icons.duckduckgo.com/ip3/www.frase.io.ico' },
    { id: 'tw18', name: 'MarketMuse', description: 'AI content strategy and optimization.', url: 'https://www.marketmuse.com/', logo: 'https://icons.duckduckgo.com/ip3/www.marketmuse.com.ico' },
    { id: 'tw19', name: 'Clearscope', description: 'Optimize content to rank with NLP insights.', url: 'https://www.clearscope.io/', logo: 'https://icons.duckduckgo.com/ip3/www.clearscope.io.ico' },
    { id: 'tw20', name: 'SurferSEO', description: 'Data‑driven on‑page SEO content editor.', url: 'https://surferseo.com/', logo: 'https://icons.duckduckgo.com/ip3/surferseo.com.ico' },
    { id: 'tw21', name: 'Scalenut', description: 'Plan, write, and optimize SEO content.', url: 'https://www.scalenut.com/', logo: 'https://icons.duckduckgo.com/ip3/www.scalenut.com.ico' },
    { id: 'tw22', name: 'Outranking', description: 'AI SEO assistant for outlines to drafts.', url: 'https://www.outranking.io/', logo: 'https://icons.duckduckgo.com/ip3/www.outranking.io.ico' },
    { id: 'tw23', name: 'NeuralText', description: 'Keyword research and content briefs.', url: 'https://www.neuraltext.com/', logo: 'https://icons.duckduckgo.com/ip3/www.neuraltext.com.ico' },
    { id: 'tw24', name: 'INK Editor', description: 'Write and optimize content with AI.', url: 'https://inkforall.com/', logo: 'https://icons.duckduckgo.com/ip3/inkforall.com.ico' },
    { id: 'tw25', name: 'Article Forge', description: 'Automatic unique articles on any topic.', url: 'https://www.articleforge.com/', logo: 'https://icons.duckduckgo.com/ip3/www.articleforge.com.ico' },
    { id: 'tw26', name: 'Hypotenuse AI', description: 'E‑commerce product copy and blogs.', url: 'https://www.hypotenuse.ai/', logo: 'https://icons.duckduckgo.com/ip3/www.hypotenuse.ai.ico' },
    { id: 'tw27', name: 'Copysmith', description: 'Enterprise content creation and workflows.', url: 'https://copysmith.ai/', logo: 'https://icons.duckduckgo.com/ip3/copysmith.ai.ico' },
    { id: 'tw28', name: 'Textio', description: 'Augmented writing for inclusive language.', url: 'https://textio.com/', logo: 'https://icons.duckduckgo.com/ip3/textio.com.ico' },
    { id: 'tw29', name: 'Persado', description: 'AI‑generated marketing language that motivates.', url: 'https://www.persado.com/', logo: 'https://icons.duckduckgo.com/ip3/www.persado.com.ico' },
    { id: 'tw30', name: 'Phrasee', description: 'Brand‑safe AI copy for emails and ads.', url: 'https://phrasee.co/', logo: 'https://icons.duckduckgo.com/ip3/phrasee.co.ico' }
  ];

  const tools = [
    {
      id: 1,
      name: 'ChatGPT',
      category: 'Content Creation',
      description: 'ChatGPT helps you get answers, find inspiration, and be productive.',
      icon: 'fas fa-pen-fancy',
      features: ['Article Writing', 'Blog Generation', 'Creative Stories', 'Marketing Copy'],
      rating: 4.8,
      users: '25K+',
      route: '/tools/text-generation',
      url: 'https://chat.openai.com/',
      logo: 'https://icons.duckduckgo.com/ip3/chat.openai.com.ico'
    },
    {
      id: 2,
      name: 'Midjourney',
      category: 'Creative Design',
      description: 'Create stunning images from text prompts with advanced customization.',
      icon: 'fas fa-palette',
      features: ['Text-to-Image', 'Style Transfer', 'Custom Artwork', 'Logo Design'],
      rating: 4.9,
      users: '30K+',
      route: '/tools/image-creation',
      url: 'https://www.midjourney.com/',
      logo: 'https://icons.duckduckgo.com/ip3/www.midjourney.com.ico'
    },
    {
      id: 3,
      name: 'Google Gemini',
      category: 'Communication',
      description: 'Google’s multimodal AI for text, image, coding, and analysis tasks.',
      icon: 'fas fa-microphone',
      features: ['Voice Commands', 'Speech Recognition', 'Text-to-Speech', 'Language Translation'],
      rating: 4.7,
      users: '20K+',
      route: '/tools/voice-assistant',
      url: 'https://gemini.google.com/',
      logo: 'https://icons.duckduckgo.com/ip3/gemini.google.com.ico'
    },
    {
      id: 4,
      name: 'Perplexity',
      category: 'Business & Analytics',
      description: 'Answer engine for accurate, sourced, real‑time information.',
      icon: 'fas fa-chart-line',
      features: ['Data Visualization', 'Predictive Analytics', 'Business Insights', 'Report Generation'],
      rating: 4.6,
      users: '15K+',
      route: '/tools/data-analytics',
      url: 'https://www.perplexity.ai/',
      logo: 'https://icons.duckduckgo.com/ip3/www.perplexity.ai.ico'
    },
    {
      id: 5,
      name: 'GitHub Copilot',
      category: 'Development',
      description: 'AI pair programmer that suggests code and entire functions.',
      icon: 'fas fa-code',
      features: ['Code Generation', 'Bug Detection', 'Documentation', 'Code Review'],
      rating: 4.8,
      users: '35K+',
      route: '/tools/code-assistant',
      url: 'https://github.com/features/copilot',
      logo: 'https://icons.duckduckgo.com/ip3/github.com.ico'
    },
    {
      id: 6,
      name: 'Google Translate',
      category: 'Communication',
      description: 'Translate text and documents instantly across 100+ languages.',
      icon: 'fas fa-language',
      features: ['Multi-Language', 'Context Translation', 'Document Translation', 'Real-time Chat'],
      rating: 4.5,
      users: '18K+',
      route: '/tools/translation',
      url: 'https://translate.google.com/',
      logo: 'https://icons.duckduckgo.com/ip3/translate.google.com.ico'
    }
  ];

  const categories = ['all', 'Content Creation', 'Creative Design', 'Communication', 'Business & Analytics', 'Development'];

  const filteredTools = tools.filter(tool => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination: 5 tools per page
  const pageSize = 5;
  const [page, setPage] = useState(1);
  const totalPages = useMemo(() => Math.max(1, Math.ceil(filteredTools.length / pageSize)), [filteredTools.length]);
  const paginatedTools = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredTools.slice(start, start + pageSize);
  }, [filteredTools, page]);
  const goPrev = () => setPage(p => Math.max(1, p - 1));
  const goNext = () => setPage(p => Math.min(totalPages, p + 1));

  return (
    <section className="tools-section" id="tools">
      <div className="container">
        <div className="section-header">
          <h2>Featured AI Tools</h2>
          <p>Handpicked tools that represent the cutting edge of AI technology</p>
        </div>

        {/* Vibe Coding Header Group */}
        <div className="vibe-header" onClick={() => setVibeOpen(!vibeOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${vibeOpen ? 'down' : 'right'}`}></i>
            <span>Vibe Coding</span>
          </div>
          <button className="vibe-toggle">{vibeOpen ? 'Hide' : 'Show'}</button>
        </div>

        {vibeOpen && (
          <div className="tools-grid">
            {vibeTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Writing & Editing Header Group */}
        <div className="vibe-header" onClick={() => setWritingOpen(!writingOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${writingOpen ? 'down' : 'right'}`}></i>
            <span>Writing & Editing</span>
          </div>
          <button className="vibe-toggle">{writingOpen ? 'Hide' : 'Show'}</button>
        </div>

        {writingOpen && (
          <div className="tools-grid">
            {writingTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Presentation & Design Header Group */}
        <div className="vibe-header" onClick={() => setPresentationOpen(!presentationOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${presentationOpen ? 'down' : 'right'}`}></i>
            <span>Presentation & Design</span>
          </div>
          <button className="vibe-toggle">{presentationOpen ? 'Hide' : 'Show'}</button>
        </div>

        {presentationOpen && (
          <div className="tools-grid">
            {presentationTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Language Learning Header Group */}
        <div className="vibe-header" onClick={() => setLanguageOpen(!languageOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${languageOpen ? 'down' : 'right'}`}></i>
            <span>Language Learning</span>
          </div>
          <button className="vibe-toggle">{languageOpen ? 'Hide' : 'Show'}</button>
        </div>

        {languageOpen && (
          <div className="tools-grid">
            {languageTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Video Creation & Editing Header Group */}
        <div className="vibe-header" onClick={() => setVideoOpen(!videoOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${videoOpen ? 'down' : 'right'}`}></i>
            <span>Video Creation & Editing</span>
          </div>
          <button className="vibe-toggle">{videoOpen ? 'Hide' : 'Show'}</button>
        </div>

        {videoOpen && (
          <div className="tools-grid">
            {videoTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Voice & Audio Header Group */}
        <div className="vibe-header" onClick={() => setVoiceOpen(!voiceOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${voiceOpen ? 'down' : 'right'}`}></i>
            <span>Voice & Audio</span>
          </div>
          <button className="vibe-toggle">{voiceOpen ? 'Hide' : 'Show'}</button>
        </div>

        {voiceOpen && (
          <div className="tools-grid">
            {voiceTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Image & Design Header Group */}
        <div className="vibe-header" onClick={() => setImageOpen(!imageOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${imageOpen ? 'down' : 'right'}`}></i>
            <span>Image & Design</span>
          </div>
          <button className="vibe-toggle">{imageOpen ? 'Hide' : 'Show'}</button>
        </div>

        {imageOpen && (
          <div className="tools-grid">
            {imageTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Coding & Programming Header Group */}
        <div className="vibe-header" onClick={() => setCodingOpen(!codingOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${codingOpen ? 'down' : 'right'}`}></i>
            <span>Coding & Programming</span>
          </div>
          <button className="vibe-toggle">{codingOpen ? 'Hide' : 'Show'}</button>
        </div>

        {codingOpen && (
          <div className="tools-grid">
            {codingTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* Conversational AI & General Assistants */}
        <div className="vibe-header" onClick={() => setConversationalOpen(!conversationalOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${conversationalOpen ? 'down' : 'right'}`}></i>
            <span>Conversational AI & General Assistants</span>
          </div>
          <button className="vibe-toggle">{conversationalOpen ? 'Hide' : 'Show'}</button>
        </div>

        {conversationalOpen && (
          <div className="tools-grid">
            {conversationalTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* TEXT & WRITING TOOLS */}
        <div className="vibe-header" onClick={() => setTextWritingOpen(!textWritingOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${textWritingOpen ? 'down' : 'right'}`}></i>
            <span>Text & Writing Tools</span>
          </div>
          <button className="vibe-toggle">{textWritingOpen ? 'Hide' : 'Show'}</button>
        </div>

        {textWritingOpen && (
          <div className="tools-grid">
            {textWritingTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* VIDEO & ANIMATION */}
        <div className="vibe-header" onClick={() => setVideoAnimOpen(!videoAnimOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${videoAnimOpen ? 'down' : 'right'}`}></i>
            <span>Video & Animation</span>
          </div>
          <button className="vibe-toggle">{videoAnimOpen ? 'Hide' : 'Show'}</button>
        </div>

        {videoAnimOpen && (
          <div className="tools-grid">
            {videoAnimationTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* AUDIO & VOICE (extended) */}
        <div className="vibe-header" onClick={() => setAudioExtendedOpen(!audioExtendedOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${audioExtendedOpen ? 'down' : 'right'}`}></i>
            <span>Audio & Voice</span>
          </div>
          <button className="vibe-toggle">{audioExtendedOpen ? 'Hide' : 'Show'}</button>
        </div>

        {audioExtendedOpen && (
          <div className="tools-grid">
            {audioVoiceExtended.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* CODE & DEVELOPMENT (131–160) */}
        <div className="vibe-header" onClick={() => setCodeDevOpen(!codeDevOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${codeDevOpen ? 'down' : 'right'}`}></i>
            <span>Code & Development</span>
          </div>
          <button className="vibe-toggle">{codeDevOpen ? 'Hide' : 'Show'}</button>
        </div>

        {codeDevOpen && (
          <div className="tools-grid">
            {codeDevTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* DESIGN & CREATIVE (236–260) */}
        <div className="vibe-header" onClick={() => setDesignCreativeOpen(!designCreativeOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${designCreativeOpen ? 'down' : 'right'}`}></i>
            <span>Design & Creative</span>
          </div>
          <button className="vibe-toggle">{designCreativeOpen ? 'Hide' : 'Show'}</button>
        </div>

        {designCreativeOpen && (
          <div className="tools-grid">
            {designCreativeTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* HEALTHCARE & LIFE SCIENCES (291–325) */}
        <div className="vibe-header" onClick={() => setHealthcareOpen(!healthcareOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${healthcareOpen ? 'down' : 'right'}`}></i>
            <span>Healthcare & Life Sciences</span>
          </div>
          <button className="vibe-toggle">{healthcareOpen ? 'Hide' : 'Show'}</button>
        </div>

        {healthcareOpen && (
          <div className="tools-grid">
            {healthcareTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* EDUCATION & LEARNING (361–390) */}
        <div className="vibe-header" onClick={() => setEducationOpen(!educationOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${educationOpen ? 'down' : 'right'}`}></i>
            <span>Education & Learning</span>
          </div>
          <button className="vibe-toggle">{educationOpen ? 'Hide' : 'Show'}</button>
        </div>

        {educationOpen && (
          <div className="tools-grid">
            {educationTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* TRANSLATION & LANGUAGE (391–410) */}
        <div className="vibe-header" onClick={() => setTranslationOpen(!translationOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${translationOpen ? 'down' : 'right'}`}></i>
            <span>Translation & Language</span>
          </div>
          <button className="vibe-toggle">{translationOpen ? 'Hide' : 'Show'}</button>
        </div>

        {translationOpen && (
          <div className="tools-grid">
            {translationTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* GAMING & ESPORTS (631–650) */}
        <div className="vibe-header" onClick={() => setGamingOpen(!gamingOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${gamingOpen ? 'down' : 'right'}`}></i>
            <span>Gaming & Esports</span>
          </div>
          <button className="vibe-toggle">{gamingOpen ? 'Hide' : 'Show'}</button>
        </div>

        {gamingOpen && (
          <div className="tools-grid">
            {gamingTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        {/* FOOD & BEVERAGE (691–710) */}
        <div className="vibe-header" onClick={() => setFoodOpen(!foodOpen)}>
          <div className="vibe-title">
            <i className={`fas fa-angle-${foodOpen ? 'down' : 'right'}`}></i>
            <span>Food & Beverage</span>
          </div>
          <button className="vibe-toggle">{foodOpen ? 'Hide' : 'Show'}</button>
        </div>

        {foodOpen && (
          <div className="tools-grid">
            {foodTools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-header">
                  <div className="tool-icon">
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  </div>
                </div>
                <h3 className="tool-name">{tool.name}</h3>
                <p className="tool-description">{tool.description}</p>
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              </div>
            ))}
          </div>
        )}

        <div className="tools-controls">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search tools..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category}
                className={`category-filter ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all' ? 'All Tools' : category}
              </button>
            ))}
          </div>
        </div>
        
        <div className="tools-grid">
          {paginatedTools.map(tool => (
            <div key={tool.id} className="tool-card">
              <div className="tool-header">
                <div className="tool-icon">
                  {tool.logo ? (
                    <img src={tool.logo} alt={`${tool.name} logo`} />
                  ) : (
                    <i className={tool.icon}></i>
                  )}
                </div>
                <div className="tool-meta">
                  <span className="tool-rating">
                    <i className="fas fa-star"></i>
                    {tool.rating}
                  </span>
                  <span className="tool-users">{tool.users}</span>
                </div>
              </div>
              
              <h3 className="tool-name">{tool.name}</h3>
              <p className="tool-category">{tool.category}</p>
              <p className="tool-description">{tool.description}</p>
              
              <div className="tool-features">
                {tool.features.slice(0, 3).map((feature, index) => (
                  <span key={index} className="feature-tag">{feature}</span>
                ))}
              </div>
              
              {tool.url ? (
                <a href={tool.url} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-up-right-from-square"></i>
                  Open Tool
                </a>
              ) : (
                <Link to={tool.route} className="tool-button" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-arrow-right"></i>
                  Explore Tool
                </Link>
              )}
            </div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="no-results">
            <i className="fas fa-search"></i>
            <h3>No tools found</h3>
            <p>Try adjusting your search or category filter</p>
          </div>
        )}

        {/* Pagination controls */}
        {filteredTools.length > pageSize && (
          <div className="tools-pagination">
            <button onClick={goPrev} disabled={page === 1} className="page-btn">
              <i className="fas fa-arrow-left"></i>
              Prev
            </button>
            <span className="page-indicator">Page {page} of {totalPages}</span>
            <button onClick={goNext} disabled={page === totalPages} className="page-btn">
              Next
              <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Tools;
