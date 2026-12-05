'use client';

import { contactEmail, contactEmailHref, contactWhatsAppHref } from '@/lib/contact';
import { useRef, useState } from 'react';
import { Headset, X, ArrowUpRight } from 'lucide-react';
import styles from './contact-tools.module.css';



export function ContactChat() {
  const [open, setOpen] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  function close() { setOpen(false); launcher.current?.focus(); }
  return <aside className={styles.chat} aria-label="Contact RaenTech" onKeyDown={event => { if (event.key === 'Escape') close(); }}>
    {open && <section id="contact-chat-panel" className={styles.panel} aria-labelledby="chat-title">
      <header><h2 id="chat-title">Chat with our team</h2><button type="button" aria-label="Close chat options" onClick={close}><X size={20} /></button></header>
      <p>Tell us about your project or ask to speak with an agent Conversations open in WhatsApp</p>
      <a href={`${contactWhatsAppHref}?text=${encodeURIComponent('Hello RaenTech, I would like to chat with an agent about my project')}`} target="_blank" rel="noopener noreferrer">Chat with an agent <ArrowUpRight size={18} /></a>
      <a href={contactEmailHref}>Prefer email? {contactEmail}</a>
    </section>}
    <div className={styles.actions}>
      <a className={styles.whatsapp} href={contactWhatsAppHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (opens in a new tab)"><span className={styles.whatsappLogo} aria-hidden="true" /><span className={styles.actionLabel}>WhatsApp</span></a>
      <button ref={launcher} type="button" aria-label={open ? 'Close chat' : 'Chat with an agent'} aria-expanded={open} aria-controls="contact-chat-panel" onClick={() => setOpen(!open)}>{open ? <X size={24} aria-hidden="true" /> : <Headset size={24} aria-hidden="true" />}<span className={styles.actionLabel}>{open ? 'Close chat' : 'Chat with an agent'}</span></button>
    </div>
  </aside>;
}
