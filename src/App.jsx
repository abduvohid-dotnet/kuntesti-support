import './App.css'

const contactChannels = [
  {
    icon: '📧',
    label: 'Email',
    value: 'xurshidbekyunusaliyev2@gmail.com',
    href: 'mailto:xurshidbekyunusaliyev2@gmail.com',
  },
  {
    icon: '📱',
    label: 'Telefon',
    value: '+998 93 597 44 66',
    href: 'tel:+998935974466',
  },
  {
    icon: '🔗',
    label: 'Telegram',
    value: '@xurshidbek_006',
    href: 'https://t.me/xurshidbek_006',
  },
]

function App() {
  return (
    <div className="support-page">
      <div className="support-page__glow" aria-hidden="true" />

      <main className="support-content">
        <header className="hero">
          <span className="hero__badge">KunTesti</span>
          <h1>KunTesti – Support</h1>
          <p>If you have any questions or need help with KunTesti, please contact us:</p>
        </header>

        <section className="contact-grid" aria-label="Aloqa ma'lumotlari">
          {contactChannels.map((channel) => (
            <a
              key={channel.label}
              className="contact-card"
              href={channel.href}
              target={channel.href.startsWith('http') ? '_blank' : undefined}
              rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              <span className="contact-card__icon" aria-hidden="true">
                {channel.icon}
              </span>
              <div className="contact-card__body">
                <span className="contact-card__label">{channel.label}</span>
                <span className="contact-card__value">{channel.value}</span>
              </div>
            </a>
          ))}
        </section>

        <section className="support-extra">
          <p>
            Biz odatda ish kuni davomida javob beramiz. Bosing va biz bilan hoziroq bog'laning,
            yoki qo'shimcha savollar uchun email orqali batafsil xabar qoldiring.
          </p>
          <a className="primary-action" href="mailto:xurshidbekyunusaliyev2@gmail.com">
            Email yozish
          </a>
        </section>
      </main>
    </div>
  )
}

export default App