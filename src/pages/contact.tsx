import { useLanguage } from '@/lib/language';
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useForm, ValidationError } from '@formspree/react';
import Layout from '@/components/Layout';
import { getSiteCopy, SITE_META } from '@/lib/siteConfig';

const ContactPage = () => {
  const { t } = useLanguage();
  const contactChannels = [
    {
      code: t('EMAIL', '邮箱'),
      label: t('Email', '电子邮箱'),
      value: SITE_META.email,
      href: `mailto:${SITE_META.email}`,
      badgeBg: 'bg-[var(--band-cobalt-bg)] text-[var(--band-cobalt-ink)]',
    },
    {
      code: t('PHONE', '电话'),
      label: t('Phone', '联系电话'),
      value: SITE_META.phone,
      href: SITE_META.phoneHref,
      badgeBg: 'bg-[var(--band-mint-bg)] text-[var(--band-mint-ink)]',
    },
    {
      code: t('BASE', '城市'),
      label: t('Location', '常驻城市'),
      value: getSiteCopy(t).location,
      href: null,
      badgeBg: 'bg-[var(--band-amber-bg)] text-[var(--band-amber-ink)]',
    },
    {
      code: 'GITHUB',
      label: t('GitHub profile', '代码主页'),
      value: SITE_META.githubHandle,
      href: SITE_META.githubUrl,
      badgeBg: 'bg-[var(--band-violet-bg)] text-[var(--band-violet-ink)]',
    },
  ];

  const cooperationItems = [
    t('Game client development with Unity3D, C#, and Lua', '游戏客户端开发（Unity3D / C# / Lua）'),
    t('Game performance consulting and frame-rate optimization for low-end devices', '游戏性能优化与低端机帧率攻坚咨询'),
    t('Automated asset checks and custom Unity Editor tooling', 'Unity Editor 自动化质检与研发工具定制'),
    t('Game system design, development workflows, and technical writing', '游戏系统设计、开发工作流与技术分享交流'),
  ];

  // 保留原有 Formspree 表单配置
  const [state, handleSubmit] = useForm('mpqqykra');

  if (state.succeeded) {
    return (
      <Layout
        title={t('Contact', '联系我')}
        description={t('Your message was sent. Thank you for contacting Wang Hao.', '消息已发送，感谢联系王浩')}
        canonicalPath="/contact"
      >
        <section className="min-h-[75vh] bg-[var(--band-mint-bg)] studio-dot-grid flex items-center justify-center px-4 py-16">
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="arcade-card p-10 text-center max-w-lg w-full bg-[var(--bg-secondary)]"
          >
            <span className="inline-block px-3 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[#34D399] text-[#14141A] font-mono text-xs font-black mb-5">
              {t('TRANSMISSION SENT', '消息已投递')}
            </span>
            <h1 className="text-3xl font-black mb-3 text-[var(--text-primary)]">{t('Message sent!', '消息已发送！')}</h1>
            <p className="text-[var(--text-secondary)] mb-8 leading-relaxed">
              {t('Thanks for writing. I’ll read your message and reply as soon as I can.', '感谢您的留言，我会尽快查看并回复您的消息。')}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/" className="arcade-btn arcade-btn-primary">
                {t('Back to home', '返回首页')}
              </Link>
              <Link href="/blog" className="arcade-btn arcade-btn-secondary">
                {t('Explore the blog', '逛逛博客')}
              </Link>
            </div>
          </motion.div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout
      title={t('Contact', '联系我')}
      description={t('Contact Wang Hao about Unity3D game client development, performance optimization, or developer tooling.', '欢迎联系王浩，交流 Unity3D 游戏客户端开发、性能优化与工具合作')}
      canonicalPath="/contact"
    >
      {/* Header Band */}
      <section className="bg-[var(--band-rose-bg)] studio-dot-grid border-b-2 border-[var(--border-ink)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl space-y-4"
          >
            <span className="arcade-kicker">{t('DIRECT SIGNAL · CONTACT', '直接联系')}</span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--band-rose-ink)]">
              {t('Get in Touch', '联系我 · 开启交流合作')}
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-primary)]/85 leading-relaxed">
              {t('Email me or use the form below to discuss game development roles, Unity performance, developer tooling, or technical articles.', '无论是游戏研发岗位机会、Unity 性能优化探讨，还是工具链与技术文章交流，都欢迎直接发信或通过下方表单留言。')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[var(--bg-primary)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {contactChannels.map((info) => (
                  <div key={info.code} className="arcade-card p-5 flex items-center gap-4">
                    <span
                      className={`px-2.5 py-2 rounded-xl border-2 border-[var(--border-ink)] font-mono text-xs font-black shrink-0 ${info.badgeBg}`}
                    >
                      {info.code}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-mono font-bold text-[var(--text-tertiary)]">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="font-extrabold text-sm sm:text-base text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors break-all"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="font-extrabold text-sm sm:text-base text-[var(--text-primary)]">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="arcade-card p-6 bg-[var(--band-amber-bg)]">
                <h2 className="font-mono text-xs font-black uppercase tracking-widest text-[var(--band-amber-ink)] mb-3">
                  {t('OPEN FOR COLLABORATION', '欢迎合作')}
                </h2>
                <h3 className="text-lg font-black text-[var(--text-primary)] mb-4">{t('Areas of Collaboration', '期望合作方向')}</h3>
                <ul className="space-y-2.5 text-sm text-[var(--text-primary)]/85">
                  {cooperationItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-mono font-black text-[var(--band-amber-ink)]">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Formspree Form Column */}
            <div className="lg:col-span-7">
              <div className="arcade-card p-6 sm:p-8 bg-[var(--bg-secondary)]">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-subtle)]">
                  <div>
                    <h2 className="text-2xl font-black text-[var(--text-primary)]">{t('Send a Message', '发送在线留言')}</h2>
                    <p className="text-xs text-[var(--text-tertiary)] mt-1">
                      {t('Formspree delivers your message securely to my inbox.', '通过 Formspree 安全投递至我的个人邮箱')}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--band-mint-bg)] text-[var(--band-mint-ink)] font-mono text-[11px] font-black">
                    FORMSPREE
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-mono font-extrabold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                      >
                        {t('Name *', '姓名 *')}
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        required
                        placeholder={t('Your name', '您的称呼')}
                        className="w-full px-4 py-3 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm font-medium focus:outline-none"
                      />
                      <ValidationError
                        prefix={t('Name', '姓名')}
                        field="name"
                        errors={state.errors}
                        className="text-rose-600 text-xs font-bold mt-1"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-mono font-extrabold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                      >
                        {t('Email *', '邮箱 *')}
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm font-medium focus:outline-none"
                      />
                      <ValidationError
                        prefix={t('Email', '邮箱')}
                        field="email"
                        errors={state.errors}
                        className="text-rose-600 text-xs font-bold mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-mono font-extrabold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                    >
                      {t('Subject *', '沟通主题 *')}
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm font-medium focus:outline-none"
                    >
                      <option value="">{t('Choose a subject', '请选择主题')}</option>
                      <option value="工作机会">{t('Job opportunity', '工作机会')}</option>
                      <option value="技术合作">{t('Technical collaboration', '技术合作')}</option>
                      <option value="技术咨询">{t('Technical consulting', '技术咨询')}</option>
                      <option value="其他">{t('Other', '其他')}</option>
                    </select>
                    <ValidationError
                      prefix={t('Subject', '主题')}
                      field="subject"
                      errors={state.errors}
                      className="text-rose-600 text-xs font-bold mt-1"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-mono font-extrabold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                    >
                      {t('Message *', '消息内容 *')}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      placeholder={t('Tell me what you’d like to discuss or share a little about your project…', '请输入您想交流的内容、项目背景或合作意向...')}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-sm font-medium resize-y focus:outline-none"
                    />
                    <ValidationError
                      prefix={t('Message', '消息')}
                      field="message"
                      errors={state.errors}
                      className="text-rose-600 text-xs font-bold mt-1"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="w-full arcade-btn arcade-btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {state.submitting ? t('Sending…', '正在发送...') : t('Send message →', '发送留言 →')}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
