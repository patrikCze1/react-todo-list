import {useTranslation} from 'react-i18next';
import {AuthLayout} from '../components/layout/AuthLayout';

export function Login() {
  const {t} = useTranslation();

  return (
    <AuthLayout
      mode="login"
      heading={t('login.heading')}
      description={t('login.description')}
      submitLabel={t('login.submit')}
      footerText={t('login.noAccount')}
      footerLinkLabel={t('login.signUp')}
      footerLinkTo="/registration"
      errorGenericKey="auth.error.generic"
    />
  );
}
