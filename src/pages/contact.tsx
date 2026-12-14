import { useForm, ValidationError } from '@formspree/react';
import { FiMic } from 'react-icons/fi';
import Layout from '@/components/Layout';
import { getSiteCopy, SITE_META } from '@/lib/siteConfig';
import { useLanguage } from '@/lib/language';

export default function Contact() {
  const { t } = useLanguage();
  const [state, handleSubmit] = useForm('mpqqykra');
  return (
    <Layout title={t('Contact', '留言')} canonicalPath="/contact" intro={<>
      <h1>{t('Pass the mic', '把麦克风交给你')}</h1>
      <p>{t('Tell me about your game, a tricky Unity bug, or the Pokémon you always keep on your team.', '想聊正在做的游戏、棘手的 Unity 问题，或者队伍里一直舍不得换下的宝可梦？写给我吧。')}</p>
      <div className="caption">{getSiteCopy(t).location}</div>
      <a className="row" href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
      <div className="quick">
        <a href={SITE_META.phoneHref}>{SITE_META.phone}</a>
        <a href={SITE_META.githubUrl}>GitHub ↗</a>
      </div>
    </>}>
      <div className="tray">
        {state.succeeded ? <h2 role="status">{t('Message sent. Thanks for writing!', '留言已发出，谢谢你写给我！')}</h2> :
          <form onSubmit={handleSubmit}>
            <label>{t('Name', '称呼')}<input name="name" autoComplete="name" required /></label>
            <label>{t('Email', '邮箱')}<input type="email" name="email" autoComplete="email" required /></label>
            <label>{t('Subject', '主题')}<input name="subject" required /></label>
            <label>{t('Message', '留言')}<textarea name="message" rows={4} required /></label>
            <button className="key primary" disabled={state.submitting}>
              <FiMic />{state.submitting ? t('Sending…', '发送中…') : t('Send message', '发送留言')}
            </button>
            <div role="alert">
              {['name', 'email', 'subject', 'message'].map(field =>
                <ValidationError key={field} field={field} errors={state.errors} />)}
              <ValidationError errors={state.errors} />
            </div>
          </form>}
      </div>
    </Layout>
  );
}
