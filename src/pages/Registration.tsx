import {useTranslation} from 'react-i18next';
import {AuthLayout} from '../components/layout/AuthLayout';

export function Registration() {
  const {t} = useTranslation();

  return (
    <AuthLayout
      mode="register"
      heading={t('registration.heading')}
      description={t('registration.description')}
      submitLabel={t('registration.submit')}
      footerText={t('registration.haveAccount')}
      footerLinkLabel={t('registration.logIn')}
      footerLinkTo="/login"
      errorGenericKey="auth.error.generic"
    />
  );
}
