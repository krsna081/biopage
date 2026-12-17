/**
 * KONFIGURASI BIO PAGE (setting.js)
 * Pusat data profil dan daftar tautan untuk Bio Page Neobrutalism.
 * Seluruh data di sini dapat diubah sesuai kebutuhan pengguna.
 */

const CONFIG = {
  profile: {
    name: "Krisna Ady S",
    handle: "@krsna_081",
    avatar: "./avatar.jpg",
    verified: true,
    statusText: "AVAILABLE FOR FREELANCE & PROJECTS",
    bio: "Bot Developer & Conversational UX Specialist. Focused on creating high-performance automation, intuitive conversational flows, and engaging digital experiences.",
    location: "Pati, Indonesia",
    socials: [
      { name: "GitHub", url: "https://github.com/krsna081", icon: "fa-brands fa-github" },
      // { name: "Twitter/X", url: "https://x.com", icon: "fa-brands fa-x-twitter" },
      //{ name: "LinkedIn", url: "https://linkedin.com", icon: "fa-brands fa-linkedin-in" },
      { name: "Instagram", url: "https://instagram.com/krsna_081", icon: "fa-brands fa-instagram" },
      // { name: "Dribbble", url: "https://dribbble.com", icon: "fa-brands fa-dribbble" },
      { name: "Email", url: "mailto: krisnaady078@gmail.com", icon: "fa-solid fa-envelope" }
    ]
  },
  links: [
    {
      id: "payment-gateway",
      title: "Payment Gateway",
      description: "QRIS payment gateway with dynamic QR, API keys & webhooks",
      url: "https://pg.zenitsuxd.cv",
      icon: "fa-solid fa-qrcode",
      bgColor: "bg-[#FF6B35]",
      textColor: "text-black",
      badge: "NEW",
      badgeBg: "bg-black text-white"
    },
    {
      id: "lyric-api",
      title: "Lyric API",
      description: "Render lyric videos from a song title — web studio & API",
      url: "https://lyric.zenitsuxd.cv",
      icon: "fa-solid fa-music",
      bgColor: "bg-[#A3E635]",
      textColor: "text-black",
      badge: "NEW",
      badgeBg: "bg-black text-white"
    },
    {
      id: "whatsapp-group",
      title: "WhatsApp Group Bot",
      description: "WhatsApp Group Bot Full Features",
      url: "https://chat.whatsapp.com/Cj4AwfwJmBQJGh64v9eB2N?s=cl&p=a&ilr=0",
      icon: "fa-solid fa-user-group",
      bgColor: "bg-[#FF6B35]",
      textColor: "text-black",
      badge: "OPEN",
      badgeBg: "bg-black text-white"
    },
    {
      id: "whatsapp-channel",
      title: "WhatsApp Channel",
      description: "WhatsApp Channel for complete information",
      url: "https://whatsapp.com/channel/0029VaOQ0f3BA1f7HHV9DV1J",
      icon: "fa-solid fa-bell",
      bgColor: "bg-[#A3E635]",
      textColor: "text-white",
      badge: null
    },
    {
      id: "wapify",
      title: "WhatsApp Gateway Api",
      description: "WhatsApp Gateway allows you to send messages with webhooks",
      url: "https://wapify.zenitxd.eu.cc",
      icon: "fa-solid fa-fire",
      bgColor: "bg-[#FF6B35]",
      textColor: "text-black",
      badge: null
    },
    {
      id: "mchax-bot",
      title: "WhatsApp Bot Simple",
      description: "WhatsApp Bot with whiskeysocket library, hot reload plugins simple to use",
      url: "https://github.com/krsna081/mchaxBot.git",
      icon: "fa-brands fa-whatsapp",
      bgColor: "bg-[#A3E635]", // Hijau Muda Neobrutal
      textColor: "text-white",
      badge: "FEATURED",
      badgeBg: "bg-[#FF6B35] text-black"
    },
    {
      id: "call-wa",
      title: "WhatsApp Bot Call",
      description: "Start a bot call and play music, baileys-caller library",
      url: "https://github.com/krsna081/call-wa.git",
      icon: "fa-solid fa-phone-volume",
      bgColor: "bg-[#FF6B35]", // Oranye Neobrutal
      textColor: "text-black",
      badge: "NEW RELEASE",
      badgeBg: "bg-[#A3E635] text-white"
    },
    {
      id: "support-coffee",
      title: "Buy Me a Coffee",
      description: "Support open source development & free web tutorials",
      url: "https://sociabuzz.com/krsna_081/tribe",
      icon: "fa-solid fa-mug-hot",
      bgColor: "bg-[#A3E635]",
      textColor: "text-black",
      badge: null
    }
  ]
};
