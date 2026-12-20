import { createI18n } from "vue-i18n";
import { watch } from "vue";
import loginEn from '../locales/en/login'
import loginFr from '../locales/fr/login'
import forgotPasswordEn from '../locales/en/forgotPassword'
import forgotPasswordFr from '../locales/fr/forgotPassword'
import resetPasswordEn from "../locales/en/resetPassword";
import resetPasswordFr from "../locales/fr/resetPassword";
import dashboardEn from "../locales/en/dashboard";
import dashboardFr from "../locales/fr/dashboard";
import sidebarsEn from "../locales/en/sidebars"
import sidebarsFr from "../locales/fr/sidebars"
import tablesEn from "../locales/en/tables"
import tablesFr from "../locales/fr/tables"
import detailPagesEn from "../locales/en/detailPages";
import detailPagesFr from "../locales/fr/detailPages";
import memberLoansEn from "../locales/en/memberLoans";
import memberLoansFr from "../locales/fr/memberLoans";
import modalsEn from "../locales/en/modals";
import modalsFr from "../locales/fr/modals";
import formsEn from "../locales/en/forms"
import formsFr from "../locales/fr/forms"
import announcementsFr from "../locales/fr/announcements";
import announcementsEn from "../locales/en/announcements";

// detect browser language
const savedLocale = localStorage.getItem('locale')
const userLang = navigator.language
const defaultLocale = userLang.split("-")[0]

// only only supported languages and fallback to English
const supportedLocales = ['en', 'fr']
const locale = supportedLocales.includes(savedLocale)
  ? savedLocale
  : supportedLocales.includes(defaultLocale)
  ? defaultLocale
  : "en";


const i18n = createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'en',
    messages: {
        en: {
            login: loginEn,
            forgotPassword: forgotPasswordEn,
            resetPassword: resetPasswordEn,
            dashboard: dashboardEn,
            sidebar: sidebarsEn,
            tables: tablesEn,
            detailPages: detailPagesEn,
            memberLoans: memberLoansEn,
            modals: modalsEn,
            forms: formsEn,
            announcements: announcementsEn
        },
        fr:{
            login: loginFr,
            forgotPassword: forgotPasswordFr,
            resetPassword: resetPasswordFr,
            dashboard: dashboardFr,
            sidebar: sidebarsFr,
            tables: tablesFr,
            detailPages: detailPagesFr,
            memberLoans: memberLoansFr,
            modals: modalsFr,
            forms: formsFr,
            announcements: announcementsFr
        }
    }
})

// watch for locale changes and save to localStorage
watch(i18n.global.locale, (newLocale) => {
    localStorage.setItem('locale', newLocale)
})

export default i18n