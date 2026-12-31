/* =========================================================
   논문 찾기 데이터
   - 서지 정보는 Crossref · Europe PMC · 학술지 페이지에서 대조했고,
     summary는 초록에 나온 결과만 한두 문장으로 옮겼다 (한계도 함께 적는다)
   - 새 논문은 배열에 객체 하나를 더 넣으면 된다. topics는 여러 개 가능
   - ko: 우리말 제목(해외 논문은 직접 옮긴 것), title: 해외 논문의 원제
   - keywords: 화면에는 안 보이지만 검색에 걸리는 말
   ========================================================= */
const PAPER_TOPICS = {
  firefighter: { label: '소방공무원', en: 'firefighters resilience' },
  mindbody: { label: '심신통합', en: 'mind-body intervention' },
  stress: { label: '스트레스와 번아웃', en: 'burnout mindfulness' },
  pain: { label: '통증과 우울', en: 'chronic pain depression' },
  routine: { label: '일상 루틴', en: 'habit formation health' },
  peer: { label: '현장 경험과 동료', en: 'first responders peer support' },
};

// 일상의 고민에서 출발해 관련 주제로 이어 주는 버튼
const PAPER_QUESTIONS = [
  { topic: 'routine', text: '강의를 듣고 나서도 집에서 이어 가려면?' },
  { topic: 'mindbody', text: '몸과 마음을 함께 돌보면 무엇이 달라질까?' },
  { topic: 'peer', text: '현장을 겪은 사람의 경험은 어떤 힘이 될까?' },
];

const doi = (id) => `https://doi.org/${id}`;

