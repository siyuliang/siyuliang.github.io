// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-presentations",
          title: "presentations",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/presentations/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "You access the cv by clicking the icon on the right →",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "dropdown-blog",
              title: "blog",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/blog/";
              },
            },{id: "news-i-defended-my-general-examination-i-m-a-phd-candidate-now",
          title: 'I defended my General Examination. I’m a PhD Candidate now!',
          description: "",
          section: "News",},{id: "news-presented-my-work-on-the-acoustics-of-performed-sexual-orientation-in-thai-at-nwav-ap-8-in-singapore-it-was-a-lot-of-fun",
          title: 'Presented my work on the acoustics of performed sexual orientation in Thai at...',
          description: "",
          section: "News",},{id: "news-1-paper-accepted-to-emnlp-2025-main-see-you-in-suzhou",
          title: '1 paper accepted to EMNLP 2025 (main). See you in Suzhou!',
          description: "",
          section: "News",},{id: "news-i-will-be-visiting-the-altae-lab-at-université-paris-cité-from-november-to-december-2025-feel-free-to-reach-out",
          title: 'I will be visiting the ALTAE lab at Université Paris Cité from November...',
          description: "",
          section: "News",},{id: "news-our-paper-on-sub-token-level-disparity-in-multilingual-speech-recognition-models-was-awarded-an-sac-highlight-at-emnlp-2025",
          title: '🧨 Our paper on sub-token level disparity in multilingual speech recognition models was...',
          description: "",
          section: "News",},{id: "news-2-workshop-papers-on-automatic-igt-for-jungar-tuvan-and-tonogenesis-in-tibetan-accepted-to-fieldmatters-and-lchange-at-eacl-2026",
          title: '2 workshop papers (on automatic IGT for Jungar Tuvan and tonogenesis in Tibetan)...',
          description: "",
          section: "News",},{id: "news-2-papers-on-sociophonetic-analysis-of-asr-bias-and-tokenization-in-multilingual-asr-accepted-to-lrec-2026",
          title: '2 papers (on sociophonetic analysis of ASR bias and tokenization in multilingual ASR)...',
          description: "",
          section: "News",},{id: "news-1-paper-on-the-emotional-impact-of-asr-bias-accepted-to-facct-2026",
          title: '1 paper on the emotional impact of ASR bias accepted to FAccT 2026....',
          description: "",
          section: "News",},{id: "news-i-will-join-the-department-of-linguistics-at-rice-university-as-an-assistant-professor-in-fall-2026",
          title: 'I will join the Department of Linguistics at Rice University as an Assistant...',
          description: "",
          section: "News",},{id: "news-i-will-be-presenting-a-paper-on-asr-for-panãra-at-computel-9-co-located-with-acl-2026-in-san-diego-thanks-for-generous-travel-support-from-google-through-the-workshop-organizers",
          title: 'I will be presenting a paper on ASR for Panãra at ComputEL-9, co-located...',
          description: "",
          section: "News",},{id: "news-defended-my-dissertation-titled-toward-equitable-speech-recognition-linguistic-structure-representation-and-fairness-in-automatic-speech-recognition",
          title: 'Defended my dissertation titled Toward Equitable Speech Recognition: Linguistic Structure Representation, and Fairness...',
          description: "",
          section: "News",},{id: "news-i-am-co-organizing-the-user-plural-a-workshop-on-heterogeneity-and-interaction-in-user-simulation-at-coling-2027-in-macau-direct-submissions-are-due-january-20-2027",
          title: 'I am co-organizing The User, Plural, a workshop on heterogeneity and interaction in...',
          description: "",
          section: "News",},{id: "news-i-am-co-organizing-voices-of-the-americas-a-special-session-on-speech-science-and-technology-for-indigenous-and-low-resource-languages-at-interspeech-2027-in-são-paulo-papers-are-due-february-9-2027",
          title: 'I am co-organizing Voices of the Americas, a special session on speech science...',
          description: "",
          section: "News",},{id: "news-1-paper-auditing-audio-visual-integration-in-omni-modal-models-accepted-to-iclr-2027-see-you-in-san-francisco",
          title: '1 paper Auditing Audio–Visual Integration in Omni-Modal Models, accepted to ICLR 2027. See...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6C%69%61%6E%67%73%79 %61%74 %75%77.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/siyuliang", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/siyu-liang-98599312a", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=h-IRrJMggasC", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
