import { Component, type ErrorInfo, type ReactNode } from 'react';
import { getStoredLanguage } from '../lib/i18n';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

const ERROR_COPY: Record<string, { title: string; body: string; reload: string }> = {
  uz: {
    title: 'Kutilmagan xatolik yuz berdi',
    body: 'Sahifani qayta yuklab koʻring. Muammo davom etsa, bosh sahifaga qayting.',
    reload: 'Sahifani yangilash',
  },
  ru: {
    title: 'Произошла непредвиденная ошибка',
    body: 'Попробуйте обновить страницу. Если проблема повторится, вернитесь на главную.',
    reload: 'Обновить страницу',
  },
  en: {
    title: 'An unexpected error occurred',
    body: 'Try reloading the page. If the issue persists, return to the home page.',
    reload: 'Reload page',
  },
  tg: {
    title: 'Хатогии ғайричашмдошт рух дод',
    body: 'Саҳифаро аз нав бор кунед. Агар мушкил боқӣ монад, ба саҳифаи асосӣ баргардед.',
    reload: 'Аз нав бор кардан',
  },
  kaa: {
    title: 'Kútilmegen qátelik júz berdi',
    body: 'Betti qayta júklep kóriń. Mashqala dawam etse, bas betke qaytıń.',
    reload: 'Betti jańalaw',
  },
  kk: {
    title: 'Күтпеген қате орын алды',
    body: 'Бетті қайта жүктеп көріңіз. Мәселе шешілмесе, басты бетке оралыңыз.',
    reload: 'Бетті жаңарту',
  },
  az: {
    title: 'Gözlənilməz xəta baş verdi',
    body: 'Səhifəni yenidən yükləməyi sınayın. Problem davam edərsə, ana səhifəyə qayıdın.',
    reload: 'Səhifəni yenilə',
  },
  tr: {
    title: 'Beklenmeyen bir hata oluştu',
    body: 'Sayfayı yeniden yüklemeyi deneyin. Sorun sürerse ana sayfaya dönün.',
    reload: 'Sayfayı yenile',
  },
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const lang = getStoredLanguage();
      const copy = ERROR_COPY[lang] || ERROR_COPY.uz;
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FBF8F5] px-6">
          <div className="max-w-md w-full bg-white border border-[#E8DFD6] rounded-xl p-8 text-center">
            <h1 className="font-display text-2xl font-semibold text-[#2C221E] mb-3">
              {copy.title}
            </h1>
            <p className="text-sm text-[#6B5E56] mb-6 leading-relaxed">
              {copy.body}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#2C221E] text-white text-sm font-medium rounded-lg hover:bg-[#3D312B] transition-colors cursor-pointer"
            >
              {copy.reload}
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
