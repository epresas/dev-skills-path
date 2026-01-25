import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from 'next/headers';

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const headerList = await headers();


  let locale = cookieStore.get('NEXT_LOCALE')?.value || 'en';

  if (!locale) {
    const acceptLanguage = headerList.get('accept-language');
    if (acceptLanguage) {
      const languagesDetected = acceptLanguage.split(',')[0].split('-')[0];
      const supportedLanguages = ['en', 'es'];
      locale = supportedLanguages.includes(languagesDetected) ? languagesDetected : 'en';
    }
  }

  return ({
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  })
});
