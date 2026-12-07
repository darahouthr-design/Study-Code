import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Cookie,
  Database,
  FileText,
  GitBranch,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { PublicHeader } from '../components/layout/PublicHeader';
import { Icon3D, type Icon3DVariant } from '../components/ui/Icon3D';
import { useLanguage } from '../contexts/LanguageContext';

interface PolicySection {
  id: string;
  title: string;
  icon: typeof ShieldCheck;
  variant: Icon3DVariant;
  summary: string;
  points: string[];
}

export function PrivacyPolicyPage() {
  const { lang, t } = useLanguage();
  const isKh = lang === 'kh';

  const sections: PolicySection[] = isKh
    ? [
        {
          id: 'data-collection',
          title: '១. ព័ត៌មានដែលយើងប្រមូល',
          icon: Database,
          variant: 'blue',
          summary:
            'យើងប្រមូលតែទិន្នន័យចាំបាច់បំផុតដើម្បីផ្តល់បរិយាកាសសិក្សាសរសេរកូដ និងរក្សាទុកគម្រោងរបស់អ្នកដោយសុវត្ថិភាព។',
          points: [
            'ព័ត៌មានគណនី៖ ឈ្មោះបង្ហាញ អាសយដ្ឋានអ៊ីមែល រូបតំណាងប្រវត្តិរូប និងស្ថានភាពផ្ទៀងផ្ទាត់អ៊ីមែលតាម Firebase Authentication។',
            'ទិន្នន័យការសិក្សា និងគម្រោង៖ វឌ្ឍនភាពមេរៀន ពិន្ទុ Quiz សមិទ្ធផល និងឯកសារកូដដែលអ្នកបង្កើតក្នុង VS Code Workspace (រក្សាទុកក្នុង Cloud Firestore)។',
            'ទិន្នន័យ GitHub Sync (ស្រេចចិត្ត)៖ ឈ្មោះគណនី GitHub និង Repository ដែលអ្នកជ្រើសរើសភ្ជាប់។ Token សម្ងាត់ត្រូវរក្សាទុកតែនៅក្នុង Server Session សុវត្ថិភាពប៉ុណ្ណោះ។',
            'ការកំណត់កម្មវិធី៖ ភាសាដែលបានជ្រើសរើស (EN/KH) ផ្ទៃពណ៌ (Light/Dark) និងការកំណត់ Monaco Editor។',
          ],
        },
        {
          id: 'how-we-use',
          title: '២. របៀបដែលយើងប្រើប្រាស់ព័ត៌មាន',
          icon: FileText,
          variant: 'emerald',
          summary:
            'ទិន្នន័យរបស់អ្នកត្រូវបានប្រើប្រាស់សម្រាប់ដំណើរការមុខងារសិក្សា និងការអភិវឌ្ឍកម្មវិធីតែប៉ុណ្ណោះ។',
          points: [
            'ផ្តល់ការចូលប្រើប្រាស់វគ្គសិក្សា មេរៀនអន្តរកម្ម និងការរក្សាទុកកូដឆ្លងឧបករណ៍ (Computer, Tablet, Mobile)។',
            'ដំណើរការកូដ Python, JavaScript, TypeScript, C, C++ និង PHP នៅក្នុង Sandbox ដាច់ដោយឡែក។',
            'ធ្វើសមកាលកម្ម (Push / Pull) ឯកសារគម្រោងជាមួយ GitHub Repository នៅពេលអ្នកបញ្ជាដោយផ្ទាល់។',
            'ការពារគណនី និងបង្ការការចូលប្រើដោយគ្មានការអនុញ្ញាតក្នុងតួនាទីសិស្ស និង Master Admin។',
          ],
        },
        {
          id: 'security-storage',
          title: '៣. សុវត្ថិភាព និងការរក្សាទុកទិន្នន័យ',
          icon: Lock,
          variant: 'violet',
          summary:
            'យើងអនុវត្តវិធានការសុវត្ថិភាពកម្រិតស្តង់ដារដើម្បីការពារឯកជនភាពទិន្នន័យសិស្ស និងកូដគម្រោង។',
          points: [
            'ការតភ្ជាប់ទាំងអស់ត្រូវបានអ៊ិនគ្រីបតាម HTTPS / TLS។',
            'Firestore Security Rules កំណត់សិទ្ធិដាច់ខាត៖ សិស្សម្នាក់ៗអាចមើល និងកែប្រែបានតែគម្រោង និងវឌ្ឍនភាពផ្ទាល់ខ្លួនប៉ុណ្ណោះ។',
            'យើងមិនលក់ មិនជួល និងមិនចែករំលែកព័ត៌មានផ្ទាល់ខ្លួនរបស់សិស្សទៅភាគីទីបីសម្រាប់ការផ្សាយពាណិជ្ជកម្មឡើយ។',
          ],
        },
        {
          id: 'third-party',
          title: '៤. សេវាកម្មភាគីទីបី និង Cookies',
          icon: Cookie,
          variant: 'amber',
          summary:
            'កម្មវិធីប្រើប្រាស់សេវាកម្មបច្ចេកទេសសំខាន់ៗ និងការផ្ទុកក្នុង Browser សម្រាប់តែដំណើរការប្រព័ន្ធប៉ុណ្ណោះ។',
          points: [
            'Google Firebase (Authentication & Cloud Firestore)៖ សម្រាប់ការចុះឈ្មោះ ចូលប្រើ និងរក្សាទុកទិន្នន័យសិក្សា។',
            'GitHub API៖ ដំណើរការតែនៅពេលអ្នកភ្ជាប់គណនី GitHub ដោយខ្លួនឯងដើម្បី Push/Pull កូដ។',
            'Cookies & LocalStorage៖ រក្សាទុកស្ថានភាពភាសា ផ្ទៃពណ៌ និង Session Token ដែលចាំបាច់សម្រាប់សុវត្ថិភាព។',
          ],
        },
        {
          id: 'user-rights',
          title: '៥. សិទ្ធិ និងការគ្រប់គ្រងរបស់អ្នកប្រើប្រាស់',
          icon: UserCheck,
          variant: 'cyan',
          summary:
            'អ្នកមានសិទ្ធិពេញលេញលើគណនី ទិន្នន័យ និងកូដគម្រោងរបស់អ្នកគ្រប់ពេលវេលា។',
          points: [
            'កែសម្រួលឈ្មោះ រូបភាព និងជីវប្រវត្តិផ្ទាល់ខ្លួននៅទំព័រ គណនីផ្ទាល់ខ្លួន (Profile)។',
            'ទាញយកកូដគម្រោងទាំងមូលជាឯកសារ ZIP ពីកម្មវិធី គម្រោងរបស់ខ្ញុំ ឬ VS Code Workspace។',
            'ផ្តាច់ការតភ្ជាប់គណនី GitHub និងលុប Session Token ចេញភ្លាមៗបានគ្រប់ពេល។',
            'ស្នើសុំលុបគណនី ឬសាកសួរអំពីទិន្នន័យផ្ទាល់ខ្លួនតាមរយៈអ៊ីមែលអ្នកគ្រប់គ្រងប្រព័ន្ធ។',
          ],
        },
        {
          id: 'contact',
          title: '៦. ទំនាក់ទំនង និងការធ្វើបច្ចុប្បន្នភាពគោលការណ៍',
          icon: Mail,
          variant: 'indigo',
          summary:
            'ប្រសិនបើអ្នកមានសំណួរអំពីគោលការណ៍ឯកជនភាពនេះ សូមទាក់ទងមកក្រុមគ្រប់គ្រងប្រព័ន្ធ។',
          points: [
            'អ្នកអភិវឌ្ឍន៍ និងអ្នកទទួលខុសត្រូវប្រព័ន្ធ (Developer & Data Controller)៖ ហួត ដារ៉ា (HOUT DARA)',
            'អ៊ីមែលទំនាក់ទំនងផ្លូវការ៖ otpcambodia@gmail.com',
            'យើងអាចកែលម្អគោលការណ៍ឯកជនភាពនេះនៅពេលមានមុខងារថ្មីៗ ដោយបង្ហាញកាលបរិច្ឆេទបច្ចុប្បន្នភាពចុងក្រោយនៅផ្នែកខាងលើនៃទំព័រនេះ។',
          ],
        },
      ]
    : [
        {
          id: 'data-collection',
          title: '1. Information We Collect',
          icon: Database,
          variant: 'blue',
          summary:
            'We collect only the minimum data needed to deliver interactive coding lessons, cloud workspaces, and verified accounts.',
          points: [
            'Account Information: Display name, email address, profile avatar, and verification status managed securely via Firebase Authentication.',
            'Learning & Workspace Content: Lesson progress, quiz scores, achievements, and multi-file source code stored in Cloud Firestore.',
            'Optional GitHub Sync Data: Your connected GitHub username and chosen repository metadata. Access tokens remain strictly in server-side memory/HTTP-only cookies.',
            'Preferences: Selected UI language (EN/KH), Light/Dark theme, and Monaco Editor configuration.',
          ],
        },
        {
          id: 'how-we-use',
          title: '2. How We Use Information',
          icon: FileText,
          variant: 'emerald',
          summary:
            'Your data is used strictly to operate and improve the educational IDE experience across desktop, tablet, and mobile devices.',
          points: [
            'Authenticate students and instructors securely across sessions and devices.',
            'Execute code snippets inside isolated Python, Node.js, TypeScript, C, C++, and PHP sandboxes.',
            'Synchronize project repositories with GitHub when explicitly triggered by your push/pull actions.',
            'Enforce role-based permissions separating Student learning workspaces from Master Admin controls.',
          ],
        },
        {
          id: 'security-storage',
          title: '3. Data Security & Storage',
          icon: Lock,
          variant: 'violet',
          summary:
            'Industry-standard encryption and strict access-control rules protect your personal records and source code.',
          points: [
            'All client-server traffic is encrypted over HTTPS / TLS.',
            'Cloud Firestore Security Rules strictly scope projects, progress, notifications, and private info to the authenticated owner UID.',
            'We never sell, rent, or monetize student personal information or private repository code to third-party advertisers.',
          ],
        },
        {
          id: 'third-party',
          title: '4. Third-Party Services & Cookies',
          icon: Cookie,
          variant: 'amber',
          summary:
            'Code Master Academy relies only on essential infrastructure providers and functional browser storage.',
          points: [
            'Google Firebase (Authentication & Cloud Firestore): Handles user identity and cloud persistence.',
            'GitHub REST API: Invoked solely when you explicitly connect your GitHub account to browse, push, or pull repositories.',
            'Essential Storage & Cookies: Stores language/theme preferences and HTTP-only session integrity cookies.',
          ],
        },
        {
          id: 'user-rights',
          title: '5. Your Rights & Data Controls',
          icon: UserCheck,
          variant: 'cyan',
          summary:
            'You retain full ownership and control of your learning data and source code at every stage.',
          points: [
            'Update your profile details, avatar, and password anytime from your Profile page.',
            'Export any project directly as a standard ZIP archive or sync it to your own GitHub repository.',
            'Disconnect your GitHub account at any time to clear server-held tokens immediately.',
            'Request account removal or privacy assistance by contacting the platform administrator.',
          ],
        },
        {
          id: 'contact',
          title: '6. Contact & Policy Updates',
          icon: Mail,
          variant: 'indigo',
          summary:
            'Questions regarding privacy, student safety, or security disclosures are handled directly by our administration team.',
          points: [
            'Platform Developer & Data Controller: HOUT DARA (ហួត ដារ៉ា)',
            'Official Privacy Contact: otpcambodia@gmail.com',
            'We update this Privacy Policy whenever new platform capabilities launch and display the latest effective date at the top of this document.',
          ],
        },
      ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC]">
      <PublicHeader />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Back Nav */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] hover:bg-slate-100 dark:hover:bg-[#1C2128] transition-all active:scale-95"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t('common.back')}
          </Link>
          <span className="text-xs font-mono text-slate-500 dark:text-[#8B949E]">
            {t('privacy.effectiveDate')}
          </span>
        </div>

        {/* Hero Banner with 3D Icon */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs"
        >
          <div className="flex items-start gap-4 sm:gap-5">
            <Icon3D icon={ShieldCheck} variant="emerald" size="xl" />
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wide text-emerald-600 dark:text-emerald-400">
                {t('privacy.eyebrow')}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F0F6FC]">
                {t('privacy.title')}
              </h1>
              <p className="text-sm text-slate-600 dark:text-[#8B949E] max-w-2xl leading-relaxed">
                {t('privacy.subtitle')}
              </p>
              <p className="text-xs text-slate-500 dark:text-[#8B949E] pt-1">
                {isKh
                  ? 'អ្នកអភិវឌ្ឍន៍ប្រព័ន្ធ និងអ្នកគ្រប់គ្រងទិន្នន័យ៖ ហួត ដារ៉ា (HOUT DARA)'
                  : 'Platform Developer & Data Controller: HOUT DARA (ហួត ដារ៉ា)'}
              </p>
            </div>
          </div>
          <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95 whitespace-nowrap"
            >
              <GitBranch className="w-3.5 h-3.5" />
              {t('nav.courses')}
            </Link>
          </div>
        </motion.section>

        {/* Quick Jump Index */}
        <nav
          aria-label="Privacy policy sections"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {sections.map((sec, idx) => (
            <motion.a
              key={sec.id}
              href={`#${sec.id}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] hover:border-blue-500/50 transition-colors"
            >
              <Icon3D icon={sec.icon} variant={sec.variant} size="xs" interactive={false} />
              <span className="text-xs font-semibold text-slate-800 dark:text-[#F0F6FC] truncate">
                {idx + 1}. {sec.title.replace(/^[0-9០-៩]+[.)]\s*/, '')}
              </span>
            </motion.a>
          ))}
        </nav>

        {/* Policy Sections */}
        <div className="space-y-5">
          {sections.map((sec, idx) => (
            <motion.section
              key={sec.id}
              id={sec.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.22, delay: Math.min(idx * 0.04, 0.2) }}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-5 sm:p-7 space-y-4 scroll-mt-20"
            >
              <div className="flex items-start gap-4">
                <Icon3D icon={sec.icon} variant={sec.variant} size="md" />
                <div className="space-y-1 min-w-0">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#F0F6FC]">
                    {sec.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-[#8B949E] leading-relaxed">
                    {sec.summary}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800/80">
                {sec.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.section>
          ))}
        </div>

        {/* Standard Developer & Data Controller Attribution */}
        <section
          aria-labelledby="developer-attribution-heading"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-5 sm:p-7 space-y-4"
        >
          <div className="flex items-start gap-4">
            <Icon3D icon={Code2} variant="blue" size="md" />
            <div className="space-y-1 min-w-0">
              <h2
                id="developer-attribution-heading"
                className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#F0F6FC]"
              >
                {isKh
                  ? 'ព័ត៌មានអ្នកអភិវឌ្ឍន៍ និងអភិបាលកិច្ចប្រព័ន្ធ'
                  : 'Developer & Platform Governance'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-[#8B949E] leading-relaxed">
                {isKh
                  ? 'ព័ត៌មានផ្លូវការសម្រាប់ការគ្រប់គ្រងប្រព័ន្ធ និងការការពារសិទ្ធិឯកជនភាពរបស់អ្នកប្រើប្រាស់។'
                  : 'Official maintainer and data governance details for Code Master Academy.'}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-200 dark:border-slate-800/80 text-sm">
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-500 dark:text-[#8B949E]">
                {isKh ? 'អ្នកអភិវឌ្ឍន៍ប្រព័ន្ធ (Developer)' : 'Lead Developer'}
              </dt>
              <dd className="font-semibold text-slate-900 dark:text-[#F0F6FC]">
                ហួត ដារ៉ា · HOUT DARA
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-500 dark:text-[#8B949E]">
                {isKh ? 'តួនាទីទទួលខុសត្រូវ' : 'Governance Role'}
              </dt>
              <dd className="text-slate-700 dark:text-slate-300">
                {isKh
                  ? 'ស្ថាបនិក និងអ្នកគ្រប់គ្រងទិន្នន័យ'
                  : 'System Architect & Data Controller'}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-500 dark:text-[#8B949E]">
                {isKh ? 'អ៊ីមែលទំនាក់ទំនង' : 'Official Contact'}
              </dt>
              <dd>
                <a
                  href="mailto:otpcambodia@gmail.com"
                  className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  otpcambodia@gmail.com
                </a>
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </div>
  );
}