const PAPERS = [
  {
    ko: '자기경영 헬스케어 프로그램이 소방공무원의 회복탄력성에 미치는 영향', authors: '함명자 외', mine: true,
    journal: '운동재활·복지 3(2)', year: 2022, topics: ['firefighter', 'mindbody', 'routine'], url: 'https://kerd.co.kr/papers/600060',
    summary: '심신통합 자기경영 헬스케어 프로그램이 소방공무원의 자기조절력, 대인관계능력, 긍정성에 주는 변화를 살폈다.',
    keywords: '소방관 자기조절 헬스케어',
  },
  {
    ko: '심신통합 헬스 프로그램에 참여한 중년 여성의 내적 치유 경험에 관한 내러티브 탐구', authors: '정성훈, 강화명',
    journal: '지속가능경영융합 19(1)', year: 2026, topics: ['mindbody', 'routine'], url: doi('10.52251/jcsm.2026.19.1.4'),
    summary: '12회 프로그램에 참여한 50대 여성 한 사람을 다섯 차례 심층 면담했다. 억눌린 감정과 다시 만나고 자기 돌봄을 새롭게 인식해 가는 과정을 담았다.',
    keywords: '중년 여성 치유 경험 질적 연구 현상학 자기돌봄',
  },
  {
    ko: '통합심신치유의 통전적 패러다임 모델: Ken Wilber의 AQAL 모델을 넘어서', authors: '조효남, 안희영',
    journal: '예술심리치료연구 9(2)', year: 2013, topics: ['mindbody'], url: 'https://www.earticle.net/Article/A205822',
    summary: '몸과 마음의 치유를 하나의 틀로 묶어 설명하는 이론 연구. 통합심신치유의 개념을 정리하고 생활 속 실천 모델을 제시한다.',
    keywords: '심신통합 이론 패러다임',
  },
  {
    ko: '마음챙김 기반 신체-심리 운동 프로그램이 소방공무원의 외상 후 스트레스(PTSD) 증상 감소에 미치는 영향', authors: 'Yook Youngsook 외',
    journal: '한국스포츠심리학회지 29(4)', year: 2018, topics: ['firefighter', 'mindbody'], url: doi('10.14385/kssp.29.3.57'),
    summary: '소방공무원 24명 가운데 12명이 주 2회 몸과 마음을 함께 쓰는 운동을 했다. 참여하지 않은 집단보다 외상 후 스트레스 증상이 줄고 심리적 만족도가 높아졌다.',
    keywords: '소방관 외상 트라우마 명상 운동',
  },
  {
    ko: '마음빼기명상 기반 힐링프로그램이 소방공무원의 외상 후 스트레스장애 증상과 반추에 미치는 효과', authors: 'Kim JaeHwan, Lee Insoo, Yoo Yang Gyeong',
    journal: '한국화재소방학회논문지 33(5)', year: 2019, topics: ['firefighter', 'stress'], url: doi('10.7731/kifse.2019.33.5.118'),
    summary: '소방공무원 80명이 2박 3일 명상 프로그램에 참여했다. 외상 후 스트레스 증상이 줄었지만, 반추의 세부 항목에서는 효과가 고르지 않았다.',
    keywords: '소방관 PTSD 트라우마 명상 단기 집중',
  },
  {
    ko: '명상 기반 힐링프로그램이 소방공무원의 스트레스 수준, 스트레스 취약성 및 수면의 질에 미치는 효과', authors: 'Kim Mihan, Kim Hyeyoung, Lee Insoo',
    journal: '한국화재소방학회논문지 37(5)', year: 2023, topics: ['firefighter', 'stress'], url: doi('10.7731/kifse.18bb295a'),
    summary: '프로그램 뒤 스트레스 수준과 수면의 질이 좋아졌다. 스트레스 지각과 불안에서는 뚜렷한 변화가 없었다.',
    keywords: '소방관 명상 잠 불면',
  },
  {
    ko: '소방공무원 회복탄력성에 대한 연구: 직무스트레스와 직무소진, 직무만족 간 영향관계에서의 조절효과 분석', authors: '',
    journal: '한국콘텐츠학회논문지', year: 2021, topics: ['firefighter', 'stress'], url: 'https://koreascience.kr/article/JAKO202131541810403.page',
    summary: '직무스트레스가 소진과 만족으로 이어지는 길목에서 회복탄력성이 어떤 역할을 하는지 살피고, 회복탄력성 프로그램을 미리 적용하자고 제안한다.',
    keywords: '소방관 번아웃 직무 스트레스',
  },
  {
    ko: '경력 소방관의 정신건강과 수행능력을 높이는 심신 프로그램의 효과', title: 'Effectiveness of a Mind-Body Intervention at Improving Mental Health and Performance Among Career Firefighters',
    authors: 'Santos AC 외', journal: 'Int. J. Environ. Res. Public Health', year: 2025, topics: ['firefighter', 'mindbody'], url: doi('10.3390/ijerph22081227'), open: true,
    summary: '소방관 30명이 12주 동안 체력 훈련과 회복탄력성 훈련을 함께 받았다. 외상 후 스트레스 증상, 회복탄력성, 모의 임무 수행에서 변화가 나타났다. 비교 집단은 없었다.',
    keywords: '소방공무원 운동 PTSD 트라우마',
  },
  {
    ko: '회복탄력성은 훈련할 수 있는가? 소방관 대상 마음챙김과 이완 훈련 비교', title: 'Is resilience trainable? An initial study comparing mindfulness and relaxation training in firefighters',
    authors: 'Denkova E 외', journal: 'Psychiatry Research', year: 2020, topics: ['firefighter', 'routine'], url: doi('10.1016/j.psychres.2020.112794'),
    summary: '소방관 121명을 비교했다. 4주 교육에 날마다 10~15분 스스로 연습을 더한 마음챙김 집단에서 회복탄력성이 가장 크게 높아졌다.',
    keywords: '소방공무원 명상 실천 습관 매일',
  },
  {
    ko: '회복탄력성은 소방관의 외상 사건이 PTSD 증상으로 이어지는 것을 완충한다', title: 'Resilience buffers the impact of traumatic events on the development of PTSD symptoms in firefighters',
    authors: 'Lee JS, Ahn YS 외', journal: 'Journal of Affective Disorders', year: 2014, topics: ['firefighter'], url: doi('10.1016/j.jad.2014.02.031'),
    summary: '한국 소방관 552명을 조사했다. 같은 수준의 외상을 겪어도 회복탄력성이 높은 사람은 외상 후 스트레스 증상의 영향을 덜 받았다.',
    keywords: '소방공무원 한국 트라우마',
  },
  {
    ko: '한국 소방관의 번아웃이 외상 후 스트레스 증상에 미치는 영향', title: 'Effect of Burnout on Post-traumatic Stress Disorder Symptoms Among Firefighters in Korea (FRESH)',
    authors: 'Kim W, Bae M, Chang SJ 외', journal: 'J. Preventive Medicine & Public Health', year: 2019, topics: ['firefighter', 'stress'], url: doi('10.3961/jpmph.19.116'), open: true,
    summary: '소방관 535명을 분석했다. 직무 부담이 클수록 번아웃이 심했고, 번아웃은 외상 후 스트레스 위험과 관련이 있었다.',
    keywords: '소방공무원 소진 PTSD 트라우마',
  },
  {
    ko: '한국 소방관의 교대근무 형태와 수면장애의 관계', title: 'The relationship between the pattern of shift work and sleep disturbances in Korean firefighters',
    authors: 'Jang TW, Jeong KS 외', journal: 'Int. Arch. Occup. Environ. Health', year: 2020, topics: ['firefighter'], url: doi('10.1007/s00420-019-01496-3'), open: true,
    summary: '한국 소방관 9,738명을 분석했다. 교대근무의 형태보다 잦은 긴급 출동과 비번 날 근무가 불면과 관련이 있었다.',
    keywords: '소방공무원 잠 불면 교대 근무',
  },
  {
    ko: '도시 소방관의 마음챙김은 더 적은 PTSD·우울·신체 증상과 관련이 있다', title: 'Mindfulness is associated with fewer PTSD symptoms, depressive symptoms, physical symptoms, and alcohol problems in urban firefighters',
    authors: 'Smith BW 외', journal: 'J. Consulting & Clinical Psychology', year: 2011, topics: ['firefighter', 'peer'], url: doi('10.1037/a0025189'),
    summary: '마음챙김 수준이 높은 소방관일수록 외상 후 스트레스, 우울, 신체 증상, 음주 문제가 적었다. 주변의 지지도 낮은 우울과 관련이 있었다.',
    keywords: '소방공무원 명상 사회적 지지 트라우마',
  },
  {
    ko: '현장 대응 인력의 마음챙김 훈련에서 회복탄력성의 역할', title: 'Role of Resilience in Mindfulness Training for First Responders',
    authors: 'Kaplan JB 외', journal: 'Mindfulness', year: 2017, topics: ['firefighter', 'stress'], url: doi('10.1007/s12671-017-0713-2'),
    summary: '경찰과 소방관 자료를 분석했다. 마음챙김이 번아웃을 낮추는 관계의 일부를 회복탄력성의 변화가 설명했다.',
    keywords: '소방공무원 경찰 소진 명상',
  },
  {
    ko: '소방관·구급대원의 위기 스트레스 관리 동료 지원에 대한 인식과 효과', title: 'Assessing the Perceptions and Impact of Critical Incident Stress Management Peer Support among Firefighters and Paramedics in Canada',
    authors: 'Price JAB 외', journal: 'Int. J. Environ. Res. Public Health', year: 2022, topics: ['peer', 'firefighter'], url: doi('10.3390/ijerph19094976'), open: true,
    summary: '같은 일을 겪은 동료의 지원을 받은 참여자들은 대처 기술 같은 쓸모 있는 도구를 얻었다고 여겼다. 정신건강 면의 이점은 일부에서 나타났다.',
    keywords: '소방공무원 롤모델 동료 상담 경험 멘토',
  },
  {
    ko: '현장 대응 인력과 배우자를 위한 온라인 신체활동 프로그램', title: 'A Mental Health-Informed Physical Activity Intervention for First Responders and Their Partners Delivered Using Facebook',
    authors: 'McKeon G 외', journal: 'JMIR Formative Research', year: 2021, topics: ['peer', 'routine', 'mindbody'], url: doi('10.2196/23432'), open: true,
    summary: '현장 대응 인력 12명과 그 동반자 12명이 온라인에서 함께 움직였다. 삶의 질과 걷기 시간이 늘고 우울·불안·스트레스 점수가 낮아졌다. 소규모 예비 연구다.',
    keywords: '소방관 가족 걷기 운동 집에서 실천 롤모델',
  },
  {
    ko: '운동 피질 속 신체-인지 행동 네트워크(SCAN)의 발견', title: 'A somato-cognitive action network alternates with effector regions in motor cortex',
    authors: 'Gordon EM 외', journal: 'Nature 617(7960)', year: 2023, topics: ['mindbody'], url: doi('10.1038/s41586-023-05964-2'), open: true,
    summary: '움직임을 맡는 뇌 영역 사이사이에, 각성과 통증 등에 관여하는 네트워크와 강하게 연결된 영역이 있음을 뇌 영상으로 보여 주었다.',
    keywords: '뇌과학 자율신경 몸과 마음 연결 신경',
  },
  {
    ko: '마음챙김 명상과 면역 체계: 무작위 대조 연구의 체계적 고찰', title: 'Mindfulness meditation and the immune system: a systematic review of randomized controlled trials',
    authors: 'Black DS, Slavich GM', journal: 'Ann. N.Y. Acad. Sci. 1373(1)', year: 2016, topics: ['mindbody', 'stress'], url: doi('10.1111/nyas.12998'),
    summary: '명상이 염증 지표와 세포 면역에 영향을 줄 가능성을 정리했다. 저자들은 아직 잠정적인 결과이며 반복 연구가 필요하다고 밝힌다.',
    keywords: '염증 CRP 면역력 예방',
  },
  {
    ko: '명상과 스트레스의 생리 지표: 체계적 고찰과 메타분석', title: 'Mindfulness mediates the physiological markers of stress: Systematic review and meta-analysis',
    authors: 'Pascoe MC 외', journal: 'J. Psychiatric Research 95', year: 2017, topics: ['stress', 'mindbody'], url: doi('10.1016/j.jpsychires.2017.08.004'),
    summary: '연구 45편을 종합했다. 명상은 코르티솔, 혈압, 심박수, C-반응성 단백질 같은 스트레스의 생리 지표를 낮추는 것으로 나타났다.',
    keywords: '스트레스 호르몬 자율신경 마음챙김 염증',
  },
  {
    ko: '섬유근육통 환자를 위한 마음챙김·수용 기반 프로그램: 체계적 고찰과 메타분석', title: 'Mindfulness- and acceptance-based interventions for patients with fibromyalgia',
    authors: 'Haugmark T 외', journal: 'PLOS ONE 14(9)', year: 2019, topics: ['pain', 'mindbody'], url: doi('10.1371/journal.pone.0221897'), open: true,
    summary: '통증, 우울, 불안이 함께 나아지는 작거나 중간 정도의 효과가 나타났다. 연구 수가 적고 결과가 엇갈려 확실성은 낮다.',
    keywords: '만성통증 명상 회복',
  },
  {
    ko: '명상은 세포 노화를 늦출 수 있을까? 인지적 스트레스와 마음챙김, 텔로미어', title: 'Can meditation slow rate of cellular aging? Cognitive stress, mindfulness, and telomeres',
    authors: 'Epel E, Blackburn E 외', journal: 'Ann. N.Y. Acad. Sci. 1172(1)', year: 2009, topics: ['mindbody', 'stress'], url: doi('10.1111/j.1749-6632.2009.04414.x'),
    summary: '명상이 스트레스를 줄여 텔로미어 유지에 도움이 될 수 있다는 가설을 제안한 논문이다.',
    keywords: '노화 유전자 블랙번 노벨상',
  },
  {
    ko: '만성통증 성인의 우울과 불안 유병률: 체계적 고찰과 메타분석', title: 'Prevalence of Depression and Anxiety Among Adults With Chronic Pain',
    authors: 'Aaron RV 외', journal: 'JAMA Network Open', year: 2025, topics: ['pain'], url: doi('10.1001/jamanetworkopen.2025.0268'), open: true,
    summary: '만성통증이 있는 성인의 약 40%가 임상적으로 의미 있는 우울과 불안을 겪고 있었다. 여성과 젊은 층에서 더 많았다.',
    keywords: '몸과 마음 아픔 동반',
  },
  {
    ko: '운동이 우울증에 미치는 효과: 체계적 고찰과 네트워크 메타분석', title: 'Effect of exercise for depression: systematic review and network meta-analysis of randomised controlled trials',
    authors: 'Noetel M 외', journal: 'BMJ', year: 2024, topics: ['pain', 'mindbody'], url: doi('10.1136/bmj-2023-075847'), open: true,
    summary: '걷기나 달리기, 요가, 근력 운동이 우울을 줄이는 데 효과적이었다. 요가와 근력 운동은 참여자가 무리 없이 따라 했다. 다만 근거의 확실성은 낮은 편이다.',
    keywords: '걷기 요가 근력 몸과 마음',
  },
  {
    ko: '태극권·요가가 심박변이도와 스트레스에 미치는 효과: 체계적 고찰과 메타분석', title: 'Effects of Mind–Body Exercises (Tai Chi/Yoga) on Heart Rate Variability Parameters and Perceived Stress',
    authors: 'Zou L 외', journal: 'J. Clinical Medicine 7(11)', year: 2018, topics: ['mindbody', 'stress'], url: doi('10.3390/jcm7110404'), open: true,
    summary: '무작위 대조 연구 17편을 종합했다. 몸과 마음을 함께 쓰는 운동이 자율신경 균형을 보여 주는 심박변이도에 도움이 되었다.',
    keywords: '자율신경 HRV 심박변이도 운동',
  },
  {
    ko: '외상에 노출된 사람들의 PTSD 예방을 위한 심신 운동: 체계적 고찰과 메타분석', title: 'Mind-body exercise interventions for prevention of post-traumatic stress disorder in trauma-exposed populations',
    authors: 'Tan L 외', journal: 'BMJ Open', year: 2023, topics: ['mindbody', 'firefighter'], url: doi('10.1136/bmjopen-2022-064758'), open: true,
    summary: '연구 6편을 모아 예방 효과를 살폈다. 작은 효과가 보였지만 통계적으로 뚜렷하지는 않아, 더 많은 연구가 필요한 분야다.',
    keywords: '예방 트라우마 요가 고위험 직군',
  },
  {
    ko: '호흡 훈련이 스트레스와 정신건강에 미치는 효과: 무작위 대조 연구 메타분석', title: 'Effect of breathwork on stress and mental health: A meta-analysis of randomised-controlled trials',
    authors: 'Fincham GW 외', journal: 'Scientific Reports', year: 2023, topics: ['routine', 'stress'], url: doi('10.1038/s41598-022-27247-y'), open: true,
    summary: '호흡 훈련을 한 사람들은 하지 않은 사람들보다 스트레스, 불안, 우울이 낮았다. 효과 크기는 작거나 중간 정도였다.',
    keywords: '호흡법 숨 실천 매일',
  },
  {
    ko: '습관이 자리 잡는 데 걸리는 시간: 건강 행동 습관의 체계적 고찰과 메타분석', title: 'Time to Form a Habit: A Systematic Review and Meta-Analysis of Health Behaviour Habit Formation and Its Determinants',
    authors: 'Singh B 외', journal: 'Healthcare', year: 2024, topics: ['routine'], url: doi('10.3390/healthcare12232488'), open: true,
    summary: '건강 습관은 두 달쯤이면 자리 잡기 시작하지만 사람마다 차이가 컸다. 아침에 하는 습관과 스스로 고른 습관이 더 단단했다.',
    keywords: '습관화 실천 1회성 교육 지속',
  },
  {
    ko: '의사의 번아웃과 스트레스를 줄이는 마음챙김 프로그램: 체계적 고찰과 메타분석', title: 'Mindfulness-Based Interventions to Reduce Burnout and Stress in Physicians',
    authors: 'Fendel JC 외', journal: 'Academic Medicine', year: 2021, topics: ['stress'], url: doi('10.1097/acm.0000000000003936'),
    summary: '연구 25편, 의사 925명의 결과를 종합했다. 번아웃은 조금, 스트레스는 중간 정도로 줄었고 평균 5개월 뒤에도 유지되었다.',
    keywords: '직장인 소진 명상 지속',
  },
];
