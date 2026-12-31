'use strict';
const TOOLS=[
{id:"analysis-identity",icon:"✦",cost:25,ar:["التحليل والهوية","نحدد مجالك واسم البراند وألوانه من أول خطوة."],en:["Analysis & identity","Niche, brand name and matching colours from step one."]},
{id:"landing-content",icon:"▣",cost:30,ar:["محتوى صفحة الهبوط","كلام صفحة يخلي الزائر يطلب منك."],en:["Landing page content","Copy that turns visitors into customers."]},
{id:"product-source",icon:"◐",cost:20,ar:["أفكار المنتجات","أفكار منتجات الناس تشتريها فعلًا."],en:["Product ideas","Sellable product ideas and your own version."]},
{id:"profit-calculator",icon:"%",cost:10,ar:["حاسبة الأرباح","اعرف تكلفتك وسعرك وربحك بالأرقام."],en:["Profit calculator","See your costs, price and profit clearly."]},
{id:"social-media",icon:"✎",cost:10,ar:["محتوى السوشيال ميديا","محتوى سوشيال ميديا جاهز للنشر."],en:["Social media content","Scripts, captions, reels and rewrites."]},
{id:"marketing-plan",icon:"◎",cost:35,ar:["خطة التسويق","خطة تسويق واضحة تمشي عليها خطوة خطوة."],en:["Marketing plan","A complete campaign plan for your business."]},
{id:"ad-creative",icon:"➤",cost:25,ar:["أفكار الإعلانات","أفكار إعلان تقدر تنفذها على طول."],en:["Ad ideas","Practical ad concepts you can run."]},
{id:"ai-assistant",icon:"✧",cost:5,ar:["المساعد الذكي","اسأل أي سؤال في شغلك وخد إجابة سريعة."],en:["AI assistant","Ask and get quick answers for your work."]},
{id:"legal-pages",icon:"§",cost:0,ar:["الصفحات القانونية","صفحات الشروط والخصوصية جاهزة لموقعك."],en:["Legal pages","Ready policy and terms templates."]},
{id:"brand-naming",icon:"✦",cost:25,ar:["ابتكار اسم البراند","أسماء حلوة وسهلة على الناس تفتكرها."],en:["Brand naming studio","Distinctive, memorable brand names."]},
{id:"visual-identity",icon:"◐",cost:35,ar:["الهوية البصرية","ألوان وخطوط تليق على براندك وتثبت في دماغ الناس."],en:["Visual identity","Matching colours, fonts and identity direction."]},
{id:"deep-analysis",icon:"⬢",cost:50,ar:["تحليل السوق والمنافسين","نشوف السوق والمنافسين والفرص اللي قدامك."],en:["Deep strategic analysis","Deep market, competitor and opportunity analysis."]},
{id:"website-construction",icon:"▦",cost:50,ar:["بناء وتجهيز الموقع","نرتب صفحات موقعك أو متجرك خطوة خطوة."],en:["Website setup & build plan","Step-by-step pages and settings plan for your site or store."]},
{id:"social-integration",icon:"⇄",cost:10,ar:["ربط السوشيال ميديا","نربط حساباتك بمتجرك عشان الإعلانات تشتغل صح."],en:["Social media integration","Plan to connect your accounts and tracking pixel to your store."]},
{id:"email-marketing",icon:"✉",cost:25,ar:["التسويق عبر الإيميل","إيميلات ترحب بالعميل وتفكره يكمل طلبه."],en:["Email marketing","Welcome, sales and abandoned-cart email sequences."]},
{id:"build-my-version",icon:"⧉",cost:10,ar:["نسختك من منتج ناجح","خد فكرة منتج شغال واعملها بطريقتك وباسمك."],en:["Build my version","Turn a proven product into your own distinctive version."]},
{id:"daily-funnel",icon:"↗",cost:10,ar:["حساب مبيعاتك اليومية","اعرف محتاج كام زيارة وطلب كل يوم عشان توصل لهدفك."],en:["Daily funnel engine","Work out the visits and orders you need daily."]},
{id:"monthly-goal-planner",icon:"◷",cost:10,ar:["مخطط الأهداف الشهرية","هدف الشهر متقسم مهام كل أسبوع."],en:["Monthly goal planner","A month plan with numbers and weekly tasks."]},
{id:"script-writer",icon:"▶",cost:15,ar:["كاتب السكريبت","كلام فيديو قصير جاهز تقوله قدام الكاميرا."],en:["Script writer","Short video script ready to film."]},
{id:"caption-generator",icon:"✎",cost:10,ar:["كاتب الكابشن","كابشن جاهز تنشره على طول."],en:["Caption generator","Ready-to-post captions with hashtags."]},
{id:"reels-studio",icon:"▷",cost:20,ar:["استوديو الريلز","أفكار ريلز تجيب مشاهدات وتنفيذها سهل."],en:["Reels studio","Reels ideas with hooks and quick execution."]},
{id:"content-rewriter",icon:"⟳",cost:10,ar:["إعادة صياغة المحتوى","نفس كلامك بس بصياغة أحلى وأوضح."],en:["Content rewriter","Stronger versions of the same text."]},
{id:"qa-generator",icon:"?",cost:10,ar:["توليد الأسئلة والأجوبة","الأسئلة اللي عملائك هيسألوها وإجاباتها جاهزة."],en:["Q&A generator","Expected customer questions with answers."]},
{id:"idea-lab",icon:"✧",cost:15,ar:["مختبر الأفكار","أفكار محتوى وعروض جديدة على قد مجالك."],en:["Idea lab","Fresh content and offer ideas for your field."]},
{id:"trends-tracker",icon:"↟",cost:15,ar:["متتبع التريندات","تريندات تنفع مجالك وازاي تستخدمها."],en:["Trends tracker","Trend angles that fit your field and how to use them."]},
{id:"campaign-launch",icon:"➤",cost:30,ar:["إطلاق الحملة","حملة إعلانية مترتبة وجاهزة تطلع."],en:["Campaign launch","Ad campaign structure ready to launch and monitor."]},
{id:"tracking-analytics",icon:"⌁",cost:20,ar:["التسويق والتتبع","نقرأ أرقام حملاتك ونعرف ايه اللي شغال."],en:["Marketing & tracking","Pixel, events and reading your campaign numbers."]},
{id:"external-tools",icon:"⚙",cost:0,ar:["أدوات خارجية مساعدة","أدوات بره المنصة تنفعك وعلى قد ميزانيتك."],en:["External helper tools","External tool recommendations for your work and budget."]},
{id:"chatbot-setup",icon:"◍",cost:25,ar:["إعداد الشات بوت","ردود جاهزة لأسئلة عملائك على طول."],en:["Chatbot setup","Automated reply flows for customer questions and orders."]},
{id:"content-calendar",icon:"▤",cost:20,ar:["تقويم المحتوى","محتوى شهر كامل مترتب بالمواعيد."],en:["Content calendar","A full month of content with dates and types."]},
{id:"offer-builder",icon:"★",cost:20,ar:["باني العروض","عرض يخلي العميل يحس إنه كسبان."],en:["Offer builder","A strong offer with price, bundle and guarantee."]},
{id:"booking-page-content",icon:"▣",cost:20,ar:["محتوى صفحة الحجز","كلام صفحة حجز يطمن العميل ويخليه يحجز."],en:["Booking page content","Booking and review page copy that builds trust."]},
{id:"review-replies",icon:"♡",cost:10,ar:["الرد على التقييمات","ردود هادية ومحترفة على أي تقييم."],en:["Review replies","Professional replies to good and tough reviews."]},
{id:"competitor-analysis",icon:"◎",cost:30,ar:["تحليل المنافسين","نشوف منافسيك بيعملوا ايه وانت تتميز ازاي."],en:["Competitor analysis","Read your competitors and find your edge."]}];
const PLANS=[
{id:'starter',price:350,credits:20,ar:'البداية',en:'Starter'},
{id:'pro',price:750,credits:20,ar:'النمو',en:'Growth'},
{id:'growth',price:1500,credits:20,ar:'المحترفين',en:'Scale Pro'}];
const T={
ar:{tag:'أدوات ذكاء اصطناعي للأعمال',home:'الرئيسية',tools:'الأدوات',video:'الفيديو',plans:'الباقات',start:'ابدأ مجانًا',lang:'الإنجليزية',dark:'الداكن',light:'الفاتح',account:'حسابي',dash:'لوحة المشترك',login:'تسجيل الدخول',register:'إنشاء حساب',credits:'نقطة',pts:'نقاط',left:'النقاط المتبقية',of:'من',choose:'اختار الباقة',per:'/ شهر',egp:'جنيه',agree:'حسب الاتفاق',demo:'معاينة للتجربة',back:'رجوع',generate:'طلّع النتيجة',project:'اسم المشروع',desc:'وصف قصير للمشروع',tone:'النبرة',friendly:'ودودة',pro:'احترافية',bold:'جريئة',resultDemo:'دي نتيجة تجريبية',deducted:'اتخصم من رصيدك',balanceNow:'رصيدك دلوقتي',noCredits:'نقطك مش كفاية، رقّي باقتك أو جدد الاشتراك',fill:'املأ اسم المشروع الأول',toolVideos:'فيديوهات شرح الأداة',history:'آخر الاستخدامات',noHistory:'لسه ما استخدمتش أدوات',openTools:'افتح الأدوات',upgrade:'رقّي باقتك',currentPlan:'باقتك الحالية',noPlan:'لسه ما اخترتش باقة',pending:'قيد مراجعة الدفع — تفعيل مؤقت',active:'مفعلة',name:'الاسم',email:'البريد الإلكتروني',pass:'كلمة السر',create:'إنشاء الحساب',haveAcc:'عندك حساب؟ سجل دخول',noAcc:'ما عندكش حساب؟ إنشاء حساب',welcome:'أهلًا بيك',trial:'تجربة مجانية محدودة',payTitle:'إتمام الاشتراك',payNote:'حوّل بفودافون كاش أو إنستاباي، وارفع صورة الإيصال هنا. أرقام الدفع بتظهر في النسخة النهائية.',sender:'رقم المحفظة اللي حولت منها',receipt:'صورة إيصال التحويل',sendReceipt:'إرسال الإيصال',tempOk:'تم استلام الإيصال واتفعّل حسابك مؤقتًا بنقاط محدودة لحد مراجعة الدفع',needReceipt:'ارفع صورة الإيصال واكتب رقم المحفظة',goDash:'روح لوحة المشترك',reset:'تصفير التجربة',logout:'تسجيل الخروج',renew:'تجديد الاشتراك',admin:'لوحة الأدمن',adminEntry:'دخول الإدارة',adminLoginNote:'الدخول ده لصاحبة المنصة بس.',adminLoginDemo:'أول مرة؟ اختاري اسم مستخدم وكلمة سر، وبعد كده الدخول بيهم بس.',adminEnter:'دخول',adminErr:'اكتبي اسم المستخدم وكلمة السر',payments:'مراجعة الدفعات',approve:'موافقة',reject:'رفض',approved:'تمت الموافقة وتفعيل الاشتراك كامل',rejected:'اترفض الدفع واتلغى التفعيل المؤقت',noPayments:'مفيش دفعات مستنية مراجعة',manageVideos:'إدارة الفيديوهات',addVideo:'إضافة فيديو',vTitle:'عنوان الفيديو',vUrl:'رابط يوتيوب أو فيميو',vTool:'الأداة',mainVideo:'الفيديو الرئيسي',del:'حذف',apiSet:'إعدادات الذكاء الاصطناعي',apiKey:'مفتاح الربط',apiModel:'الموديل',testSave:'حفظ المفتاح',apiOk:'اتحفظ المفتاح وبيظهر مخفي، والتجربة الحقيقية بتحصل على الاستضافة',about:'عن المنصة',quick:'روابط سريعة',follow:'تابعنا',rights:'كل الحقوق محفوظة',aboutTxt:'منصة أدوات ذكاء اصطناعي لبناء البراندات: من فكرة لبراند ناجح.',faq:'الأسئلة الشائعة',watch:'شاهد كيف تعمل المنصة',toolsTitle:'أدوات جاهزة لشغلك اليومي',plansTitle:'الباقات',heroA:'ابنِ مشروعك وسوّقه',heroB:'بأدوات ذكاء اصطناعي جاهزة',lead:'كل اللي مشروعك محتاجه في مكان واحد: اسم وهوية ومحتوى وإعلانات وخطة تسويق، بالعربي وببساطة.',seePlans:'شوف الباقات',startTrial:'ابدأ التجربة المجانية',tutorials:'فيديوهات الشرح',allTools:'كل الأدوات',useTool:'استخدم الأداة',regTitle:'ابدأ تجربتك المجانية',loginTitle:'أهلًا بعودتك',accTitle:'حسابي',adminNote:'من هنا تديري المنصة كلها.',planCredits:'نقاط الباقة',status:'الحالة',customer:'العميل',amount:'المبلغ'},
en:{tag:'AI tools for small businesses',home:'Home',tools:'Tools',video:'Video',plans:'Plans',start:'Start free',lang:'Arabic',dark:'Dark',light:'Light',account:'Account',dash:'Dashboard',login:'Log in',register:'Create account',credits:'credits',pts:'credits',left:'Credits left',of:'of',choose:'Choose plan',per:'/ month',egp:'EGP',agree:'By agreement',demo:'Interactive demo preview — every button works, data stays on your device',back:'Back',generate:'Generate result',project:'Project name',desc:'Short project description',tone:'Tone',friendly:'Friendly',pro:'Professional',bold:'Bold',resultDemo:'Demo result for preview only',deducted:'Deducted from your balance',balanceNow:'Your balance now',noCredits:'Not enough credits — upgrade or renew your plan',fill:'Enter the project name first',toolVideos:'Tool explainer videos',history:'Recent activity',noHistory:'No tools used yet',openTools:'Open tools',upgrade:'Upgrade plan',currentPlan:'Your current plan',noPlan:'No plan chosen yet',pending:'Payment under review — temporary activation',active:'Active',name:'Name',email:'Email',pass:'Password',create:'Create account',haveAcc:'Have an account? Log in',noAcc:'No account? Create one',welcome:'Welcome',trial:'Limited free trial',payTitle:'Complete subscription',payNote:'Transfer with Vodafone Cash or InstaPay, then upload the receipt here. Payment numbers appear in the final version.',sender:'Wallet number you sent from',receipt:'Transfer receipt image',sendReceipt:'Send receipt',tempOk:'Receipt received — temporary activation with limited credits until payment review',needReceipt:'Upload the receipt image and enter the wallet number',goDash:'Go to dashboard',reset:'Reset demo',logout:'Log out',renew:'Renew subscription',admin:'Admin dashboard',adminEntry:'Admin sign in',adminLoginNote:'This sign in is for the platform owner only.',adminLoginDemo:'First time? Choose a username and password. After that, only those will sign you in.',adminEnter:'Sign in',adminErr:'Enter your username and password',payments:'Payment review',approve:'Approve',reject:'Reject',approved:'Approved — subscription fully activated',rejected:'Payment rejected — temporary activation cancelled',noPayments:'No payments waiting for review',manageVideos:'Video management',addVideo:'Add video',vTitle:'Video title',vUrl:'YouTube or Vimeo link',vTool:'Tool',mainVideo:'Main video',del:'Delete',apiSet:'AI settings',apiKey:'API key',apiModel:'Model',testSave:'Save key',apiOk:'Key saved and shown masked. The real test happens on the hosting',about:'About',quick:'Quick links',follow:'Follow us',rights:'All rights reserved',aboutTxt:'AI tools platform for building brands: from an idea to a successful brand.',faq:'FAQ',watch:'Watch how it works',toolsTitle:'Tools ready for your daily work',plansTitle:'Plans',heroA:'Build and market your business',heroB:'with ready AI tools',lead:'Identity, content, ads and a marketing plan in one place, fast on phone and laptop.',seePlans:'View plans',startTrial:'Start free trial',tutorials:'Explainer videos',allTools:'All tools',useTool:'Use tool',regTitle:'Start your free trial',loginTitle:'Welcome back',accTitle:'My account',adminNote:'Preview of the owner controls: payment approval, per-tool videos, and AI settings.',planCredits:'Plan credits',status:'Status',customer:'Customer',amount:'Amount'}};

Object.assign(T.ar,{overview:'نظرة عامة',subscribers:'المشتركون',payNums:'أرقام الدفع',settings:'الإعدادات',demoAdmin:'معاينة',revenue:'الإيرادات المؤكدة',activeSubs:'اشتراك مفعّل',pendingPay:'دفعات للمراجعة',aiUsage:'استخدام الذكاء الاصطناعي',estCost:'تكلفة تقديرية',usd:'دولار',latestPay:'أحدث الدفعات',alerts:'التنبيهات',searchSub:'بحث بالبريد الإلكتروني',flagged:'معلّم عليه',rejectedReceipt:'إيصال مرفوض',save:'حفظ',saved:'اتحفظ خلاص',price:'السعر',toolCost:'تكلفة الاستخدام بالنقاط',on:'شغالة',off:'موقوفة',vodafone:'فودافون كاش — مصر',instapay:'إنستاباي — مصر',jordanPay:'طريقة الدفع — الأردن',enterNumber:'اكتبي الرقم هنا',payNumsNote:'الأرقام دي بتظهر للمشترك وهو بيدفع.',provider:'المزوّد',providerPrimary:'المزوّد الحالي',providerBackup:'مزوّد بديل احتياطي',modelFor:'الموديل لكل باقة',modelEco:'الموديل الاقتصادي',modelStd:'الموديل الأقوى',modelStrong:'أقوى موديل متاح',usageCount:'مرات الاستخدام',creditsUsed:'النقاط المستخدمة',keyTestFail:'تجربة المفتاح فشلت — القديم فضل شغال زي ما هو',keyKeepNote:'المفتاح بيظهر مخفي، والجديد بيتجرب قبل ما يتحفظ.',socialLinks:'روابط السوشيال',facebook:'فيسبوك',instagram:'إنستجرام',uploadFile:'رفع ملف فيديو من جهازك (mp4 / webm)',orLink:'— أو رابط يوتيوب أو فيميو —',fileDemoNote:'في المعاينة الفيديو بيشتغل على جهازك بس.',edit:'تعديل',cancelEdit:'إلغاء التعديل',kindFile:'ملف مرفوع',kindLink:'رابط خارجي',currentMain:'الفيديو الرئيسي الحالي',saveMain:'حفظ الفيديو الرئيسي',decided:'دفعات اتراجعت',stApproved:'مقبولة',stRejected:'مرفوضة',stPending:'قيد المراجعة',demoCustomer:'عميل تجريبي',toolOff:'الأداة دي موقوفة حاليًا من لوحة التحكم',invalidVideo:'اختاري ملف mp4 أو webm، أو حطي رابط يوتيوب أو فيميو صحيح',needTitleSource:'اكتبي عنوان الفيديو وارفعي ملف أو حطي رابط',invalidUrl:'اكتبي رابط صحيح يبدأ بـ https://',overviewNote:'أهم أرقام منصتك في شاشة واحدة.',paymentsNote:'وافقي بس بعد ما تتأكدي إن الفلوس وصلت فعلًا.',subscribersNote:'ابحثي بالإيميل واضغطي على المشترك عشان تشوفي شغله.',plansNote:'عدّلي الباقات أو ضيفي باقة جديدة.',toolsNote:'كل أدوات المنصة هنا، وتقدري تضيفي أداة جديدة.',videosNote:'الفيديو الرئيسي وفيديو شرح لكل أداة.',aiNote:'مفتاح الذكاء الاصطناعي والموديل بتاع كل باقة.',settingsNote:'بيانات دخولك وروابط صفحاتك.',trialStatus:'تجربة مجانية',noDecided:'لسه مفيش دفعات اتراجعت',noSubs:'مفيش مشتركين مطابقين للبحث',alertLow:'تنبيه عند قرب انتهاء رصيد الذكاء الاصطناعي مفعّل في النسخة النهائية.',up:'لأعلى',down:'لأسفل',navPayments:'مراجعة الدفع',navVideos:'الفيديوهات',navAi:'الذكاء الاصطناعي',ownerLogin:'بيانات دخولك',username:'اسم المستخدم',currentPass:'كلمة السر الحالية',newPass:'كلمة السر الجديدة',confirmPass:'تأكيد كلمة السر الجديدة',credNote:'ده دخولك انتي بس للوحة التحكم. سيبي كلمة السر الجديدة فاضية لو مش هتغيريها، ودوسي العين عشان تشوفي اللي كتبتيه.',credErr:'اكتبي اسم مستخدم صحيح وكلمة السر الحالية صح، والجديدة ٨ حروف على الأقل وزي التأكيد بالظبط',credSaved:'اتحفظت بيانات الدخول في المعاينة التجريبية',addPlan:'إضافة باقة جديدة',addTool:'إضافة أداة جديدة',planNameAr:'اسم الباقة بالعربي',planNameEn:'اسم الباقة بالإنجليزي',toolNameAr:'اسم الأداة بالعربي',toolNameEn:'اسم الأداة بالإنجليزي',toolDescAr:'وصف الأداة بالعربي',toolDescEn:'وصف الأداة بالإنجليزي',statusLbl:'الحالة',deletePlan:'حذف الباقة',deleteTool:'حذف الأداة',videosPerTool:'فيديوهات كل أداة',addVideoForTool:'إضافة فيديو للأداة دي',noToolVideos:'لسه مفيش فيديوهات للأداة دي',videoCount:'فيديو',needNames:'اكتبي الاسم بالعربي والإنجليزي',coreToolNote:'أدوات المنصة الأساسية بتتوقف من هنا، والحذف للأدوات اللي ضفتيها بنفسك',viewUser:'عرض',userTools:'الأدوات اللي استخدمها',timesUsed:'مرة',progressLbl:'التقدم',backUsers:'رجوع للمستخدمين',latestUsers:'أحدث المستخدمين',planToolsLbl:'أدوات الباقة'});
Object.assign(T.en,{overview:'Overview',subscribers:'Subscribers',payNums:'Payment numbers',settings:'Settings',demoAdmin:'Demo preview — changes are saved on your device only',revenue:'Confirmed revenue',activeSubs:'active subscriptions',pendingPay:'Payments to review',aiUsage:'AI usage',estCost:'Estimated cost',usd:'USD',latestPay:'Latest payments',alerts:'Alerts',searchSub:'Search by email',flagged:'Flagged',rejectedReceipt:'Rejected receipt',save:'Save',saved:'Changes saved in the demo preview',price:'Price',toolCost:'Cost per use in credits',on:'On',off:'Off',vodafone:'Vodafone Cash — Egypt',instapay:'InstaPay — Egypt',jordanPay:'Payment method — Jordan',enterNumber:'Enter the number here',payNumsNote:'Numbers stay blank until you enter them yourself, then they appear on the checkout page after saving.',provider:'Provider',providerPrimary:'Current provider',providerBackup:'Backup provider',modelFor:'Model per plan',modelEco:'Economy model',modelStd:'Stronger model',modelStrong:'Strongest available model',usageCount:'Times used',creditsUsed:'Credits used',keyTestFail:'Key test failed — the old key keeps working as it was',keyKeepNote:'The new key is tested before saving and always shown masked. If the test fails, the old key keeps working.',socialLinks:'Social links',facebook:'Facebook',instagram:'Instagram',uploadFile:'Upload a video file from your device (mp4 / webm)',orLink:'— or a YouTube or Vimeo link —',fileDemoNote:'In this demo preview the file plays on your device only and is not kept after closing the page. In the final version it uploads to the platform.',edit:'Edit',cancelEdit:'Cancel edit',kindFile:'Uploaded file',kindLink:'External link',currentMain:'Current main video',saveMain:'Save main video',decided:'Reviewed payments',stApproved:'Approved',stRejected:'Rejected',stPending:'Under review',demoCustomer:'Demo customer',toolOff:'This tool is currently turned off from the admin dashboard',invalidVideo:'Choose an mp4 or webm file, or add a valid YouTube or Vimeo link',needTitleSource:'Enter a video title and upload a file or add a link',invalidUrl:'Enter a valid link starting with https://',overviewNote:'Revenue, subscribers, payments and AI usage on one screen.',paymentsNote:'Approve after confirming the money arrived. The same receipt image cannot be used twice.',subscribersNote:'Search by email and click a user to see their tools and progress. Not every user is shown at once.',plansNote:'Add a new plan, edit each plan name, price and credits, switch it on or off, or delete it. Changes appear on the plans and checkout pages.',toolsNote:'Every platform tool is here. Add a new tool, edit each tool name, description and cost, and switch it on or off.',videosNote:'Change the main video, open any tool and add one or more videos, then reorder and switch them on or off.',aiNote:'Change the provider, key and model per plan yourself, and see usage and estimated cost.',settingsNote:'Every platform setting here: your sign-in, AI, payment numbers, plans and tools, videos, and social links.',trialStatus:'Free trial',noDecided:'No payments reviewed yet',noSubs:'No subscribers match the search',alertLow:'Low AI balance alerts are enabled in the final version.',up:'Move up',down:'Move down',navPayments:'Payment review',navVideos:'Videos',navAi:'AI',ownerLogin:'Your sign-in details',username:'Username',currentPass:'Current password',newPass:'New password',confirmPass:'Confirm new password',credNote:'Change the dashboard username or password. Your current password is required; leave the new one empty to keep it. The password is stored only as a hash on your device. Use the eye to see what you typed.',credErr:'Enter a valid username and your correct current password; a new password must be 8+ characters and match the confirmation',credSaved:'Sign-in details saved in the demo preview',addPlan:'Add a new plan',addTool:'Add a new tool',planNameAr:'Plan name in Arabic',planNameEn:'Plan name in English',toolNameAr:'Tool name in Arabic',toolNameEn:'Tool name in English',toolDescAr:'Tool description in Arabic',toolDescEn:'Tool description in English',statusLbl:'Status',deletePlan:'Delete plan',deleteTool:'Delete tool',videosPerTool:'Videos for each tool',addVideoForTool:'Add a video for this tool',noToolVideos:'No videos for this tool yet',videoCount:'videos',needNames:'Enter the name in Arabic and English',coreToolNote:'Core platform tools are switched off here; delete is for tools you added yourself',viewUser:'View',userTools:'Tools they used',timesUsed:'times',progressLbl:'Progress',backUsers:'Back to users',latestUsers:'Latest users',planToolsLbl:'Plan tools'});

Object.assign(T.ar,{showPass:'إظهار كلمة السر',hidePass:'إخفاء كلمة السر',adminSetup:'إنشاء دخول الإدارة',adminSetupNote:'أول مرة على الجهاز ده: اختاري اسم المستخدم وكلمة السر بتوعك.',adminWrong:'اسم المستخدم أو كلمة السر غلط',adminLocked:'محاولات غلط كتير، استني شوية وحاولي تاني',adminShort:'كلمة السر ٨ حروف على الأقل',adminMismatch:'كلمة السر والتأكيد مش زي بعض',confirmPassShort:'تأكيد كلمة السر',emailOrUser:'البريد الإلكتروني أو اسم المستخدم',ownerFirstTitle:'صاحبة المنصة؟ أول مرة هنا',ownerFirstNote:'اختاري اسم المستخدم وكلمة السر اللي تحبيهم، وبعدها دخولك للوحة التحكم هيبقى بيهم على طول.',ownerFirstBtn:'إنشاء دخولي ودخول لوحة التحكم',ownerFirstDone:'اتعمل دخولك، أهلًا بيكي في لوحة التحكم',ownerUserHint:'حروف إنجليزية وأرقام بس، من غير مسافات',ownerBadUser:'اسم المستخدم حروف إنجليزية وأرقام بس، ٣ حروف على الأقل ومن غير مسافات'});
Object.assign(T.ar,{freePoints:'نقط التجربة المجانية',totalPoints:'إجمالي النقط',usedPoints:'النقط اللي استخدمتها',remainingPoints:'النقط اللي فاضلة',yourActivity:'اللي عملته',noActivity:'لسه ما استخدمتش أي أداة',freePointsNote:'بتاخد ٥٠ نقطة تجربة مجانية بعد موافقة حسابك',loginFirst:'سجل دخول الأول عشان تشوف حسابك',toolNotInPlan:'الأداة دي مش ضمن باقتك الحالية، رقّي باقتك عشان تستخدمها',growthAgree:'باقة النمو حسب الاتفاق، كلّمي صاحبة المنصة الأول',pendingPaymentExists:'عندك دفعة مستنية مراجعة بالفعل',dupReceipt:'الإيصال ده اتبعت قبل كده، ارفع إيصال جديد',badReceipt:'ارفع صورة إيصال واضحة حجمها أقل من ٥ ميجا واكتب رقم المحفظة صح',confirmDelete:'متأكدة إنك عايزة تحذفي ده؟',confirmReset:'تصفير التجربة هيمسح كل بيانات المعاينة على الجهاز ده. متأكدة؟',notFound:'الصفحة دي مش موجودة',locked:'مش ضمن باقتك',pendingAccounts:'حسابات مستنية موافقتك',pendingAccountsLead:'حسابات جديدة لسه ما تقدرش تدخل. وافقي عشان تبدأ، أو ارفضي. دي موافقة الحساب، ومراجعة الدفع لوحدها.',pendingAccountsEmpty:'مفيش حسابات مستنية دلوقتي',accountPendingMsg:'تم إنشاء حسابك، وهو مستني موافقة صاحبة المنصة. أول ما توافق تقدر تسجل دخول.',accountRejectedMsg:'الحساب ده ما اتوافقش عليه. لو شايف إن ده غلط، كلّم صاحبة المنصة.',accountApprovedMsg:'تمت الموافقة على الحساب، يقدر يدخل دلوقتي',accountRejectedDone:'تم رفض الحساب، ومش هيقدر يدخل',emailTaken:'الإيميل ده مسجل قبل كده، جرّب تسجل دخول',wrongLogin:'الإيميل أو كلمة السر غلط'});
Object.assign(T.en,{freePoints:'Free trial credits',totalPoints:'Total credits',usedPoints:'Credits you used',remainingPoints:'Credits left',yourActivity:'What you did',noActivity:'You have not used any tool yet',freePointsNote:'You get 50 free trial credits after your account is approved',loginFirst:'Log in first to see your account',toolNotInPlan:'This tool is not in your current plan. Upgrade to use it',growthAgree:'The Growth plan is by agreement. Contact the owner first',pendingPaymentExists:'You already have a payment waiting for review',dupReceipt:'This receipt was already sent. Upload a new one',badReceipt:'Upload a clear receipt image under 5 MB and enter a valid wallet number',confirmDelete:'Are you sure you want to delete this?',confirmReset:'Resetting wipes all demo data on this device. Are you sure?',notFound:'This page was not found',locked:'Not in your plan',pendingAccounts:'Accounts waiting for your approval',pendingAccountsLead:'New accounts that cannot log in yet. Approve to let them start, or reject. This is account approval; payment review is separate.',pendingAccountsEmpty:'No accounts are waiting right now',accountPendingMsg:'Your account was created and is waiting for the owner to approve it. You can log in as soon as she does.',accountRejectedMsg:'This account was not approved. If you think that is a mistake, contact the owner.',accountApprovedMsg:'Account approved. They can log in now',accountRejectedDone:'Account rejected. They cannot log in',emailTaken:'This email is already registered. Try logging in',wrongLogin:'Wrong email or password',emailOrUser:'Email or username',ownerFirstTitle:'Platform owner? First time here',ownerFirstNote:'Choose the username and password you want. After that, they are your way into the dashboard.',ownerFirstBtn:'Create my sign-in and open dashboard',ownerFirstDone:'Your sign-in is ready. Welcome to your dashboard',ownerUserHint:'English letters and numbers only, no spaces',ownerBadUser:'Username: English letters and numbers only, at least 3 characters, no spaces'});
Object.assign(T.en,{showPass:'Show password',hidePass:'Hide password',adminSetup:'Create admin sign-in',adminSetupNote:'First time on this device: choose your username and password.',adminWrong:'Wrong username or password',adminLocked:'Too many wrong attempts. Wait a little and try again',adminShort:'Password must be at least 8 characters',adminMismatch:'Password and confirmation do not match',confirmPassShort:'Confirm password'});
Object.assign(T.ar,{toolHow:'ازاي تستخدمها؟ اكتب اسم مشروعك ووصف قصير، اختار النبرة، ودوس طلّع النتيجة. النتيجة هتظهر تحت على طول وتقدر تنسخها أو تنزّلها.',toolCostLbl:'تكلفة التشغيل',toolFree:'مجانية',toolLoginNote:'سجل دخول الأول عشان تشغّل الأداة. لو لسه ما عندكش حساب، إنشاء الحساب بياخد دقيقة وبعد موافقة صاحبة المنصة بتاخد ٥٠ نقطة تجربة مجانية.',toolNeedCredits:'نقطك الحالية مش كفاية لتشغيل الأداة دي. جدد أو رقّي باقتك عشان تكمل.',projectPh:'مثال: متجر عطور طبيعية',descPh:'مثال: بنبيع عطور طبيعية للبنات في مصر، توصيل لكل المحافظات'});
Object.assign(T.en,{toolHow:'How to use it: enter your project name and a short description, pick a tone, then press Generate result. The result appears below right away and you can copy or download it.',toolCostLbl:'Run cost',toolFree:'Free',toolLoginNote:'Log in first to run this tool. No account yet? Creating one takes a minute, and after owner approval you get 50 free trial credits.',toolNeedCredits:'Your current credits are not enough to run this tool. Renew or upgrade your plan to continue.',projectPh:'Example: natural perfume store',descPh:'Example: natural perfumes for women in Egypt, delivery everywhere'});
const KEY='sellora-demo-v2';
const SELLORA_LOGO_DATA='data:image/jpeg;base64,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';
const SELLORA_POSTER_DATA='data:image/jpeg;base64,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';
Object.assign(T.ar,{supportWa:'كلّمنا واتساب',supportWaMsg:'أهلًا، محتاج مساعدة في منصة Sellora',supportTitle:'رقم واتساب الدعم',supportNote:'الرقم ده ثابت في الفوتر، والزرار العايم بيظهر في الباقات والاشتراك بس. اكتبيه بكود الدولة، ولو سيبتيه فاضي هيفضل الرقم الحالي.',supportInvalid:'اكتبي رقم واتساب صحيح بكود الدولة',viewReceipt:'شوف صورة الإيصال',receiptSaved:'صورة الإيصال باينة عندك هنا وهتظهر في مراجعة الدفع'});
Object.assign(T.en,{supportWa:'Chat on WhatsApp',supportWaMsg:'Hello, I need help with Sellora',supportTitle:'WhatsApp support number',supportNote:'This number stays fixed in the footer; the floating button appears only on plans and subscription pages. Include the country code; leaving it empty keeps the current number.',supportInvalid:'Enter a valid WhatsApp number with country code',viewReceipt:'View receipt image',receiptSaved:'Your receipt image is shown here and in payment review'});
function defState(){const today=new Date().toISOString().slice(0,10);const soon=new Date(Date.now()+2*864e5).toISOString().slice(0,10);
return{lang:'ar',theme:'light',user:null,credits:0,totalCredits:0,plan:null,planStatus:null,history:[],
payments:[{id:'demo1',customer:'Demo Customer',plan:'pro',amount:750,status:'pending',temp:10,method:'vodafone',date:today},{id:'demo2',customer:'Demo Customer',plan:'pro',amount:750,status:'approved',temp:10,method:'instapay',date:today},{id:'demo3',customer:'Demo Customer',plan:'starter',amount:350,status:'approved',temp:10,method:'vodafone',date:today}],
sales:[],videos:[],
api:{provider:'openai',model:'std',masked:'',models:{starter:'eco',pro:'std',growth:'strong'},temperature:0.7,maxTokens:2000,budgetCap:100,systemPrompt:''},
planOverrides:{},toolOverrides:{},customPlans:[],deletedPlans:[],customTools:[],planTools:{},
paymentNumbers:{vodafone:'+201032319414',instapay:'+201032319414',jordan:'0785183439',orange:'0785183439',bank:''},
gateways:{stripe:{enabled:false,publishableMasked:'',secretMasked:'',monthlyLink:'',yearlyLink:'',webhookMasked:''},edfapay:{enabled:false,merchantMasked:'',passwordMasked:'',monthlyLink:'',yearlyLink:'',webhookMasked:''}},
tracking:{meta:'',ga:'',tiktok:'',snapchat:''},
brand:{name:'Sellora',owner:'',phone:'',whatsapp:'+201012582383',color:'#0066E6',logo:''},
support:{whatsapp:'+201012582383',email:''},
supportMessages:[{id:'sup-demo',name:'Demo Customer',email:'',rating:5,message:'',reply:'',date:today,status:'open'}],
bookings:[{id:'bk-demo1',name:'Demo Customer',serviceAr:'استشارة بداية المشروع',serviceEn:'Project start consultation',date:soon,time:'12:00',status:'pending'},{id:'bk-demo2',name:'Demo Customer',serviceAr:'مراجعة خطة التسويق',serviceEn:'Marketing plan review',date:soon,time:'14:00',status:'confirmed'}],
library:[{id:'lib1',titleAr:'كتاب إلكتروني: ابدأ مشروعك من الصفر',titleEn:'Ebook: Start your project from zero',descAr:'دليل عملي بأمثلة، تقدر تبيعه باسمك بعد تعديله.',descEn:'A practical guide with examples you can rebrand and sell.',category:'PLR'},{id:'lib2',titleAr:'قوالب منشورات سوشيال ميديا',titleEn:'Social media post templates',descAr:'٣٠ قالب جاهز للتعديل على ألوان براندك.',descEn:'30 ready templates to adapt to your brand colours.',category:'PLR'},{id:'lib3',titleAr:'مخطط محتوى شهري قابل للطباعة',titleEn:'Printable monthly content planner',descAr:'منتج رقمي بسيط ينفع أي صاحب مشروع.',descEn:'A simple digital product for any small business.',category:'PLR'},{id:'lib4',titleAr:'كورس قصير: أساسيات التسويق',titleEn:'Mini course: Marketing basics',descAr:'دروس قصيرة مع تمارين تطبيقية.',descEn:'Short lessons with practical exercises.',category:'PLR'},{id:'lib5',titleAr:'حزمة صور منتجات جاهزة',titleEn:'Ready product photo pack',descAr:'صور نظيفة لصفحات المنتجات والإعلانات.',descEn:'Clean photos for product pages and ads.',category:'PLR'},{id:'lib6',titleAr:'دليل التسعير لأصحاب المشاريع',titleEn:'Pricing guide for small businesses',descAr:'ازاي تحسب تكلفتك وسعرك وربحك.',descEn:'How to work out your costs, price and profit.',category:'PLR'}],
templates:[{id:'tpl1',titleAr:'قالب صفحة هبوط لمنتج واحد',titleEn:'One-product landing page template',descAr:'عنوان ومميزات وأسئلة شائعة ودعوة للطلب.',descEn:'Headline, benefits, FAQ and a call to order.',category:'Landing'},{id:'tpl2',titleAr:'قالب إيميل ترحيب بالعميل',titleEn:'Customer welcome email template',descAr:'رسالة قصيرة وودودة لأول تعامل.',descEn:'A short friendly first-contact message.',category:'Email'},{id:'tpl3',titleAr:'قالب صفحة حجز خدمة',titleEn:'Service booking page template',descAr:'وصف الخدمة والمواعيد وسياسة الإلغاء.',descEn:'Service description, times and cancellation policy.',category:'Booking'},{id:'tpl4',titleAr:'قالب منشور عرض أسبوعي',titleEn:'Weekly offer post template',descAr:'صياغة عرض واضحة من غير مبالغة.',descEn:'Clear offer wording without exaggeration.',category:'Social'}],
onboarding:{},
supportWhatsapp:'+201012582383',social:{facebook:'https://www.facebook.com/sellora.world',instagram:'https://www.instagram.com/sellora.world'},owner:{username:'',demo:false,demoV2:true,setupV3:true},
subscribers:[{id:'s1',nameAr:'سارة محمد',nameEn:'Sara Mohamed',email:'a@example.com',plan:'pro',credits:14,totalCredits:20,status:'active',approvalStatus:'approved',joined:'2026-12-01',lastActivity:today,used:[['analysis-identity',5],['caption-generator',12],['marketing-plan',2]]},{id:'s2',nameAr:'أحمد علي',nameEn:'Ahmed Ali',email:'b@example.com',plan:'starter',credits:9,totalCredits:20,status:'active',approvalStatus:'approved',joined:'2026-12-05',lastActivity:today,used:[['brand-naming',3]]},{id:'s3',nameAr:'منى حسن',nameEn:'Mona Hassan',email:'c@example.com',plan:null,credits:12,totalCredits:50,status:'flagged',approvalStatus:'approved',flag:'rejectedReceipt',joined:'2026-12-10',lastActivity:'',used:[['ai-assistant',2]]},{id:'s4',nameAr:'كريم سامي',nameEn:'Karim Samy',email:'d@example.com',plan:'pro',credits:17,totalCredits:20,status:'active',approvalStatus:'approved',joined:'2026-12-12',lastActivity:today,used:[['landing-content',4],['ad-creative',6]]}]};}
function normalize(s){s=s&&typeof s==='object'?s:{};const _rawPlanV3=!!s.planDefaultsV3,_rawPayV3=!!s.payDefaultsV3;if(!['ar','en'].includes(s.lang))s.lang='ar';if(!['light','dark'].includes(s.theme))s.theme='light';
 const d=defState(); if(s&&typeof s==='object')delete s.reviewer;s=Object.assign({},d,s&&typeof s==='object'?s:{});
 const oldApi=s.api||{};s.api=Object.assign({},d.api,oldApi);s.api.models=Object.assign({},d.api.models,oldApi.models||{});
 if(!s.api.provider)s.api.provider='primary';
 s.paymentNumbers=Object.assign({},d.paymentNumbers,s.paymentNumbers||{});
 s.social=Object.assign({},d.social,s.social||{});if(typeof s.supportWhatsapp!=='string')s.supportWhatsapp=''; if(!s.waV2){if(!s.supportWhatsapp)s.supportWhatsapp='+201012582383';s.waV2=true;} if(!s.waOwnerV3){const _oldWa='+201063705088';if(!s.supportWhatsapp||s.supportWhatsapp===_oldWa)s.supportWhatsapp='+201012582383';if(s.brand&&(!s.brand.whatsapp||s.brand.whatsapp===_oldWa))s.brand.whatsapp='+201012582383';if(s.support&&(!s.support.whatsapp||s.support.whatsapp===_oldWa))s.support.whatsapp='+201012582383';s.waOwnerV3=true;} if(!s.waEgyptV4){const _oldWaDigits=['','962785183439','0785183439','785183439','201063705088','01063705088'];const _isOldWa=v=>_oldWaDigits.includes(String(v||'').replace(/\D/g,''));if(_isOldWa(s.supportWhatsapp))s.supportWhatsapp='+201012582383';if(s.brand&&_isOldWa(s.brand.whatsapp))s.brand.whatsapp='+201012582383';if(s.support&&_isOldWa(s.support.whatsapp))s.support.whatsapp='+201012582383';s.waEgyptV4=true;}
 s.owner=Object.assign({},d.owner,s.owner||{}); if(!s.owner.setupV3){/* reset old demo entry so owner registers her own first time */ if(!s.owner.username||s.owner.username==='admin')s.owner={username:'',demo:false,demoV2:true,setupV3:true}; else s.owner.setupV3=true;}
 s.planOverrides=s.planOverrides&&typeof s.planOverrides==='object'?s.planOverrides:{};
 s.toolOverrides=s.toolOverrides&&typeof s.toolOverrides==='object'?s.toolOverrides:{};
 if(!Array.isArray(s.customPlans))s.customPlans=[];
 if(!Array.isArray(s.deletedPlans))s.deletedPlans=[];
 if(!Array.isArray(s.customTools))s.customTools=[];
 if(!s.planTools||typeof s.planTools!=='object')s.planTools={};
 const legacyTool={brand:'brand-naming',caption:'caption-generator',marketing:'marketing-plan',identity:'analysis-identity',content:'landing-content',ads:'ad-creative',landing:'landing-content',script:'script-writer',assistant:'ai-assistant'};
 if(!Array.isArray(s.subscribers))s.subscribers=d.subscribers;
 s.subscribers.forEach((x,i)=>{const dd=d.subscribers[i]||{};if(!x.email)x.email=dd.email||'';if(!Array.isArray(x.used))x.used=dd.used||[];if(!x.approvalStatus)x.approvalStatus='approved';});
 const _usedHist=(Array.isArray(s.history)?s.history:[]).reduce((a,h)=>a+(Number(h.cost)||0),0);s.credits=Math.max(0,Number(s.credits)||0);s.totalCredits=Math.max(Number(s.totalCredits)||0,s.credits,s.credits+_usedHist);
 if(!Array.isArray(s.videos))s.videos=[];if(!Array.isArray(s.payments))s.payments=d.payments;if(!Array.isArray(s.history))s.history=[];
 s.videos.forEach((v,i)=>{if(!v.id)v.id='v'+(i+1)+'-'+(v.tool||'main');if(!v.kind)v.kind='link';if(legacyTool[v.tool])v.tool=legacyTool[v.tool];if(v.active===undefined)v.active=true;});
 (s.history||[]).forEach(h=>{if(legacyTool[h.tool])h.tool=legacyTool[h.tool];});
 /* one-time migrations: video plan defaults + payment numbers (later admin edits persist) */
 if(!_rawPlanV3){PLANS.forEach(p=>{const old=s.planOverrides[p.id]||{};s.planOverrides[p.id]={ar:p.ar,en:p.en,price:p.price,credits:p.credits,active:old.active!==false};});s.planDefaultsV3=true;}
 if(!_rawPayV3){const pn=s.paymentNumbers;if(!pn.vodafone)pn.vodafone='+201032319414';if(!pn.instapay)pn.instapay='+201032319414';if(!pn.orange)pn.orange=pn.jordan||'0785183439';pn.jordan=pn.orange;if(pn.bank===undefined)pn.bank='';s.payDefaultsV3=true;}
 if(s.paymentNumbers.orange&&!s.paymentNumbers.jordan)s.paymentNumbers.jordan=s.paymentNumbers.orange;
 if(s.paymentNumbers.jordan&&!s.paymentNumbers.orange)s.paymentNumbers.orange=s.paymentNumbers.jordan;
 if(s.api.provider==='primary')s.api.provider='openai';if(s.api.provider==='backup')s.api.provider='gemini';if(!['openai','gemini'].includes(s.api.provider))s.api.provider='openai';
 if(s.api.temperature===undefined)s.api.temperature=0.7;if(s.api.maxTokens===undefined)s.api.maxTokens=2000;if(s.api.budgetCap===undefined)s.api.budgetCap=100;if(s.api.systemPrompt===undefined)s.api.systemPrompt='';
 const _gw=s.gateways||{};s.gateways={stripe:Object.assign({},d.gateways.stripe,_gw.stripe||{}),edfapay:Object.assign({},d.gateways.edfapay,_gw.edfapay||{})};
 s.tracking=Object.assign({},d.tracking,s.tracking||{});
 s.brand=Object.assign({},d.brand,s.brand||{});
 s.support=Object.assign({},d.support,s.support||{});
 ['sales','supportMessages','bookings','library','templates'].forEach(k=>{if(!Array.isArray(s[k]))s[k]=d[k];});
 if(!s.onboarding||typeof s.onboarding!=='object')s.onboarding={};
 s.subscribers.forEach(x=>{if(x.totalCredits===undefined)x.totalCredits=Math.max(Number(x.credits)||0,0);if(!x.joined)x.joined='';if(x.lastActivity===undefined)x.lastActivity='';});
 s.payments.forEach(x=>{if(!x.method)x.method='vodafone';if(!x.date)x.date='';});
 return s;
}
function state(){try{return normalize(JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){return defState();}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}}
let S=state();const L=()=>S.lang;const t=k=>T[L()][k]||k;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const allToolsRaw=()=>TOOLS.concat(S.customTools||[]);
const allPlansRaw=()=>PLANS.concat(S.customPlans||[]).filter(p=>!(S.deletedPlans||[]).includes(p.id));
const effTool=x=>{const o=(S.toolOverrides||{})[x.id]||{};const r=Object.assign({},x,{enabled:true},o);
 if(o.nameAr||o.descAr)r.ar=[o.nameAr||x.ar[0],o.descAr!==undefined?o.descAr:x.ar[1]];
 if(o.nameEn||o.descEn)r.en=[o.nameEn||x.en[0],o.descEn!==undefined?o.descEn:x.en[1]];
 return r;};
const effPlan=p=>Object.assign({active:true},p,(S.planOverrides||{})[p.id]||{});
const tool=id=>effTool(allToolsRaw().find(x=>x.id===id)||TOOLS[0]);
const plan=id=>effPlan(allPlansRaw().find(x=>x.id===id)||PLANS[1]);
const toolsList=all=>allToolsRaw().map(effTool).filter(x=>all||x.enabled!==false);
const plansList=all=>allPlansRaw().map(effPlan).filter(p=>all||p.active!==false);
const PLAN_TOOL_DEFAULTS={starter:["analysis-identity","landing-content","product-source","profit-calculator","social-media","ai-assistant","legal-pages","brand-naming","visual-identity","script-writer","caption-generator","external-tools"],pro:["analysis-identity","landing-content","product-source","profit-calculator","social-media","marketing-plan","ad-creative","ai-assistant","legal-pages","brand-naming","visual-identity","website-construction","social-integration","build-my-version","daily-funnel","monthly-goal-planner","script-writer","caption-generator","reels-studio","content-rewriter","qa-generator","idea-lab","trends-tracker","external-tools","content-calendar","offer-builder","booking-page-content","review-replies"],growth:null};
const planToolIds=id=>{const saved=(S.planTools||{})[id];if(Array.isArray(saved))return saved;
 if(id==='growth')return TOOLS.map(x=>x.id);return (PLAN_TOOL_DEFAULTS[id]||PLAN_TOOL_DEFAULTS.starter).slice();};
const TRIAL_TOOLS=['analysis-identity','caption-generator','profit-calculator','ai-assistant','external-tools'];
function currentAccount(){return S.user?S.subscribers.find(u=>String(u.email||'').toLowerCase()===String(S.user.email||'').toLowerCase()):null;}
function syncAccount(){const a=currentAccount();if(!a)return;a.credits=S.credits;a.totalCredits=S.totalCredits;a.plan=S.plan;a.planStatus=S.planStatus;a.history=S.history;}
function allowedTool(id){if(!currentAccount()||currentAccount().approvalStatus!=='approved')return false;if(S.plan&&(S.planStatus==='active'||S.planStatus==='pending'))return planToolIds(S.plan).includes(id);return TRIAL_TOOLS.includes(id);}
function savePlanTools(id,ids){
 if(!ids)ids=Array.from(document.querySelectorAll('.plantool-'+id+':checked')).map(el=>el.value);
 S.planTools[id]=ids.slice();save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
const custName=c=>c==='Demo Customer'?t('demoCustomer'):c;
const usageStats=()=>{const h=S.history||[];const used=h.reduce((a,x)=>a+(Number(x.cost)||0),0);return{count:h.length,credits:used,cost:(used*0.02).toFixed(2)};};
const num=n=>L()==='ar'?Number(n).toLocaleString('ar-EG'):String(n);
function applyChrome(){
 document.documentElement.lang=L();document.documentElement.dir=L()==='ar'?'rtl':'ltr';document.documentElement.dataset.theme=S.theme;
 try{const _c=S.brand&&S.brand.color;if(S.theme==='light'&&/^#[0-9a-f]{6}$/i.test(_c||''))document.documentElement.style.setProperty('--blue',_c);else document.documentElement.style.removeProperty('--blue');}catch(e){}
 document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=t(el.dataset.t);});
 const lt=document.getElementById('langBtn');if(lt)lt.textContent=t('lang');
 const tt=document.getElementById('themeBtn');if(tt)tt.textContent=S.theme==='light'?t('dark'):t('light');
}
function toggleLang(){S.lang=L()==='ar'?'en':'ar';save(S);location.reload();}
function toggleTheme(){S.theme=S.theme==='light'?'dark':'light';save(S);applyChrome();}
function header(active){
 const fb=esc((S.social||{}).facebook||'https://www.facebook.com/sellora.world'),ig=esc((S.social||{}).instagram||'https://www.instagram.com/sellora.world');
 const nav=[['index.html','home'],['tools.html','tools'],['tutorials.html','video'],['plans.html','plans']];
 return `<header><div class="wrap"><div class="hgrid">
 <a class="logo" href="index.html"><img src="${esc(brandLogo())}" alt="${esc(brandName())}"><span><span class="brand">${esc(brandName())}</span><div class="tag">${t('tag')}</div></span></a>
 <nav>${nav.map(n=>`<a href="${n[0]}" class="${active===n[1]?'on':''}">${t(n[1])}</a>`).join('')}</nav>
 <div class="actions"><a class="soc" href="${fb}" target="_blank" rel="noopener">f</a><a class="soc" href="${ig}" target="_blank" rel="noopener">◎</a><button class="ghost small" id="langBtn" onclick="toggleLang()"></button><button class="ghost small" id="themeBtn" onclick="toggleTheme()"></button>${adminSessionOk()?`<a class="btn small auth-btn user-chip" href="admin.html" title="${t('admin')}">${esc((S.owner&&S.owner.username)||t('admin'))}</a><button class="ghost small auth-btn" onclick="logoutAll()">${t('logout')}</button>`:S.user?`<a class="btn small auth-btn user-chip" href="account.html" title="${esc(S.user.name||t('account'))}">${esc(String(S.user.name||t('account')).split(' ')[0])}</a><button class="ghost small auth-btn" onclick="logoutAll()">${t('logout')}</button>`:`<a class="ghost small auth-btn" href="login.html">${t('login')}</a><a class="btn small auth-btn" href="register.html">${t('register')}</a>`}</div>
 </div></div></header>`;
}
function waDigits(v){let d=String(v||'').replace(/\D/g,'');if(d.startsWith('00'))d=d.slice(2);if(/^01\d{9}$/.test(d))d='20'+d.slice(1);return d;}
const WA_SVG='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-4.2 1.1 1.1-4-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.3.2-.6.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.5.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.2 3.4 5.4 4.7.8.3 1.4.5 1.9.7.8.2 1.5.2 2 .1.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z"/></svg>';
function waHref(){const d=waDigits(S.supportWhatsapp);if(d.length<10||d.length>15)return '';return `https://wa.me/${d}?text=${encodeURIComponent(t('supportWaMsg'))}`;}
function whatsappButton(){const h=waHref();if(!h)return '';return `<a class="wa-float" href="${h}" target="_blank" rel="noopener" aria-label="${t('supportWa')}">${WA_SVG}</a>`;}
function whatsappFooter(){const h=waHref();if(!h)return '';return `<a class="wa-soc" href="${h}" target="_blank" rel="noopener" aria-label="${t('supportWa')}">${WA_SVG}</a>`;}
function footer(active){
 const fb=esc((S.social||{}).facebook||'https://www.facebook.com/sellora.world'),ig=esc((S.social||{}).instagram||'https://www.instagram.com/sellora.world');
 return `<footer><div class="wrap"><div class="fgrid">
 <div><div class="flogo"><img src="${esc(brandLogo())}" alt="${esc(brandName())}"><span class="brand">${esc(brandName())}</span></div><p>${t('aboutTxt')}</p><div class="social"><a href="${fb}" target="_blank" rel="noopener">f</a><a href="${ig}" target="_blank" rel="noopener">◎</a>${whatsappFooter()}</div></div>
 <div><b>${t('quick')}</b><ul><li><a href="index.html">${t('home')}</a></li><li><a href="tools.html">${t('tools')}</a></li><li><a href="tutorials.html">${t('tutorials')}</a></li><li><a href="dashboard.html">${t('dash')}</a></li></ul></div>
 <div><b>${t('plans')}</b><ul>${plansList().map(p=>`<li><a href="checkout.html?plan=${p.id}"><span class="fp-name">${esc(p[L()])}</span><span class="fp-price">${p.price?num(p.price)+' '+t('egp'):t('agree')}</span></a></li>`).join('')}</ul></div>
 <div><b>${t('follow')}</b><ul><li><a href="${fb}" target="_blank" rel="noopener">${t('facebook')}</a></li><li><a href="${ig}" target="_blank" rel="noopener">${t('instagram')}</a></li><li><a href="account.html">${t('account')}</a></li></ul></div>
 </div><div class="copy">${esc(brandName())} © 2026 — ${t('rights')}</div></div></footer>
 <div class="bottomnav"><a href="index.html">${t('home')}</a><a href="tools.html">${t('tools')}</a><a href="plans.html">${t('plans')}</a><a href="account.html">${t('account')}</a></div>${(active==='plans'||active==='checkout')&&active!=='account'?whatsappButton():''}`;
}
function chrome(active){const h=document.getElementById('hdr'),f=document.getElementById('ftr');if(h)h.innerHTML=header(active);if(f)f.innerHTML=footer(active);applyChrome();}
function toolCard(x){const locked=S.user&&!allowedTool(x.id);return `<a class="card ${locked?'locked-card':''}" href="tool.html?id=${x.id}"><span class="icon">${x.icon}</span><b>${esc(x[L()][0])}</b><p>${esc(x[L()][1])}</p><span class="pts">${num(x.cost)} ${t('pts')}${locked?' · '+t('locked'):''}</span>${locked?`<p class="small">${t('lockedUpgrade')}</p>`:''}<span class="btn small" style="margin-top:10px">${t('useTool')}</span></a>`;}
function planCard(p){return `<div class="card ${p.id==='pro'?'feat':''}"><b>${esc(p[L()])}</b><div class="price">${p.price?num(p.price)+'<small> '+t('egp')+' '+t('per')+'</small>':t('agree')}</div><ul><li>${esc(planFeature(p))}</li><li>${num(p.credits)} ${t('planCredits')}</li><li>${num(planToolIds(p.id).length)} ${t('tools')}</li><li>${t('tutorials')}</li></ul><p></p><a class="btn" href="checkout.html?plan=${p.id}">${t('choose')}</a></div>`;}
function videoEmbed(url){
 const yt=String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);
 if(yt)return `<iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen loading="lazy"></iframe>`;
 const vm=String(url).match(/vimeo\.com\/(\d+)/);
 if(vm)return `<iframe src="https://player.vimeo.com/video/${vm[1]}" allowfullscreen loading="lazy"></iframe>`;
 const safe=/^(https:\/\/|blob:)/.test(String(url))?String(url):'';
 if(!safe)return `<video controls playsinline preload="none" poster="${SELLORA_POSTER_DATA}" data-local-video="1" onclick="loadLocalVideo(this)"></video>`;
 return `<video controls playsinline preload="metadata" poster="${SELLORA_POSTER_DATA}" src="${esc(safe)}"></video>`;
}
let _localVideoPromise=null;
async function loadLocalVideo(el){
 if(!el||el.dataset.loading==='1')return;
 if(el.src){el.play().catch(()=>{});return;}
 el.dataset.loading='1';
 try{
  if(!_localVideoPromise)_localVideoPromise=(async()=>{
   const text=await (await fetch('assets/video.b64?v=1')).text();
   const bin=atob(text.replace(/\s/g,''));
   const bytes=new Uint8Array(bin.length);
   for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
   return URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));
  })();
  el.src=await _localVideoPromise;
  el.load();
  await el.play().catch(()=>{});
 }catch(e){_localVideoPromise=null;}
 el.dataset.loading='0';
}
function resolveVideoUrl(v){if(!v)return '';const m=(typeof window!=='undefined'&&window._vidUrls)||{};return m[v.id]||v.url||'';}
function mainVideo(){const v=S.videos.find(v=>v.tool==='main'&&v.active!==false);const u=resolveVideoUrl(v);return u||'video.mp4';}
function togglePass(id,btn){const el=document.getElementById(id);if(!el)return;const show=el.type==='password';el.type=show?'text':'password';if(btn){btn.textContent=show?'🙈':'👁';btn.setAttribute('aria-label',show?t('hidePass'):t('showPass'));btn.title=show?t('hidePass'):t('showPass');}}
function pwHtml(id,autocomplete){return `<span class="pw-wrap"><input id="${id}" type="password" autocomplete="${autocomplete||'current-password'}"><button type="button" class="pw-eye" aria-label="${t('showPass')}" title="${t('showPass')}" onclick="togglePass('${id}',this)">👁</button></span>`;}
function msg(id,text,ok){const el=document.getElementById(id);if(el){el.textContent=text;el.className='msg '+(ok?'ok':'err');}}
/* page inits */
function initLanding(){
 chrome('home');
 document.getElementById('heroTitle').innerHTML=esc(t('heroA'))+' <span class="a">'+esc(t('heroB'))+'</span>';
 document.getElementById('mainVideo').innerHTML=videoEmbed(mainVideo());
 document.getElementById('toolsGrid').innerHTML=toolsList().slice(0,6).map(toolCard).join('');
 document.getElementById('plansGrid').innerHTML=plansList().map(planCard).join('');
 const faq=L()==='ar'?[['إزاي بتشتغل النقاط؟','كل أداة ليها تكلفة نقاط، وبتتخصم من رصيدك لما تستخدمها.'],['إزاي بدفع؟','بفودافون كاش أو إنستاباي، وترفع الإيصال جوه المنصة ويتفعل حسابك مؤقتًا لحد المراجعة.'],['فيه تجربة مجانية؟','أيوه، تجربة محدودة بنقاط قليلة قبل الاشتراك.']]:[['How do credits work?','Each tool has a credit cost deducted from your balance when you use it.'],['How do I pay?','With Vodafone Cash or InstaPay; upload the receipt in the platform for temporary activation until review.'],['Is there a free trial?','Yes, a limited trial with a few credits before subscribing.']];
 document.getElementById('faqList').innerHTML=faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
}
async function authSubmit(mode){
 const email=document.getElementById('email').value.trim().toLowerCase(),pass=document.getElementById('pass').value;
 const nameEl=document.getElementById('name');const name=nameEl?nameEl.value.trim():'';
 if(mode==='login'&&!email.includes('@')){
   // Same public login form: owner username+password opens admin, no visible admin link.
   S.owner=S.owner||{};
   if(!S.owner.passHash){msg('m',t('ownerFirstNote'),false);const b=document.getElementById('ownerSetup');if(b)b.scrollIntoView({behavior:'smooth',block:'center'});return false;}
   if(S.owner.lockUntil&&S.owner.lockUntil>Date.now()){msg('m',t('adminLocked'),false);return false;}
   const ok=email===String(S.owner.username||'').toLowerCase()&&(await verifyOwnerPass(pass));
   if(!ok){S.owner.fails=(S.owner.fails||0)+1;if(S.owner.fails>=8){S.owner.lockUntil=Date.now()+15*60*1000;S.owner.fails=0;}save(S);msg('m',S.owner.lockUntil&&S.owner.lockUntil>Date.now()?t('adminLocked'):t('wrongLogin'),false);return false;}
   delete S.owner.fails;delete S.owner.lockUntil;save(S);startAdminSession();location.href='admin.html';return true;
 }
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||pass.length<8||(mode==='register'&&!name)){msg('m',L()==='ar'?'اكتب الاسم وإيميل صحيح وكلمة سر ٨ حروف على الأقل':'Enter a name, valid email and a password of 8+ characters',false);return false;}
 const acc=S.subscribers.find(x=>String(x.email||'').toLowerCase()===email);
 if(mode==='register'){
   if(acc){msg('m',t('emailTaken'),false);return false;}
   const salt=randomSalt();
   S.subscribers.unshift({id:'u'+Date.now(),nameAr:name,nameEn:name,email,plan:null,credits:0,status:'pending',approvalStatus:'pending',used:[],joined:new Date().toISOString().slice(0,10),lastActivity:'',salt,passHash:await hashPass(salt,pass)});
   S.user=null;save(S);msg('m',t('accountPendingMsg'),true);return true;
 }
 if(!acc||!acc.passHash||(await hashPass(acc.salt||'',pass))!==acc.passHash){msg('m',t('wrongLogin'),false);return false;}
 if(acc.approvalStatus==='pending'){msg('m',t('accountPendingMsg'),false);return false;}
 if(acc.approvalStatus==='rejected'){msg('m',t('accountRejectedMsg'),false);return false;}
 S.user={name:L()==='ar'?acc.nameAr:acc.nameEn,email};S.credits=Number(acc.credits)||0;S.totalCredits=Math.max(Number(acc.totalCredits)||0,S.credits);S.plan=acc.plan||null;S.planStatus=acc.planStatus||null;S.history=Array.isArray(acc.history)?acc.history:[];save(S);location.href='dashboard.html';return true;
}

function initLogin(){
 chrome('');
 const box=document.getElementById('ownerSetup');if(!box)return;
 if(S.owner&&S.owner.passHash){box.innerHTML='';return;}
 box.innerHTML=`<div class="form owner-first"><h2>${t('ownerFirstTitle')}</h2><p class="sub">${t('ownerFirstNote')}</p>
 <label>${t('username')}</label><input id="ownerUser" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="sellora.owner"><p class="small">${t('ownerUserHint')}</p>
 <label>${t('pass')}</label>${pwHtml('ownerPass','new-password')}
 <label>${t('confirmPassShort')}</label>${pwHtml('ownerPass2','new-password')}
 <button class="btn" onclick="ownerSetupSubmit()">${t('ownerFirstBtn')}</button><div class="msg" id="ownerMsg"></div></div>`;
}
async function ownerSetupSubmit(){
 if(S.owner&&S.owner.passHash)return false;
 const u=document.getElementById('ownerUser').value.trim().toLowerCase();
 const p=document.getElementById('ownerPass').value,p2=document.getElementById('ownerPass2').value;
 if(!/^[a-z0-9][a-z0-9._-]{2,59}$/.test(u)){msg('ownerMsg',t('ownerBadUser'),false);return false;}
 if(p.length<8){msg('ownerMsg',t('adminShort'),false);return false;}
 if(p!==p2){msg('ownerMsg',t('adminMismatch'),false);return false;}
 S.owner={username:u,demo:false,demoV2:true,setupV3:true};await setOwnerPass(p);save(S);startAdminSession();location.href='admin.html';return true;
}
function decideAccount(id,ok){
 const x=S.subscribers.find(u=>u.id===id);if(!x||x.approvalStatus!=='pending')return false;
 x.approvalStatus=ok?'approved':'rejected';x.status=ok?'active':'rejected';
 if(ok&&!x.trialGranted){x.credits=(Number(x.credits)||0)+50;x.totalCredits=(Number(x.totalCredits)||0)+50;x.trialGranted=true;}
 save(S);renderAdmin();msg('m',ok?t('accountApprovedMsg'):t('accountRejectedDone'),ok);return true;
}
function initDashboard(){
 chrome('');
 if(!S.user){document.getElementById('hello').textContent=t('loginFirst');document.getElementById('bal').textContent=num(0)+' '+t('of')+' '+num(0);document.getElementById('planName').innerHTML=`<a class="btn" href="login.html">${t('login')}</a> <a class="ghost" href="register.html">${t('create')}</a>`;document.getElementById('hist').innerHTML=`<p class="sub">${t('freePointsNote')}</p>`;document.getElementById('quickTools').innerHTML=toolsList().slice(0,3).map(toolCard).join('');return;}
 document.getElementById('hello').textContent=t('welcome')+(S.user?'، '+S.user.name:'');
 const _total=Math.max(Number(S.totalCredits)||0,S.credits);document.getElementById('bal').textContent=num(Math.min(S.credits,_total))+' '+t('of')+' '+num(_total);
 document.getElementById('bar').style.width=(_total?Math.min(100,S.credits/_total*100):0)+'%';
 document.getElementById('planName').textContent=S.plan?plan(S.plan)[L()]+' — '+(S.planStatus==='pending'?t('pending'):S.planStatus==='active'?t('active'):''):t('noPlan');
 document.getElementById('hist').innerHTML=S.history.length?S.history.slice().reverse().map(h=>`<div class="row"><span><b>${esc(tool(h.tool)[L()][0])}</b><small>${esc(h.project)}</small></span><span class="pts">-${num(h.cost)}</span></div>`).join(''):`<p class="sub">${t('noHistory')}</p>`;
 document.getElementById('quickTools').innerHTML=toolsList().slice(0,3).map(toolCard).join('');
 injectOnboarding();
}
function initTools(){chrome('tools');document.getElementById('toolsGrid').innerHTML=toolsList().map(toolCard).join('');renderLibraryOnTools();}
function initTool(){
 chrome('tools');
 const id=new URLSearchParams(location.search).get('id')||'brand';if(!toolsList(true).some(z=>z.id===id)){chrome('tools');document.getElementById('toolTitle').textContent=t('notFound');document.getElementById('toolDesc').textContent='';return;}const x=tool(id);
 document.getElementById('toolTitle').textContent=x[L()][0];
 document.getElementById('toolDesc').textContent=x[L()][1]+' · '+num(x.cost)+' '+t('pts')+(x.enabled===false?' · '+t('toolOff'):'');
 document.getElementById('bal').textContent=num(S.credits);
 const vids=S.videos.filter(v=>v.tool===id&&v.active!==false&&resolveVideoUrl(v));
 document.getElementById('toolVids').innerHTML=vids.length?vids.map(v=>`<div class="card"><b>${esc(v.title)}</b><div class="video" style="margin-top:14px">${videoEmbed(resolveVideoUrl(v))}</div></div>`).join(''):`<div class="card"><b>${t('watch')}</b><div class="video" style="margin-top:14px">${videoEmbed(mainVideo())}</div></div>`;
 window._tool=x;
 const proj=document.getElementById('project'),desc=document.getElementById('desc');
 if(proj)proj.placeholder=t('projectPh');if(desc)desc.placeholder=t('descPh');
 const form=document.querySelector('.form');
 if(form&&!document.getElementById('toolGuide')){
  let status='';
  if(!S.user)status=`<div class="msg err" style="display:block">${t('toolLoginNote')}<br><a class="btn" style="margin-top:10px" href="login.html">${t('login')}</a> <a class="ghost" style="margin-top:10px" href="register.html">${t('create')}</a></div>`;
  else if(allowedTool(x.id)&&S.credits<x.cost)status=`<div class="msg err" style="display:block">${t('toolNeedCredits')}<br><a class="btn" style="margin-top:10px" href="plans.html">${t('renew')}</a></div>`;
  form.insertAdjacentHTML('afterbegin',`<div id="toolGuide"><p class="sub" style="margin-bottom:12px">${t('toolHow')}</p><p class="center"><b>${t('toolCostLbl')}:</b> ${x.cost?num(x.cost)+' '+t('pts'):t('toolFree')}</p>${status}</div>`);
 }
 injectToolExtra(x);
}
function generate(){
 const x=window._tool;if(!S.user){msg('m',t('loginFirst'),false);return;}if(x.enabled===false){msg('m',t('toolOff'),false);return;}if(!allowedTool(x.id)){msg('m',t('toolNotInPlan'),false);return;}const proj=document.getElementById('project').value.trim();
 if(!proj){msg('m',t('fill'),false);const _p=document.getElementById('project');if(_p){_p.focus();_p.scrollIntoView({behavior:'smooth',block:'center'});}return;}
 if(S.credits<x.cost){msg('m',t('noCredits'),false);return;}
 S.credits-=x.cost;const _acc=currentAccount();if(_acc){_acc.credits=S.credits;_acc.lastActivity=new Date().toISOString().slice(0,10);const _u=(_acc.used||[]).find(u=>u[0]===x.id);if(_u)_u[1]++;else _acc.used.push([x.id,1]);}S.history.push({tool:x.id,project:proj,cost:x.cost,date:new Date().toISOString().slice(0,10)});syncAccount();save(S);
 const descEl=document.getElementById('desc'),toneEl=document.getElementById('tone');
 const lines=toolOutput(x,proj,descEl?descEl.value.trim():'',toneEl?toneEl.value:'');
 window._lastResult=lines.join('\n');
 const r=document.getElementById('result');
 r.innerHTML=`<b>${t('resultDemo')}</b><br>${lines.map(esc).join('<br>')}<br><span class="small">${t('deducted')} ${num(x.cost)} ${t('pts')} · ${t('balanceNow')}: ${num(S.credits)}</span><div class="result-actions"><button type="button" class="btn" onclick="copyResult()">${t('copyResult')}</button><button type="button" class="ghost" onclick="exportResult()">${t('exportTxt')}</button></div>`;
 r.className='result show';r.scrollIntoView({behavior:'smooth',block:'start'});document.getElementById('bal').textContent=num(S.credits);msg('m','',true);document.getElementById('m').className='msg';
}
function initPlans(){chrome('plans');document.getElementById('plansGrid').innerHTML=plansList().map(planCard).join('');}
function initCheckout(){
 chrome('plans');
 const p=plan(new URLSearchParams(location.search).get('plan')||'pro');window._plan=p;
 const pn=S.paymentNumbers||{};
 const manual=[[t('vodafone'),pn.vodafone],[t('instapay'),pn.instapay],[t('orangeMoney'),pn.orange||pn.jordan],[t('bankTransfer'),pn.bank||t('bankAsk')]];
 const g=S.gateways||{};const gw=[];
 [['stripe','Stripe'],['edfapay','EdfaPay']].forEach(x=>{const v=g[x[0]]||{};if(v.enabled&&v.monthlyLink)gw.push(`<a class="btn" target="_blank" rel="noopener" href="${esc(v.monthlyLink)}">${t('payWith')} ${x[1]} — ${t('monthlyLink')}</a>`);if(v.enabled&&v.yearlyLink)gw.push(`<a class="ghost" target="_blank" rel="noopener" href="${esc(v.yearlyLink)}">${t('payWith')} ${x[1]} — ${t('yearlyLink')}</a>`);});
 document.getElementById('sum').innerHTML=`<b>${esc(p[L()])}</b> — ${p.price?num(p.price)+' '+t('egp')+' '+t('per'):t('agree')} · ${num(p.credits)} ${t('planCredits')}<br><span class="small">${t('payManual')}</span><br>`+manual.filter(x=>x[1]).map(x=>esc(x[0])+': <b dir="ltr">'+esc(x[1])+'</b>').join('<br>')+(gw.length?`<div class="result-actions">${gw.join('')}</div>`:'');
 const sum=document.getElementById('sum');
 if(sum&&!document.getElementById('payMethod'))sum.insertAdjacentHTML('afterend',`<label>${t('method')}</label><select id="payMethod">${['vodafone','instapay','orange','bank','stripe','edfapay'].map(m=>`<option value="${m}">${methodLabel(m)}</option>`).join('')}</select>`);
}
function receiptPreview(input){const f=input.files&&input.files[0];const box=document.getElementById('receiptPreview');if(!box)return;if(!f){box.innerHTML='';return;}const url=URL.createObjectURL(f);box.innerHTML=`<img class="receipt-img" src="${url}" alt=""><p class="small">${t('receiptSaved')}</p>`;}
function receiptDataUrl(file){return new Promise(res=>{try{const img=new Image();const url=URL.createObjectURL(file);img.onload=()=>{try{const scale=Math.min(1,1200/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.82));}catch(e){res('');}};img.onerror=()=>res('');img.src=url;}catch(e){res('');}});}
async function checkoutSubmit(){
 if(!S.user||!currentAccount()||currentAccount().approvalStatus!=='approved'){msg('m',t('loginFirst'),false);return false;}
 if(!window._plan||!window._plan.price){msg('m',t('growthAgree'),false);return false;}
 if(S.payments.some(p=>p.status==='pending'&&p.email===S.user.email)){msg('m',t('pendingPaymentExists'),false);return false;}
 const sender=document.getElementById('sender').value.trim();const file=document.getElementById('receipt').files[0];
 if(!sender||!file){msg('m',t('needReceipt'),false);return;}
 if(!/^[+0-9][0-9 ]{9,}$/.test(sender)||(file.type&&!file.type.startsWith('image/'))||file.size>5*1024*1024){msg('m',t('badReceipt'),false);return;}
 const fp=[file.name,file.size,file.lastModified||0].join('|');
 if(S.payments.some(p=>p.email===S.user.email&&p.receiptFp===fp)){msg('m',t('dupReceipt'),false);return;}
 const p=window._plan;
 const receiptImg=await receiptDataUrl(file);S.payments.push({id:'p'+Date.now(),customer:S.user.name,email:S.user.email,sender:sender,receiptName:file.name,receiptImg:receiptImg,receiptFp:fp,date:new Date().toISOString().slice(0,10),plan:p.id,amount:p.price,status:'pending',temp:Math.min(10,p.credits||10),method:(document.getElementById('payMethod')||{}).value||'vodafone'});
 S.plan=p.id;S.planStatus='pending';const _temp=Math.min(10,p.credits||10);S.credits+=_temp;S.totalCredits=(Number(S.totalCredits)||0)+_temp;syncAccount();save(S);
 msg('m',t('tempOk'),true);
 document.getElementById('goDash').style.display='inline-flex';
}
function initAccount(){
 chrome('');
 const el=document.getElementById('accInfo');
 const actions=document.getElementById('accActions');
 if(actions)actions.hidden=!S.user;
 if(!S.user){el.innerHTML=`<p class="center"><b>${t('loginFirst')}</b></p><p class="center" style="margin-top:12px"><a class="btn" href="login.html">${t('login')}</a> <a class="ghost" href="register.html">${t('create')}</a></p><p class="sub center">${t('freePointsNote')}</p>`;return;}
 const used=(S.history||[]).reduce((a,h)=>a+(Number(h.cost)||0),0);
 const hist=(S.history||[]).slice().reverse().slice(0,10);
 el.innerHTML=`<p class="center"><b>${esc(S.user.name)}</b><br><span class="small" dir="ltr">${esc(S.user.email)}</span></p>
 <p class="center">${t('currentPlan')}: <b>${S.plan?esc(plan(S.plan)[L()]):t('trial')}</b>${S.planStatus?' — '+(S.planStatus==='pending'?t('pending'):t('active')):''}</p>
 <div class="admin-stats" style="margin-top:16px">
 <div class="card admin-stat"><p>${t('freePoints')}</p><div class="stat">${num(50)}</div><p>${t('freePointsNote')}</p></div>
 <div class="card admin-stat"><p>${t('usedPoints')}</p><div class="stat">${num(used)}</div><p>${t('pts')}</p></div>
 <div class="card admin-stat"><p>${t('remainingPoints')}</p><div class="stat">${num(Math.min(S.credits,Math.max(Number(S.totalCredits)||0,S.credits)))}</div><p>${t('totalPoints')}: ${num(Math.max(Number(S.totalCredits)||0,S.credits))} ${t('pts')}</p></div></div>
 <div class="ptop" style="margin-top:18px"><b>${t('yourActivity')}</b></div>
 ${hist.length?hist.map(h=>`<div class="row"><span><b>${esc(tool(h.tool)[L()][0])}</b><small>${esc(h.project||'')}</small></span><span class="pts">-${num(h.cost)} ${t('pts')}</span></div>`).join(''):`<p class="sub">${t('noActivity')}</p>`}`;
 el.innerHTML+=supportFormHtml();
}
function resetDemo(){if(typeof confirm==='function'&&!confirm(t('confirmReset')))return;try{sessionStorage.removeItem('sellora-admin-session');}catch(e){}const keep={lang:S.lang,theme:S.theme};S=Object.assign(defState(),keep);save(S);location.reload();}
function logoutAll(){try{sessionStorage.removeItem('sellora-admin-session');}catch(e){}if(S.user){logout();return;}location.href='index.html';}
function logout(){syncAccount();S.user=null;S.credits=0;S.totalCredits=0;S.plan=null;S.planStatus=null;S.history=[];save(S);location.href='index.html';}
function initTutorials(){
 chrome('video');
 document.getElementById('mainVideo').innerHTML=videoEmbed(mainVideo());
 document.getElementById('toolVids').innerHTML=toolsList().map(x=>{
   const vids=S.videos.filter(v=>v.tool===x.id&&v.active!==false);
   return `<div class="card"><span class="icon">${x.icon}</span><b>${esc(x[L()][0])}</b><p>${vids.length?num(vids.length)+' '+(L()==='ar'?'فيديو شرح':'explainer videos'):t('watch')}</p><a class="ghost" href="tool.html?id=${x.id}">${t('useTool')}</a></div>`;
 }).join('');
}
/* admin v2 — demo preview only, everything saved in localStorage */
const ADMIN_SECTIONS=[['overview','overview'],['payments','navPayments'],['subscribers','subscribers'],['sales','sales'],['transactions','transactions'],['plans','plans'],['tools','tools'],['videos','navVideos'],['paynums','payNums'],['ai','navAi'],['tracking','tracking'],['brand','brandSettings'],['support','support'],['bookings','bookings'],['library','library'],['templates','templates'],['settings','settings']];
let adminSection='overview',adminVideoTool='analysis-identity',editingVideo=null;
function initAdmin(){
 if(!adminSessionOk()){location.replace('login.html');return;}
 chrome('');
 const h=(location.hash||'').replace('#','');
 if(ADMIN_SECTIONS.some(x=>x[0]===h))adminSection=h;
 renderAdmin();
}
function showAdmin(id){
 if(!ADMIN_SECTIONS.some(x=>x[0]===id))id='overview';
 adminSection=id;editingVideo=null;adminUserDetail=null;
 try{location.hash=id;}catch(e){}
 renderAdmin();
}
function adminHead(noteKey){return `<p class="sub" style="margin-bottom:8px">${t(noteKey)}</p>`;}
function renderAdmin(){
 const nav=document.getElementById('adminNav'),main=document.getElementById('adminMain');
 if(!nav||!main)return;
 nav.innerHTML=`<div class="admin-side-title">${t('admin')}</div>`+ADMIN_SECTIONS.map(x=>`<button class="admin-nav ${adminSection===x[0]?'on':''}" onclick="showAdmin('${x[0]}')">${t(x[1])}</button>`).join('');
 const builders={overview:overviewHtml,payments:paymentsHtml,subscribers:subscribersHtml,sales:salesHtml,transactions:transactionsHtml,plans:plansAdminHtml,tools:toolsAdminHtml,videos:videosHtml,paynums:payNumsHtml,ai:aiHtml,tracking:trackingHtml,brand:brandHtml,support:supportHtml,bookings:bookingsHtml,library:libraryHtml,templates:templatesHtml,settings:settingsHtml};
 main.innerHTML=builders[adminSection]();
 if(adminSection==='payments'||adminSection==='overview')renderPayments();
 if(adminSection==='subscribers')renderSubList();
 if(adminSection==='sales')renderSalesList();
 if(adminSection==='transactions')renderTransList();
 if(adminSection==='videos'||adminSection==='settings')renderVideos();
}
function paymentRow(p,actions){
 const st=p.status==='approved'?t('stApproved'):p.status==='rejected'?t('stRejected'):t('stPending');
 return `<div class="row">${p.receiptImg?`<a href="${p.receiptImg}" target="_blank" rel="noopener" title="${t('viewReceipt')}"><img class="receipt-thumb" src="${p.receiptImg}" alt="${t('viewReceipt')}"></a>`:''}<span><b>${esc(custName(p.customer))}</b><small>${esc(plan(p.plan)[L()])} · ${num(p.amount)} ${t('egp')}${p.method?' · '+esc(methodLabel(p.method)):''}${p.sender?' · '+esc(p.sender):''}${p.receiptName?' · '+esc(p.receiptName):''}${p.date?' · '+esc(p.date):''}</small></span><span class="admin-actions">${actions?`<button class="btn" onclick="decide('${p.id}',true)">${t('approve')}</button><button class="ghost" onclick="decide('${p.id}',false)">${t('reject')}</button>`:`<span class="badge">${st}</span>`}</span></div>`;
}
function overviewHtml(){
 const revenue=S.payments.filter(p=>p.status==='approved').reduce((a,p)=>a+(Number(p.amount)||0),0);
 const pending=S.payments.filter(p=>p.status==='pending').length;
 const active=S.subscribers.filter(x=>x.status==='active').length;
 const u=usageStats();
 const card=(label,val,sub)=>`<div class="card admin-stat"><p>${label}</p><div class="stat">${val}</div><p>${sub}</p></div>`;
 return `<h2>${t('overview')}</h2>${adminHead('overviewNote')}
 <div class="admin-stats acc-stats">${card(t('revenue'),num(revenue)+' '+t('egp'),t('stApproved'))}${card(t('subscribers'),num(S.subscribers.length),num(active)+' '+t('activeSubs'))}${card(t('pendingPay'),num(pending),t('stPending'))}${card(t('aiUsage'),num(u.count),t('estCost')+': '+u.cost+' '+t('usd'))}</div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('latestPay')}</b><button class="ghost" onclick="showAdmin('payments')">${t('payments')}</button></div><div id="payList"></div></div>
`;
}
function paymentsHtml(){
 const decided=S.payments.filter(p=>p.status!=='pending');
 const revenue=S.payments.filter(p=>p.status==='approved').reduce((a,p)=>a+(Number(p.amount)||0),0);
 return `<h2>${t('navPayments')}</h2>${adminHead('paymentsNote')}
 <div class="admin-stats"><div class="card admin-stat"><p>${t('totalLbl')}</p><div class="stat">${num(S.payments.length)}</div></div><div class="card admin-stat"><p>${t('pendingCount')}</p><div class="stat">${num(S.payments.filter(p=>p.status==='pending').length)}</div></div><div class="card admin-stat"><p>${t('approvedCount')}</p><div class="stat">${num(S.payments.filter(p=>p.status==='approved').length)}</div></div><div class="card admin-stat"><p>${t('revenue')}</p><div class="stat">${num(revenue)} ${t('egp')}</div></div></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('pendingPay')}</b><span class="badge">${num(S.payments.filter(p=>p.status==='pending').length)}</span></div><div id="payList"></div></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('decided')}</b><button class="ghost" onclick="exportTransCsv()">${t('exportCsv')}</button></div>${decided.length?decided.map(p=>paymentRow(p,false)).join(''):`<p class="sub">${t('noDecided')}</p>`}</div>
 ${gatewayHtml()}`;
}
function renderPayments(){
 const el=document.getElementById('payList');if(!el)return;
 const pend=S.payments.filter(p=>p.status==='pending');
 el.innerHTML=pend.length?pend.map(p=>paymentRow(p,true)).join(''):`<p class="sub">${t('noPayments')}</p>`;
}
function decide(id,ok){
 const p=S.payments.find(x=>x.id===id);if(!p||p.status!=='pending')return false;
 p.status=ok?'approved':'rejected';
 const acc=p.email?S.subscribers.find(u=>String(u.email||'').toLowerCase()===String(p.email).toLowerCase()):null;
 if(acc){
   if(ok){const _add=Math.max(0,plan(p.plan).credits-(p.temp||0));acc.credits=(Number(acc.credits)||0)+_add;acc.totalCredits=(Number(acc.totalCredits)||0)+_add;acc.plan=p.plan;acc.planStatus='active';acc.status='active';}
   else{const _sub=Math.min(Number(acc.credits)||0,p.temp||0);acc.credits-=_sub;acc.totalCredits=Math.max(acc.credits,(Number(acc.totalCredits)||0)-_sub);if(acc.plan===p.plan){acc.plan=null;acc.planStatus=null;}}
   if(S.user&&String(S.user.email).toLowerCase()===String(p.email).toLowerCase()){S.credits=acc.credits;S.totalCredits=acc.totalCredits;S.plan=acc.plan;S.planStatus=acc.planStatus;}
 }
 save(S);renderAdmin();msg('m',ok?t('approved'):t('rejected'),ok);return true;
}
let adminUserDetail=null;
function subscribersHtml(){
 if(adminUserDetail){
   const x=S.subscribers.find(u=>u.id===adminUserDetail);
   if(x){
     const used=x.used||[];const total=toolsList(true).length;
     const runs=used.reduce((a,u)=>a+u[1],0);const pct=total?Math.round(used.length/total*100):0;
     const o=x.onboarding||{};
     return `<h2>${t('subscribers')}</h2>${adminHead('subscribersNote')}
     <div class="panel admin-panel"><div class="ptop"><b>${esc(L()==='ar'?x.nameAr:x.nameEn)}</b>
     <button class="ghost" onclick="adminUserDetail=null;renderAdmin()">${t('backUsers')}</button></div>
     <p class="admin-note" dir="ltr">${esc(x.email||'')}</p>
     <p class="admin-note">${x.plan?esc(plan(x.plan)[L()]):t('trialStatus')} · ${num(x.credits)} ${t('pts')} · ${t('statusLbl')}: ${t({active:'active',flagged:'flagged',pending:'stPending',rejected:'stRejected'}[userStatusKey(x)]||'active')}</p>
     <p class="admin-note">${t('joined')}: ${esc(x.joined||'—')} · ${t('lastActivity')}: ${esc(x.lastActivity||'—')}</p>
     ${o.level?`<p class="admin-note">${t('level')}: ${t(o.level)}${o.brandName?' · '+esc(o.brandName):''}${o.country?' · '+esc(o.country):''}</p>`:''}
     <p class="admin-note">${t('progressLbl')}: ${num(used.length)}/${num(total)} (${num(pct)}%) · ${num(runs)} ${t('usageCount')}</p>
     <div class="bar"><i style="width:${pct}%"></i></div>
     <div class="ptop" style="margin-top:16px"><b>${t('userTools')}</b></div>
     ${used.length?used.map(u=>`<div class="row"><span><b>${esc(tool(u[0])[L()][0])}</b></span><span class="pts">${num(u[1])} ${t('timesUsed')}</span></div>`).join(''):`<p class="sub">${t('noHistory')}</p>`}
     <h3 class="admin-h3">${t('editUser')}</h3>
     <label>${t('name')}</label><input id="eu-name" value="${esc(L()==='ar'?x.nameAr:x.nameEn)}">
     <label>${t('plans')}</label><select id="eu-plan">${planOptions(x.plan,true)}</select>
     <label>${t('credits')}</label><input id="eu-credits" type="number" min="0" inputmode="numeric" value="${Number(x.credits)||0}">
     <label>${t('statusLbl')}</label><select id="eu-status">${statusOptions(userStatusKey(x))}</select>
     <div class="admin-actions" style="margin-top:16px"><button class="btn" onclick="saveUserAdmin('${x.id}')">${t('save')}</button><button class="ghost" onclick="deleteUserAdmin('${x.id}')">${t('deleteUser')}</button></div>
     </div>`;
   }
 }
 const pendingAcc=S.subscribers.filter(x=>x.approvalStatus==='pending');
 return `<h2>${t('subscribers')}</h2>${adminHead('subscribersNote')}
 <div class="admin-stats"><div class="card admin-stat"><p>${t('totalUsers')}</p><div class="stat">${num(S.subscribers.length)}</div><p>${t('subscribers')}</p></div>
 <div class="card admin-stat"><p>${t('activeSubs')}</p><div class="stat">${num(S.subscribers.filter(x=>x.status==='active'&&x.approvalStatus==='approved').length)}</div><p>${t('active')}</p></div>
 <div class="card admin-stat"><p>${t('pendingAccounts')}</p><div class="stat">${num(pendingAcc.length)}</div><p>${t('stPending')}</p></div></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('pendingAccounts')}</b><span class="badge">${num(pendingAcc.length)}</span></div>
 <p class="admin-note">${t('pendingAccountsLead')}</p>
 ${pendingAcc.length?pendingAcc.map(x=>`<div class="row"><span><b>${esc(L()==='ar'?x.nameAr:x.nameEn)}</b><small dir="ltr">${esc(x.email||'')}</small></span><span class="admin-actions"><button class="btn" onclick="decideAccount('${x.id}',true)">${t('approve')}</button><button class="ghost" onclick="decideAccount('${x.id}',false)">${t('reject')}</button></span></div>`).join(''):`<p class="sub">${t('pendingAccountsEmpty')}</p>`}</div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('addUser')}</b><button class="ghost" onclick="exportUsersCsv()">${t('exportCsv')}</button></div>
 <label>${t('name')}</label><input id="nu-name">
 <label>${t('email')}</label><input id="nu-email" dir="ltr" type="email">
 <label>${t('plans')}</label><select id="nu-plan">${planOptions('',true)}</select>
 <label>${t('credits')}</label><input id="nu-credits" type="number" min="0" inputmode="numeric" value="20">
 <label>${t('statusLbl')}</label><select id="nu-status">${statusOptions('active')}</select>
 <button class="btn admin-save" onclick="addUserAdmin()">${t('addUser')}</button></div>
 <div class="panel admin-panel"><label>${t('searchSub')}</label><input id="subSearch" oninput="renderSubList(this.value)">
 <label>${t('filterPlan')}</label><select id="subPlanFilter" onchange="subFilter.plan=this.value;renderSubList()"><option value="all">${t('all')}</option>${planOptions('__none__',true)}</select>
 <label>${t('filterStatus')}</label><select id="subStatusFilter" onchange="subFilter.status=this.value;renderSubList()"><option value="all">${t('all')}</option>${statusOptions('')}</select>
 <div class="ptop" style="margin-top:16px"><b>${t('latestUsers')}</b><span class="badge">${num(S.subscribers.length)}</span></div><div id="subList"></div></div>`;
}
function renderSubList(q){
 const el=document.getElementById('subList');if(!el)return;
 if(q===undefined){const inp=document.getElementById('subSearch');q=inp?inp.value:'';}
 q=String(q||'').trim().toLowerCase();
 const pf=document.getElementById('subPlanFilter'),sf=document.getElementById('subStatusFilter');
 const planF=pf?pf.value:subFilter.plan,statusF=sf?sf.value:subFilter.status;
 const list=S.subscribers.filter(x=>{
   const hay=((x.nameAr||'')+' '+(x.nameEn||'')+' '+(x.email||'')).toLowerCase();
   return (!q||hay.includes(q))&&(planF==='all'||(planF===''?!x.plan:x.plan===planF))&&(statusF==='all'||userStatusKey(x)===statusF);
 });
 el.innerHTML=list.length?list.map(x=>{
   const name=L()==='ar'?x.nameAr:x.nameEn;
   const st=x.approvalStatus==='pending'?`<span class="badge">${t('stPending')}</span>`:x.approvalStatus==='rejected'?`<span class="badge badge-flag">${t('stRejected')}</span>`:x.status==='flagged'?`<span class="badge badge-flag">${t('flagged')} — ${t(x.flag||'rejectedReceipt')}</span>`:`<span class="badge">${t('active')}</span>`;
   return `<div class="row"><span><b>${esc(name)}</b><small dir="ltr">${esc(x.email||'')}</small><small>${x.plan?esc(plan(x.plan)[L()]):t('trialStatus')} · ${num(x.credits)} ${t('pts')}${x.joined?' · '+t('joined')+' '+esc(x.joined):''}</small></span>
   <span class="admin-actions">${st}<button class="btn" onclick="adminUserDetail='${x.id}';renderAdmin()">${t('viewUser')}</button><button class="ghost" onclick="adminUserDetail='${x.id}';renderAdmin()">${t('edit')}</button><button class="ghost" onclick="deleteUserAdmin('${x.id}')">${t('del')}</button></span></div>`;
 }).join(''):`<p class="sub">${t('noSubs')}</p>`;
}
function plansAdminHtml(embedded){
 const activeSel=(id,val)=>`<label>${t('statusLbl')}</label><select id="${id}"><option value="1" ${val!==false?'selected':''}>${t('on')}</option><option value="0" ${val===false?'selected':''}>${t('off')}</option></select>`;
 return `${embedded?`<h3 class="admin-h3">${t('plans')}</h3><p class="admin-note">${t('plansNote')}</p>`:`<h2>${t('plans')}</h2>${adminHead('plansNote')}`}
 <div class="panel admin-panel"><div class="ptop"><b>${t('addPlan')}</b></div>
 <label>${t('planNameAr')}</label><input id="newplan-ar">
 <label>${t('planNameEn')}</label><input id="newplan-en">
 <label>${t('price')} (${t('egp')})</label><input id="newplan-price" type="number" min="0" inputmode="numeric">
 <label>${t('planCredits')}</label><input id="newplan-credits" type="number" min="1" inputmode="numeric" value="20">
 ${activeSel('newplan-active',true)}
 <button class="btn admin-save" onclick="addPlan()">${t('addPlan')}</button></div>
 <div class="admin-grid">`+plansList(true).map(p=>`
 <div class="card admin-card"><b>${esc(p[L()])}</b><p class="admin-note">${esc(planFeature(p))} · ${num(p.credits)} ${t('planCredits')} · ${num(planToolIds(p.id).length)} ${t('tools')}</p>
 <label>${t('planNameAr')}</label><input id="planar-${p.id}" value="${esc(p.ar)}">
 <label>${t('planNameEn')}</label><input id="planen-${p.id}" value="${esc(p.en)}">
 <label>${t('price')} (${t('egp')})</label><input id="price-${p.id}" type="number" min="0" inputmode="numeric" value="${p.price}">
 <label>${t('planCredits')}</label><input id="credits-${p.id}" type="number" min="1" inputmode="numeric" value="${p.credits}">
 ${activeSel('planactive-'+p.id,p.active)}
 <button class="btn admin-save" onclick="savePlan('${p.id}')">${t('save')}</button>
 <details class="admin-tool-details"><summary><b>${t('planToolsLbl')} (${num(planToolIds(p.id).length)})</b></summary>
 ${toolsList(true).map(x=>`<label class="admin-switch"><input type="checkbox" class="plantool-${p.id}" value="${x.id}" ${planToolIds(p.id).includes(x.id)?'checked':''}><span>${esc(x[L()][0])}</span></label>`).join('')}
 <button class="btn admin-save" onclick="savePlanTools('${p.id}')">${t('save')}</button></details>
 <button class="ghost admin-save" onclick="deletePlan('${p.id}')">${t('deletePlan')}</button></div>`).join('')+`</div>`;
}
function addPlan(data){
 const d=data||{ar:document.getElementById('newplan-ar').value.trim(),en:document.getElementById('newplan-en').value.trim(),
   price:Number(document.getElementById('newplan-price').value||0),credits:Number(document.getElementById('newplan-credits').value),
   active:document.getElementById('newplan-active').value==='1'};
 if(!String(d.ar||'').trim()||!String(d.en||'').trim()){msg('m',t('needNames'),false);return false;}
 const price=Math.round(Number(d.price)||0),credits=Math.round(Number(d.credits));
 if(price<0||!isFinite(credits)||credits<1){msg('m',t('fill'),false);return false;}
 const id='plan-'+Date.now()+'-'+Math.random().toString(36).slice(2,7);
 S.customPlans.push({id:id,ar:String(d.ar).trim(),en:String(d.en).trim(),price:price,credits:credits,active:d.active!==false});
 save(S);renderAdmin();msg('m',t('saved'),true);return id;
}
function deletePlan(id){if(typeof confirm==='function'&&!confirm(t('confirmDelete')))return false;
 S.customPlans=(S.customPlans||[]).filter(p=>p.id!==id);
 if(!S.deletedPlans.includes(id))S.deletedPlans.push(id);
 delete S.planOverrides[id];
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function savePlan(id,price,credits,data){
 if(data===undefined&&price!==undefined&&typeof price==='object'){data=price;price=undefined;}
 if(price===undefined){
   const d=data||{ar:document.getElementById('planar-'+id).value.trim(),en:document.getElementById('planen-'+id).value.trim(),
     price:Number(document.getElementById('price-'+id).value),credits:Number(document.getElementById('credits-'+id).value),
     active:document.getElementById('planactive-'+id).value==='1'};
   if(!String(d.ar||'').trim()||!String(d.en||'').trim()){msg('m',t('needNames'),false);return false;}
   price=Math.round(Number(d.price));credits=Math.round(Number(d.credits));
   if(!isFinite(price)||!isFinite(credits)||price<0||credits<1){msg('m',t('fill'),false);return false;}
   S.planOverrides[id]={ar:String(d.ar).trim(),en:String(d.en).trim(),price:price,credits:credits,active:d.active!==false};
 }else{
   price=Math.round(Number(price));credits=Math.round(Number(credits));
   if(!isFinite(price)||!isFinite(credits)||price<0||credits<1){msg('m',t('fill'),false);return false;}
   S.planOverrides[id]=Object.assign({},S.planOverrides[id],{price:price,credits:credits});
 }
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function toolsAdminHtml(embedded){
 const list=toolsList(true);
 return `${embedded?`<h3 class="admin-h3">${t('tools')} (${num(list.length)})</h3><p class="admin-note">${t('toolsNote')}</p>`:`<h2>${t('tools')} (${num(list.length)})</h2>${adminHead('toolsNote')}`}
 <div class="panel admin-panel"><div class="ptop"><b>${t('addTool')}</b></div>
 <label>${t('toolNameAr')}</label><input id="newtool-ar">
 <label>${t('toolNameEn')}</label><input id="newtool-en">
 <label>${t('toolDescAr')}</label><input id="newtool-descar">
 <label>${t('toolDescEn')}</label><input id="newtool-descen">
 <label>${t('toolCost')}</label><input id="newtool-cost" type="number" min="0" inputmode="numeric" value="10">
 <label class="admin-switch"><input id="newtool-on" type="checkbox" checked><span>${t('on')} / ${t('off')}</span></label>
 <button class="btn admin-save" onclick="addTool()">${t('addTool')}</button>
 <p class="admin-note">${t('coreToolNote')}</p></div>
 <div class="panel admin-panel">`+list.map(x=>{
  const custom=(S.customTools||[]).some(c=>c.id===x.id);
  return `<details class="admin-tool-details"><summary><b>${esc(x[L()][0])}</b> · ${num(x.cost)} ${t('pts')} · ${x.enabled===false?t('off'):t('on')}</summary>
 <label>${t('toolNameAr')}</label><input id="toolar-${x.id}" value="${esc(x.ar[0])}">
 <label>${t('toolNameEn')}</label><input id="toolen-${x.id}" value="${esc(x.en[0])}">
 <label>${t('toolDescAr')}</label><input id="tooldescar-${x.id}" value="${esc(x.ar[1])}">
 <label>${t('toolDescEn')}</label><input id="tooldescen-${x.id}" value="${esc(x.en[1])}">
 <label>${t('toolCost')}</label><input id="cost-${x.id}" type="number" min="0" inputmode="numeric" value="${x.cost}">
 <label class="admin-switch"><input id="on-${x.id}" type="checkbox" ${x.enabled===false?'':'checked'}><span>${t('on')} / ${t('off')}</span></label>
 <div class="admin-actions" style="margin-top:14px"><button class="btn" onclick="saveTool('${x.id}')">${t('save')}</button>${custom?`<button class="ghost" onclick="deleteTool('${x.id}')">${t('deleteTool')}</button>`:''}</div>
 </details>`;}).join('')+`</div>`;
}
function addTool(data){
 const d=data||{ar:document.getElementById('newtool-ar').value.trim(),en:document.getElementById('newtool-en').value.trim(),
   descAr:document.getElementById('newtool-descar').value.trim(),descEn:document.getElementById('newtool-descen').value.trim(),
   cost:Number(document.getElementById('newtool-cost').value),enabled:document.getElementById('newtool-on').checked};
 if(!String(d.ar||'').trim()||!String(d.en||'').trim()){msg('m',t('needNames'),false);return false;}
 const cost=Math.round(Number(d.cost));
 if(!isFinite(cost)||cost<0){msg('m',t('fill'),false);return false;}
 const id='tool-'+Date.now()+'-'+Math.random().toString(36).slice(2,7);
 S.customTools.push({id:id,icon:'✦',cost:cost,enabled:d.enabled!==false,
   ar:[String(d.ar).trim(),String(d.descAr||'')],en:[String(d.en).trim(),String(d.descEn||'')]});
 save(S);renderAdmin();msg('m',t('saved'),true);return id;
}
function deleteTool(id){if(typeof confirm==='function'&&!confirm(t('confirmDelete')))return false;
 const before=(S.customTools||[]).length;
 S.customTools=(S.customTools||[]).filter(x=>x.id!==id);
 if(S.customTools.length===before)return false;
 S.videos=S.videos.filter(v=>v.tool!==id);
 delete S.toolOverrides[id];
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function saveTool(id,cost,enabled,data){
 if(data===undefined&&cost!==undefined&&typeof cost==='object'){data=cost;cost=undefined;}
 if(cost===undefined){
   const d=data||{nameAr:document.getElementById('toolar-'+id).value.trim(),nameEn:document.getElementById('toolen-'+id).value.trim(),
     descAr:document.getElementById('tooldescar-'+id).value.trim(),descEn:document.getElementById('tooldescen-'+id).value.trim(),
     cost:Number(document.getElementById('cost-'+id).value),enabled:document.getElementById('on-'+id).checked};
   if(!String(d.nameAr||'').trim()||!String(d.nameEn||'').trim()){msg('m',t('needNames'),false);return false;}
   cost=Math.round(Number(d.cost));
   if(!isFinite(cost)||cost<0){msg('m',t('fill'),false);return false;}
   S.toolOverrides[id]={cost:cost,enabled:d.enabled!==false,nameAr:String(d.nameAr).trim(),nameEn:String(d.nameEn).trim(),
     descAr:String(d.descAr||''),descEn:String(d.descEn||'')};
 }else{
   cost=Math.round(Number(cost));
   if(!isFinite(cost)||cost<0){msg('m',t('fill'),false);return false;}
   S.toolOverrides[id]=Object.assign({},S.toolOverrides[id],{cost:cost,enabled:!!enabled});
 }
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function videoRow(v){
 const kind=v.kind==='file'?t('kindFile')+(v.fileName?' · '+esc(v.fileName):''):t('kindLink');
 const preview=resolveVideoUrl(v)?`<div class="video admin-video">${videoEmbed(resolveVideoUrl(v))}</div>`:`<p class="admin-note">${t('fileDemoNote')}</p>`;
 return `<div class="admin-vid"><div class="row"><span><b>${esc(v.title)}</b><small>${v.tool==='main'?t('mainVideo'):esc(tool(v.tool)[L()][0])} · ${kind}</small></span>
 <span class="admin-actions"><button class="ghost" aria-label="${t('up')}" onclick="moveVideo('${v.id}',-1)">↑</button><button class="ghost" aria-label="${t('down')}" onclick="moveVideo('${v.id}',1)">↓</button><button class="ghost" onclick="toggleVideo('${v.id}')">${v.active===false?t('off'):t('on')}</button>${v.tool!=='main'?`<button class="ghost" onclick="editVideo('${v.id}')">${t('edit')}</button>`:''}<button class="ghost" onclick="delVideo('${v.id}')">${t('del')}</button></span></div>${preview}</div>`;
}
function videosHtml(embedded){
 const main=S.videos.find(v=>v.tool==='main');
 const toolSection=x=>{
   const list=S.videos.filter(v=>v.tool===x.id);
   const editing=editingVideo&&list.some(v=>v.id===editingVideo);
   return `<details class="admin-tool-details" ${adminVideoTool===x.id&&editing?'open':''}>
   <summary><b>${esc(x[L()][0])}</b> (${num(list.length)} ${t('videoCount')})</summary>
   ${list.length?list.map(videoRow).join(''):`<p class="sub">${t('noToolVideos')}</p>`}
   <label>${t('vTitle')}</label><input id="vt-${x.id}">
   <label>${t('uploadFile')}</label><input id="vf-${x.id}" type="file" accept="video/mp4,video/webm,.mp4,.webm">
   <p class="admin-or">${t('orLink')}</p>
   <label>${t('vUrl')}</label><input id="vu-${x.id}" dir="ltr" placeholder="https://www.youtube.com/watch?v=...">
   <label class="admin-switch"><input id="va-${x.id}" type="checkbox" checked><span>${t('on')} / ${t('off')}</span></label>
   <p class="admin-note">${t('fileDemoNote')}</p>
   <div class="admin-actions" style="margin-top:14px"><button class="btn" onclick="addVideoForTool('${x.id}')">${editing?t('save'):t('addVideoForTool')}</button>${editing?`<button class="ghost" onclick="editingVideo=null;renderAdmin()">${t('cancelEdit')}</button>`:''}</div>
   </details>`;
 };
 return `${embedded?`<h3 class="admin-h3">${t('navVideos')}</h3><p class="admin-note">${t('videosNote')}</p>`:`<h2>${t('navVideos')}</h2>${adminHead('videosNote')}`}
 <div class="panel admin-panel"><div class="ptop"><b>${t('mainVideo')}</b><span class="badge">${t('home')}</span></div>
 ${main?videoRow(main):`<div class="video admin-video">${videoEmbed('video.mp4')}</div>`}
 <label>${t('vTitle')}</label><input id="mvTitle" value="${main?esc(main.title):''}">
 <label>${t('uploadFile')}</label><input id="mvFile" type="file" accept="video/mp4,video/webm,.mp4,.webm">
 <p class="admin-or">${t('orLink')}</p>
 <label>${t('vUrl')}</label><input id="mvUrl" dir="ltr" placeholder="https://www.youtube.com/watch?v=..." value="${main&&main.kind!=='file'?esc(main.url||''):''}">
 <p class="admin-note">${t('fileDemoNote')}</p>
 <button class="btn admin-save" onclick="saveMainVideo()">${t('saveMain')}</button></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('videosPerTool')}</b><span class="badge">${num(toolsList(true).length)}</span></div>
 ${toolsList(true).map(toolSection).join('')}</div>`;
}
function renderVideos(){/* grouped per-tool list renders inside videosHtml */}
function addVideoForTool(toolId){
 adminVideoTool=toolId;
 const fileEl=document.getElementById('vf-'+toolId);
 return addVideo({tool:toolId,title:document.getElementById('vt-'+toolId).value.trim(),
   url:document.getElementById('vu-'+toolId).value.trim(),
   file:fileEl&&fileEl.files?fileEl.files[0]:null,
   active:document.getElementById('va-'+toolId).checked});
}
function toggleVideo(id){
 const v=S.videos.find(x=>x.id===id);if(!v)return false;
 v.active=v.active===false?true:false;
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function readVideoForm(prefix){
 const fileEl=document.getElementById(prefix+'File');
 return{title:document.getElementById(prefix+'Title').value.trim(),url:document.getElementById(prefix+'Url').value.trim(),file:fileEl&&fileEl.files?fileEl.files[0]:null};
}
function validVideoUrl(url){return /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)[\w-]{6,}/.test(url)||/vimeo\.com\/\d+/.test(url);}
function applyVideoSource(entry,form,keepExisting){
 if(form.file){
   const name=form.file.name||'';
   if(!/\.(mp4|webm)$/i.test(name)&&!/^video\/(mp4|webm)$/.test(form.file.type||''))return 'invalid';
   entry.kind='file';entry.url='';entry.fileName=name;
   if(typeof window!=='undefined'){window._vidUrls=window._vidUrls||{};try{if(typeof URL!=='undefined'&&URL.createObjectURL)window._vidUrls[entry.id]=URL.createObjectURL(form.file);}catch(e){}}
   return 'ok';
 }
 if(form.url){
   if(!validVideoUrl(form.url))return 'invalid';
   entry.kind='link';entry.url=form.url;delete entry.fileName;
   if(typeof window!=='undefined'&&window._vidUrls)delete window._vidUrls[entry.id];
   return 'ok';
 }
 return keepExisting?'ok':'missing';
}
function saveMainVideo(data){
 const form=data||readVideoForm('mv');
 if(!form.title){msg('m',t('needTitleSource'),false);return false;}
 let entry=S.videos.find(v=>v.tool==='main');
 const isNew=!entry;
 if(isNew)entry={id:'vmain-'+Date.now(),tool:'main',title:form.title,kind:'link',url:''};
 const r=applyVideoSource(entry,form,!isNew);
 if(r!=='ok'){msg('m',r==='invalid'?t('invalidVideo'):t('needTitleSource'),false);return false;}
 entry.title=form.title;
 if(isNew)S.videos.unshift(entry);
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function addVideo(data){
 const form=data||readVideoForm('v');
 const toolId=data&&data.tool?data.tool:adminVideoTool;
 if(!form.title){msg('m',t('needTitleSource'),false);return false;}
 let entry=editingVideo?S.videos.find(v=>v.id===editingVideo):null;
 const isNew=!entry;
 if(isNew)entry={id:'v'+Date.now()+'-'+Math.random().toString(36).slice(2,7),tool:toolId,title:form.title,kind:'link',url:''};
 const r=applyVideoSource(entry,form,!isNew);
 if(r!=='ok'){msg('m',r==='invalid'?t('invalidVideo'):t('needTitleSource'),false);return false;}
 entry.title=form.title;entry.tool=toolId;if(form.active!==undefined)entry.active=!!form.active;else if(entry.active===undefined)entry.active=true;
 if(isNew)S.videos.push(entry);
 editingVideo=null;save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function editVideo(id){
 const v=S.videos.find(x=>x.id===id);if(!v)return;
 editingVideo=id;adminVideoTool=v.tool;renderAdmin();
 const title=document.getElementById('vt-'+v.tool),url=document.getElementById('vu-'+v.tool),act=document.getElementById('va-'+v.tool);
 if(title)title.value=v.title;if(url)url.value=v.kind==='file'?'':(v.url||'');if(act)act.checked=v.active!==false;
}
function delVideo(id){
 let i=typeof id==='number'?id:S.videos.findIndex(v=>v.id===id);
 if(i<0||i>=S.videos.length)return;
 const v=S.videos[i];
 if(typeof window!=='undefined'&&window._vidUrls&&window._vidUrls[v.id]){if(typeof URL!=='undefined'&&URL.revokeObjectURL)URL.revokeObjectURL(window._vidUrls[v.id]);delete window._vidUrls[v.id];}
 S.videos.splice(i,1);if(editingVideo===v.id)editingVideo=null;
 save(S);renderAdmin();msg('m',t('saved'),true);
}
function moveVideo(id,dir){
 const i=S.videos.findIndex(v=>v.id===id);if(i<0)return;
 const toolId=S.videos[i].tool;let j=i+dir;
 while(j>=0&&j<S.videos.length&&S.videos[j].tool!==toolId)j+=dir;
 if(j<0||j>=S.videos.length)return;
 const tmp=S.videos[i];S.videos[i]=S.videos[j];S.videos[j]=tmp;
 save(S);renderAdmin();
}
function payNumsHtml(embedded){
 const pn=S.paymentNumbers||{};
 const field=(id,label,val)=>`<label>${label}</label><input id="pn-${id}" dir="ltr" inputmode="tel" placeholder="${t('enterNumber')}" value="${esc(val||'')}">`;
 return `${embedded?`<h3 class="admin-h3">${t('payNums')}</h3><p class="admin-note">${t('payNumsNote')}</p>`:`<h2>${t('payNums')}</h2>${adminHead('payNumsNote')}`}
 <div class="panel admin-panel">${field('vodafone',t('vodafone'),pn.vodafone)}${field('instapay',t('instapay'),pn.instapay)}${field('orange',t('orangeMoney'),pn.orange||pn.jordan)}
 <label>${t('bankDetails')}</label><textarea id="pn-bank" placeholder="${t('bankDetails')}">${esc(pn.bank||'')}</textarea>
 <button class="btn admin-save" onclick="savePayNums()">${t('save')}</button></div>
 ${gatewayHtml()}`;
}
function savePayNums(data){
 const d=data||{vodafone:document.getElementById('pn-vodafone').value.trim(),instapay:document.getElementById('pn-instapay').value.trim(),orange:document.getElementById('pn-orange').value.trim(),bank:document.getElementById('pn-bank').value.trim()};
 const orange=String(d.orange!==undefined?d.orange:(d.jordan||''));
 S.paymentNumbers={vodafone:String(d.vodafone||''),instapay:String(d.instapay||''),orange:orange,jordan:orange,bank:String(d.bank||'')};
 S.payDefaultsV3=true;
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function aiHtml(embedded){
 const u=usageStats();const models=S.api.models||{};
 const modelSelect=p=>`<label>${esc(p[L()])} — ${t('modelFor')}</label><select id="model-${p.id}">${[['eco','modelEco'],['std','modelStd'],['strong','modelStrong']].map(m=>`<option value="${m[0]}" ${models[p.id]===m[0]?'selected':''}>${t(m[1])}</option>`).join('')}</select>`;
 return `${embedded?`<h3 class="admin-h3">${t('navAi')}</h3><p class="admin-note">${t('aiNote')}</p>`:`<h2>${t('navAi')}</h2>${adminHead('aiNote')}`}
 <div class="panel admin-panel"><label>${t('provider')}</label>
 <select id="apiProvider"><option value="openai" ${S.api.provider!=='gemini'?'selected':''}>OpenAI</option><option value="gemini" ${S.api.provider==='gemini'?'selected':''}>Gemini</option></select>
 <label>${t('apiKey')}</label><input id="apiKey" type="password" autocomplete="off" placeholder="${esc(S.api.masked||'••••••••')}">
 <p class="admin-note">${t('keyKeepNote')}</p>
 ${plansList(true).map(modelSelect).join('')}
 <label>${t('temperature')}</label><input id="apiTemp" type="number" min="0" max="2" step="0.1" inputmode="decimal" value="${S.api.temperature!==undefined?S.api.temperature:0.7}">
 <label>${t('maxTokens')}</label><input id="apiTokens" type="number" min="1" inputmode="numeric" value="${S.api.maxTokens||2000}">
 <label>${t('budgetCap')}</label><input id="apiBudget" type="number" min="0" inputmode="numeric" value="${S.api.budgetCap!==undefined?S.api.budgetCap:100}">
 <label>${t('systemPrompt')}</label><textarea id="apiPrompt" placeholder="${t('systemPrompt')}">${esc(S.api.systemPrompt||'')}</textarea>
 <details class="admin-tool-details"><summary><b>${t('toolCosts')}</b></summary>
 ${toolsList(true).map(x=>`<label>${esc(x[L()][0])}</label><input id="aicost-${x.id}" type="number" min="0" inputmode="numeric" value="${x.cost}">`).join('')}
 </details>
 <button class="btn admin-save" onclick="saveApi()">${t('testSave')}</button></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('aiUsage')}</b></div>
 <div class="row"><span><b>${t('usageCount')}</b></span><span class="pts">${num(u.count)}</span></div>
 <div class="row"><span><b>${t('creditsUsed')}</b></span><span class="pts">${num(u.credits)}</span></div>
 <div class="row"><span><b>${t('estCost')}</b></span><span class="pts">${u.cost} ${t('usd')}</span></div>
 <p class="admin-note">${t('alertLow')}</p></div>`;
}
function saveApi(data){
 let provider,key,models,temperature,maxTokens,budgetCap,systemPrompt,toolCosts;
 if(data){provider=data.provider;key=(data.key||'').trim();models=data.models||{};temperature=data.temperature;maxTokens=data.maxTokens;budgetCap=data.budgetCap;systemPrompt=data.systemPrompt;toolCosts=data.toolCosts;}
 else{
   provider=document.getElementById('apiProvider').value;
   key=document.getElementById('apiKey').value.trim();
   models={};plansList(true).forEach(p=>{const el=document.getElementById('model-'+p.id);if(el)models[p.id]=el.value;});
   temperature=Number(document.getElementById('apiTemp').value);
   maxTokens=Number(document.getElementById('apiTokens').value);
   budgetCap=Number(document.getElementById('apiBudget').value);
   systemPrompt=document.getElementById('apiPrompt').value;
   toolCosts={};toolsList(true).forEach(x=>{const el=document.getElementById('aicost-'+x.id);if(el)toolCosts[x.id]=Number(el.value);});
 }
 if(key&&key.length<8){msg('m',t('keyTestFail'),false);return false;}
 if(provider==='primary')provider='openai';if(provider==='backup')provider='gemini';
 S.api.provider=provider==='gemini'?'gemini':'openai';
 S.api.models=Object.assign({},S.api.models,models);
 S.api.model=S.api.models.pro||S.api.model;
 if(temperature!==undefined&&isFinite(Number(temperature)))S.api.temperature=Math.max(0,Math.min(2,Number(temperature)));
 if(maxTokens!==undefined&&isFinite(Number(maxTokens))&&Number(maxTokens)>0)S.api.maxTokens=Math.round(Number(maxTokens));
 if(budgetCap!==undefined&&isFinite(Number(budgetCap))&&Number(budgetCap)>=0)S.api.budgetCap=Number(budgetCap);
 if(systemPrompt!==undefined)S.api.systemPrompt=String(systemPrompt||'');
 if(toolCosts)Object.keys(toolCosts).forEach(id=>{const c=Math.round(Number(toolCosts[id]));if(isFinite(c)&&c>=0)S.toolOverrides[id]=Object.assign({},S.toolOverrides[id],{cost:c});});
 if(key)S.api.masked='••••'+key.slice(-4);
 save(S);renderAdmin();msg('m',t('apiOk'),true);return true;
}
function ownerCredHtml(){
 const u=(S.owner&&S.owner.username)||'owner';
 return `<div class="panel admin-panel"><div class="ptop"><b>${t('ownerLogin')}</b></div>
 <p class="admin-note">${t('credNote')}</p>
 <label>${t('username')}</label><input id="own-username" dir="ltr" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(u)}">
 <label>${t('currentPass')}</label>${pwHtml('own-current','current-password')}
 <label>${t('newPass')}</label>${pwHtml('own-new','new-password')}
 <label>${t('confirmPass')}</label>${pwHtml('own-confirm','new-password')}
 <button class="btn admin-save" onclick="saveOwnerCred()">${t('save')}</button></div>`;
}
async function saveOwnerCred(data){
 const d=data||{username:document.getElementById('own-username').value.trim(),current:document.getElementById('own-current').value,newPass:document.getElementById('own-new').value,confirm:document.getElementById('own-confirm').value};
 const username=String(d.username||'').trim().toLowerCase(),current=String(d.current||''),newPass=String(d.newPass||''),confirm=String(d.confirm||'');
 if(!/^[a-z0-9][a-z0-9_.-]{2,}$/.test(username)||!current||(newPass&&(newPass.length<8||newPass!==confirm))){msg('m',t('credErr'),false);return false;}
 if(S.owner&&S.owner.passHash&&!(await verifyOwnerPass(current))){msg('m',t('credErr'),false);return false;}
 S.owner=S.owner||{};S.owner.username=username;S.owner.demo=false;S.owner.demoV2=true;
 if(newPass)await setOwnerPass(newPass);startAdminSession();
 save(S);renderAdmin();msg('m',t('credSaved'),true);return true;
}
async function hashPass(salt,pw){
 const data=new TextEncoder().encode(salt+':'+pw);
 if(typeof crypto!=='undefined'&&crypto.subtle){const buf=await crypto.subtle.digest('SHA-256',data);return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');}
 let h1=0x811c9dc5,h2=0x01000193;for(let i=0;i<data.length;i++){h1=Math.imul(h1^data[i],0x01000193)>>>0;h2=Math.imul(h2+data[i],0x85ebca6b)>>>0;}return 'fb'+h1.toString(16)+h2.toString(16);
}
function randomSalt(){const a=new Uint8Array(16);if(typeof crypto!=='undefined'&&crypto.getRandomValues)crypto.getRandomValues(a);else for(let i=0;i<16;i++)a[i]=Math.floor(Math.random()*256);return Array.from(a).map(b=>b.toString(16).padStart(2,'0')).join('');}
async function setOwnerPass(pw){S.owner=S.owner||{};S.owner.salt=randomSalt();S.owner.passHash=await hashPass(S.owner.salt,pw);}
async function verifyOwnerPass(pw){if(!S.owner||!S.owner.passHash||!S.owner.salt)return false;return (await hashPass(S.owner.salt,String(pw)))===S.owner.passHash;}
function adminSessionOk(){try{const v=JSON.parse(sessionStorage.getItem('sellora-admin-session')||'null');return !!(v&&v.u===(S.owner&&S.owner.username)&&v.exp>Date.now());}catch(e){return false;}}
function startAdminSession(){try{sessionStorage.setItem('sellora-admin-session',JSON.stringify({u:S.owner.username,exp:Date.now()+8*60*60*1000}));}catch(e){}}
function settingsHtml(){
 const soc=S.social||{};
 const links=[['ai','navAi'],['paynums','payNums'],['plans','plans'],['tools','tools'],['videos','navVideos'],['sales','sales'],['transactions','transactions'],['tracking','tracking'],['brand','brandSettings'],['support','support'],['bookings','bookings'],['library','library'],['templates','templates']];
 return `<h2>${t('settings')}</h2>${adminHead('settingsNote')}
 ${ownerCredHtml()}
 <div class="panel admin-panel"><div class="ptop"><b>${t('socialLinks')}</b></div>
 <label>${t('facebook')}</label><input id="soc-facebook" dir="ltr" placeholder="https://www.facebook.com/sellora.world" value="${esc(soc.facebook||'')}">
 <label>${t('instagram')}</label><input id="soc-instagram" dir="ltr" placeholder="https://www.instagram.com/sellora.world" value="${esc(soc.instagram||'')}">
 <label>${t('supportTitle')}</label><input id="soc-whatsapp" dir="ltr" inputmode="tel" placeholder="+20..." value="${esc(S.supportWhatsapp||'')}"><p class="admin-note">${t('supportNote')}</p>
 <button class="btn admin-save" onclick="saveSocial()">${t('save')}</button></div>
 <div class="panel admin-panel">${links.map(x=>`<div class="row"><span><b>${t(x[1])}</b></span><button class="ghost" onclick="showAdmin('${x[0]}')">${t('viewUser')}</button></div>`).join('')}
 <div class="admin-actions" style="margin-top:18px"><button class="ghost" onclick="resetDemo()">${t('reset')}</button></div></div>`;
}
function saveSocial(data){
 const d=data||{facebook:document.getElementById('soc-facebook').value.trim(),instagram:document.getElementById('soc-instagram').value.trim(),whatsapp:document.getElementById('soc-whatsapp').value.trim()};
 const fb=String(d.facebook||''),ig=String(d.instagram||'');
 if((fb&&!/^https:\/\//.test(fb))||(ig&&!/^https:\/\//.test(ig))){msg('m',t('invalidUrl'),false);return false;}const wa=String(d.whatsapp||'').trim();if(wa&&(waDigits(wa).length<10||waDigits(wa).length>15)){msg('m',t('supportInvalid'),false);return false;}S.supportWhatsapp=wa;
 S.social={facebook:fb||'https://www.facebook.com/sellora.world',instagram:ig||'https://www.instagram.com/sellora.world'};
 save(S);chrome('');renderAdmin();msg('m',t('saved'),true);return true;
}

function initAdminLogin(){location.replace('login.html');}

/* ===== video parity: plans, payments, admin sections, tool journey ===== */
Object.assign(T.ar,{sales:'المبيعات',transactions:'المعاملات',tracking:'التتبع والتسويق',brandSettings:'إعدادات البراند',support:'الدعم',bookings:'الحجوزات',library:'مكتبة المنتجات',templates:'القوالب',totalUsers:'إجمالي المستخدمين',addUser:'إضافة مستخدم',editUser:'تعديل المستخدم',deleteUser:'حذف المستخدم',exportCsv:'تصدير CSV',filterPlan:'تصفية بالباقة',filterStatus:'تصفية بالحالة',all:'الكل',joined:'انضم في',lastActivity:'آخر نشاط',level:'مستواك',brandName:'اسم البراند',country:'البلد',beginner:'مبتدئ',intermediate:'متوسط',advanced:'محترف',journey:'رحلتك خطوة بخطوة',saveOnboarding:'حفظ والمتابعة',onboardingTitle:'خلينا نعرفك على السريع',onboardingNote:'اختار مستواك واكتب اسم براندك وبلدك، عشان الأدوات تطلع على قدك.',copyResult:'انسخ النتيجة',exportTxt:'نزّلها ملف نصي',copied:'اتنسخت خلاص',totalSales:'إجمالي المبيعات',transactionsCount:'عدد المعاملات',addSale:'إضافة عملية بيع',method:'طريقة الدفع',date:'التاريخ',periodAll:'كل الفترات',periodMonth:'الشهر ده',search:'بحث',totalLbl:'الإجمالي',pendingCount:'قيد المراجعة',approvedCount:'المقبولة',temperature:'درجة الإبداع',maxTokens:'أقصى طول للرد',budgetCap:'حد الميزانية بالدولار',systemPrompt:'التعليمات العامة للذكاء الاصطناعي',toolCosts:'تكلفة كل أداة بالنقاط',trackingNote:'حط أرقام التتبع بتاعة حساباتك هنا، وهنقولك ايه اتربط وايه لسه.',metaPixel:'رقم Meta Pixel',gaId:'رقم Google Analytics',tiktokPixel:'رقم TikTok Pixel',snapchatPixel:'رقم Snapchat Pixel',connected:'متصل',notConnected:'لسه مش متصل',readiness:'جاهزية التتبع',brandSettingsNote:'اسم البراند واللوجو ورقم التواصل واللون الأساسي.',ownerName:'اسم صاحبة المنصة',logoUpload:'ارفعي اللوجو من جهازك',phone:'رقم التليفون',primaryColor:'اللون الأساسي',supportEmail:'إيميل الدعم',rating:'التقييم',messages:'الرسائل',reply:'الرد',sendSupport:'ابعت للدعم',yourRating:'تقييمك',yourMessage:'رسالتك',supportThanks:'وصلت رسالتك، هنرد عليك قريب',noMessages:'مفيش رسائل لسه',avgRating:'متوسط التقييم',supportAdminNote:'رقم واتساب وإيميل الدعم، ورسائل المشتركين وتقييماتهم.',supportFormTitle:'محتاج مساعدة؟ كلمنا',bookingName:'اسم العميل',service:'الخدمة',time:'الوقت',addBooking:'إضافة حجز',bookingsNote:'حجوزات عملائك هنا، غيّري حالتها أو امسحيها.',bkPending:'مستني تأكيد',bkConfirmed:'متأكد',bkDone:'خلص',bkCancelled:'اتلغى',libraryNote:'منتجات وأفكار جاهزة تقدر المشتركة تبدأ بيها.',templatesNote:'قوالب جاهزة للنشر والبيع والحجز.',addLibraryItem:'إضافة منتج للمكتبة',addTemplate:'إضافة قالب',titleLbl:'العنوان',descLbl:'الوصف',categoryLbl:'التصنيف',planFeatureStarter:'الأدوات الأساسية اللي تبدأ بيها',planFeatureGrowth:'أدوات أكتر للنمو والتسويق',planFeatureScale:'كل الأدوات + مزايا متقدمة',planFeatureCustom:'أدوات على حسب الباقة',bankTransfer:'تحويل بنكي',orangeMoney:'أورانج موني — الأردن',payManual:'ادفع يدويًا بأي طريقة من دول وارفع الإيصال',gatewayTitle:'بوابات الدفع الإلكتروني',enabledLbl:'مفعّلة',monthlyLink:'رابط الدفع الشهري',yearlyLink:'رابط الدفع السنوي',publishableKey:'المفتاح العلني',secretKey:'المفتاح السري',webhookSecret:'سر التنبيهات',merchantKey:'مفتاح التاجر',merchantPassword:'كلمة سر التاجر',gatewayNote:'المفاتيح السرية بتظهر مخفية ومش بتتخزن زي ما هي في المعاينة. روابط الدفع بتظهر للمشترك لو البوابة مفعّلة.',payWith:'ادفع بـ',unitCost:'تكلفة المنتج للقطعة',shippingCost:'الشحن للقطعة',adCost:'تكلفة الإعلان للطلب',fixedCost:'تكاليف ثابتة',sellingPrice:'سعر البيع',quantity:'عدد القطع',pageType:'نوع الصفحة',privacy:'سياسة الخصوصية',terms:'الشروط والأحكام',refund:'سياسة الاسترجاع',cookies:'سياسة الكوكيز',returnDays:'أيام الاسترجاع',benefit:'أهم فايدة للعميل',audience:'مين عميلك',offer:'العرض أو السعر',platform:'المنصة',websiteType:'نوع موقعك',domain:'الدومين بتاعك',duration:'مدة الخدمة',location:'المكان',budgetLbl:'ميزانيتك',lockedUpgrade:'الأداة دي في باقة أعلى، رقّي باقتك عشان تفتحها',viewPlans:'شوف الباقات',salesNote:'كل مبيعاتك المؤكدة واليدوية في مكان واحد.',transactionsNote:'كل الدفعات وحالتها وطريقة دفعها.',stepAccount:'الحساب اتفعّل',stepLevel:'اخترت مستواك',stepBrand:'كتبت اسم البراند والبلد',stepFirstTool:'استخدمت أول أداة',stepPlan:'اخترت باقة',searchSub:'بحث بالاسم أو الإيميل',subscribersNote:'ابحثي بالاسم أو الإيميل، وصفّي بالباقة أو الحالة، واضغطي عرض عشان تشوفي رحلة المستخدم.',payNote:'اختار طريقة الدفع اللي تناسبك، حوّل، وارفع صورة الإيصال هنا عشان حسابك يتفعّل مؤقتًا لحد المراجعة.',growthAgree:'الباقة دي حسب الاتفاق، كلّم صاحبة المنصة الأول',jordanPay:'أورانج موني — الأردن',payNumsNote:'الأرقام دي بتظهر للمشترك وهو بيدفع، وتقدري تعدّليها في أي وقت.',aiNote:'المزوّد والمفتاح والموديل بتاع كل باقة، ودرجة الإبداع وحد الميزانية وتكلفة كل أداة.',bankDetails:'بيانات التحويل البنكي',bankAsk:'اسألنا واتساب عن بيانات التحويل البنكي',fillDetails:'كمّل البيانات دي عشان النتيجة تطلع على قد شغلك',noSales:'مفيش مبيعات مطابقة',noTransactions:'مفيش معاملات مطابقة',noBookings:'مفيش حجوزات لسه',noItems:'مفيش عناصر لسه',libraryOnTools:'مكتبة المنتجات والقوالب الجاهزة',manualSale:'بيع يدوي',fromPayment:'من دفعة مؤكدة'});
Object.assign(T.en,{sales:'Sales',transactions:'Transactions',tracking:'Tracking & marketing',brandSettings:'Brand settings',support:'Support',bookings:'Bookings',library:'Product library',templates:'Templates',totalUsers:'Total users',addUser:'Add user',editUser:'Edit user',deleteUser:'Delete user',exportCsv:'Export CSV',filterPlan:'Filter by plan',filterStatus:'Filter by status',all:'All',joined:'Joined',lastActivity:'Last activity',level:'Your level',brandName:'Brand name',country:'Country',beginner:'Beginner',intermediate:'Intermediate',advanced:'Advanced',journey:'Your step-by-step journey',saveOnboarding:'Save and continue',onboardingTitle:'Tell us a little about you',onboardingNote:'Pick your level and add your brand name and country so tools fit your work.',copyResult:'Copy result',exportTxt:'Download as text file',copied:'Copied',totalSales:'Total sales',transactionsCount:'Transactions',addSale:'Add a sale',method:'Payment method',date:'Date',periodAll:'All time',periodMonth:'This month',search:'Search',totalLbl:'Total',pendingCount:'Pending',approvedCount:'Approved',temperature:'Creativity level',maxTokens:'Max reply length',budgetCap:'Budget cap in USD',systemPrompt:'General AI instructions',toolCosts:'Credit cost per tool',trackingNote:'Add your tracking IDs here and see what is connected and what is missing.',metaPixel:'Meta Pixel ID',gaId:'Google Analytics ID',tiktokPixel:'TikTok Pixel ID',snapchatPixel:'Snapchat Pixel ID',connected:'Connected',notConnected:'Not connected yet',readiness:'Tracking readiness',brandSettingsNote:'Brand name, logo, contact number and main colour.',ownerName:'Owner name',logoUpload:'Upload the logo from your device',phone:'Phone number',primaryColor:'Main colour',supportEmail:'Support email',rating:'Rating',messages:'Messages',reply:'Reply',sendSupport:'Send to support',yourRating:'Your rating',yourMessage:'Your message',supportThanks:'Your message arrived. We will reply soon',noMessages:'No messages yet',avgRating:'Average rating',supportAdminNote:'Support WhatsApp and email, plus subscriber messages and ratings.',supportFormTitle:'Need help? Talk to us',bookingName:'Customer name',service:'Service',time:'Time',addBooking:'Add booking',bookingsNote:'Your customer bookings here. Change their status or delete them.',bkPending:'Waiting for confirmation',bkConfirmed:'Confirmed',bkDone:'Done',bkCancelled:'Cancelled',libraryNote:'Ready products and ideas subscribers can start with.',templatesNote:'Ready templates for posting, selling and booking.',addLibraryItem:'Add library product',addTemplate:'Add template',titleLbl:'Title',descLbl:'Description',categoryLbl:'Category',planFeatureStarter:'The core tools to get started',planFeatureGrowth:'More tools for growth and marketing',planFeatureScale:'All tools plus advanced features',planFeatureCustom:'Tools included in this plan',bankTransfer:'Bank transfer',orangeMoney:'Orange Money — Jordan',payManual:'Pay manually with any of these, then upload the receipt',gatewayTitle:'Online payment gateways',enabledLbl:'Enabled',monthlyLink:'Monthly payment link',yearlyLink:'Yearly payment link',publishableKey:'Publishable key',secretKey:'Secret key',webhookSecret:'Webhook secret',merchantKey:'Merchant key',merchantPassword:'Merchant password',gatewayNote:'Secret keys are shown masked and never stored as typed in this preview. Payment links appear at checkout when the gateway is enabled.',payWith:'Pay with',unitCost:'Product cost per item',shippingCost:'Shipping per item',adCost:'Ad cost per order',fixedCost:'Fixed costs',sellingPrice:'Selling price',quantity:'Number of items',pageType:'Page type',privacy:'Privacy policy',terms:'Terms and conditions',refund:'Refund policy',cookies:'Cookie policy',returnDays:'Return days',benefit:'Main customer benefit',audience:'Who your customer is',offer:'Offer or price',platform:'Platform',websiteType:'Your website type',domain:'Your domain',duration:'Service duration',location:'Location',budgetLbl:'Your budget',lockedUpgrade:'This tool is in a higher plan. Upgrade to unlock it',viewPlans:'View plans',salesNote:'All your confirmed and manual sales in one place.',transactionsNote:'Every payment with its status and payment method.',stepAccount:'Account activated',stepLevel:'Level chosen',stepBrand:'Brand name and country added',stepFirstTool:'First tool used',stepPlan:'Plan chosen',searchSub:'Search by name or email',subscribersNote:'Search by name or email, filter by plan or status, and open a user to see their journey.',payNote:'Choose how to pay, transfer, then upload the receipt here for temporary activation until review.',growthAgree:'This plan is by agreement. Contact the owner first',jordanPay:'Orange Money — Jordan',payNumsNote:'These numbers appear at checkout and you can edit them any time.',aiNote:'Provider, key, model per plan, creativity level, budget cap and per-tool credit costs.',bankDetails:'Bank transfer details',bankAsk:'Ask us on WhatsApp for bank transfer details',fillDetails:'Add these details so the result fits your work',noSales:'No matching sales',noTransactions:'No matching transactions',noBookings:'No bookings yet',noItems:'No items yet',libraryOnTools:'Product library and ready templates',manualSale:'Manual sale',fromPayment:'From an approved payment'});

const brandName=()=>(S.brand&&String(S.brand.name||'').trim())||'Sellora';
const brandLogo=()=>{const logo=S.brand&&S.brand.logo;return logo&&logo!=='sellora-logo.jpg'?logo:SELLORA_LOGO_DATA;};
const planFeature=p=>p.id==='starter'?t('planFeatureStarter'):p.id==='pro'?t('planFeatureGrowth'):p.id==='growth'?t('planFeatureScale'):t('planFeatureCustom');
const categoryLabel=c=>({PLR:'PLR',Landing:L()==='ar'?'صفحة هبوط':'Landing',Email:L()==='ar'?'إيميل':'Email',Booking:L()==='ar'?'حجز':'Booking',Social:L()==='ar'?'سوشيال ميديا':'Social'}[c]||c||'');
const methodLabel=m=>({vodafone:t('vodafone'),instapay:t('instapay'),orange:t('orangeMoney'),bank:t('bankTransfer'),stripe:'Stripe',edfapay:'EdfaPay'}[m]||m||t('payManual'));
const maskSecret=v=>{v=String(v||'').trim();if(!v)return '';if(v.startsWith('••••'))return v;return '••••'+v.slice(-4);};
const todayIso=()=>new Date().toISOString().slice(0,10);
function csvText(rows){return rows.map(r=>r.map(c=>'"'+String(c==null?'':c).replace(/"/g,'""')+'"').join(',')).join('\n');}
function downloadCsv(name,rows){const text='\ufeff'+csvText(rows);try{const blob=new Blob([text],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);}catch(e){}return text;}
function exportUsersCsv(){const rows=[[t('name'),t('email'),t('plans'),t('statusLbl'),t('credits'),t('joined')]].concat(S.subscribers.map(x=>[L()==='ar'?x.nameAr:x.nameEn,x.email||'',x.plan?plan(x.plan)[L()]:t('trialStatus'),x.approvalStatus||x.status||'',x.credits||0,x.joined||'']));return downloadCsv('sellora-users.csv',rows);}
function salesRows(){const fromPay=S.payments.filter(p=>p.status==='approved').map(p=>({id:p.id,customer:custName(p.customer),amount:Number(p.amount)||0,plan:p.plan,method:p.method||'',date:p.date||'',manual:false}));const manual=(S.sales||[]).map(x=>Object.assign({},x,{manual:true}));return manual.concat(fromPay);}
function exportSalesCsv(){const rows=[[t('customer'),t('amount'),t('plans'),t('method'),t('date')]].concat(salesRows().map(x=>[x.customer,x.amount,x.plan?plan(x.plan)[L()]:'',methodLabel(x.method),x.date]));return downloadCsv('sellora-sales.csv',rows);}
function exportTransCsv(){const rows=[[t('customer'),t('email'),t('plans'),t('amount'),t('method'),t('statusLbl'),t('date')]].concat(S.payments.map(p=>[custName(p.customer),p.email||'',plan(p.plan)[L()],p.amount,methodLabel(p.method),p.status,p.date||'']));return downloadCsv('sellora-transactions.csv',rows);}

/* --- users --- */
let subFilter={plan:'all',status:'all'};
function userStatusKey(x){return x.approvalStatus==='pending'?'pending':x.approvalStatus==='rejected'?'rejected':(x.status||'active');}
function addUserAdmin(data){
 const d=data||{name:document.getElementById('nu-name').value.trim(),email:document.getElementById('nu-email').value.trim().toLowerCase(),plan:document.getElementById('nu-plan').value||null,credits:Number(document.getElementById('nu-credits').value),status:document.getElementById('nu-status').value};
 if(!String(d.name||'').trim()||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(d.email||''))){msg('m',t('fill'),false);return false;}
 if(S.subscribers.some(x=>String(x.email||'').toLowerCase()===String(d.email).toLowerCase())){msg('m',t('emailTaken'),false);return false;}
 const credits=Math.max(0,Math.round(Number(d.credits)||0));
 const u={id:'u'+Date.now(),nameAr:String(d.name).trim(),nameEn:String(d.name).trim(),email:String(d.email).trim().toLowerCase(),plan:d.plan||null,planStatus:d.plan?'active':null,credits:credits,totalCredits:credits,status:d.status==='flagged'?'flagged':'active',approvalStatus:d.status==='pending'?'pending':d.status==='rejected'?'rejected':'approved',used:[],joined:todayIso(),lastActivity:''};
 S.subscribers.unshift(u);save(S);renderAdmin();msg('m',t('saved'),true);return u.id;
}
function saveUserAdmin(id,data){
 const x=S.subscribers.find(u=>u.id===id);if(!x)return false;
 const d=data||{name:document.getElementById('eu-name').value.trim(),plan:document.getElementById('eu-plan').value||null,credits:Number(document.getElementById('eu-credits').value),status:document.getElementById('eu-status').value};
 if(!String(d.name||'').trim()){msg('m',t('fill'),false);return false;}
 x.nameAr=String(d.name).trim();x.nameEn=String(d.name).trim();x.plan=d.plan||null;x.planStatus=d.plan?(x.planStatus||'active'):null;
 x.credits=Math.max(0,Math.round(Number(d.credits)||0));x.totalCredits=Math.max(Number(x.totalCredits)||0,x.credits);
 if(d.status==='pending'||d.status==='rejected'){x.approvalStatus=d.status;x.status=d.status;}else{x.approvalStatus='approved';x.status=d.status==='flagged'?'flagged':'active';}
 if(S.user&&String(S.user.email).toLowerCase()===String(x.email||'').toLowerCase()){S.credits=x.credits;S.totalCredits=x.totalCredits;S.plan=x.plan;S.planStatus=x.planStatus;}
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function deleteUserAdmin(id){if(typeof confirm==='function'&&!confirm(t('confirmDelete')))return false;
 const x=S.subscribers.find(u=>u.id===id);S.subscribers=S.subscribers.filter(u=>u.id!==id);
 if(x&&S.user&&String(S.user.email).toLowerCase()===String(x.email||'').toLowerCase()){S.user=null;S.credits=0;S.totalCredits=0;S.plan=null;S.planStatus=null;S.history=[];}
 adminUserDetail=null;save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function planOptions(sel,allowNone){return (allowNone?`<option value="" ${!sel?'selected':''}>${t('trialStatus')}</option>`:'')+plansList(true).map(p=>`<option value="${p.id}" ${sel===p.id?'selected':''}>${esc(p[L()])}</option>`).join('');}
function statusOptions(sel){return [['active','active'],['flagged','flagged'],['pending','stPending'],['rejected','stRejected']].map(o=>`<option value="${o[0]}" ${sel===o[0]?'selected':''}>${t(o[1])}</option>`).join('');}

/* --- sales & transactions --- */
let salesFilter={q:'',period:'all'},transFilter={q:'',status:'all',method:'all'};
function salesHtml(){
 const rows=salesRows();const total=rows.reduce((a,x)=>a+x.amount,0);
 return `<h2>${t('sales')}</h2>${adminHead('salesNote')}
 <div class="admin-stats"><div class="card admin-stat"><p>${t('totalSales')}</p><div class="stat">${num(total)} ${t('egp')}</div><p>${t('stApproved')}</p></div>
 <div class="card admin-stat"><p>${t('transactionsCount')}</p><div class="stat">${num(rows.length)}</div><p>${t('sales')}</p></div></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('addSale')}</b><button class="ghost" onclick="exportSalesCsv()">${t('exportCsv')}</button></div>
 <label>${t('customer')}</label><input id="ns-customer">
 <label>${t('amount')} (${t('egp')})</label><input id="ns-amount" type="number" min="0" inputmode="numeric">
 <label>${t('plans')}</label><select id="ns-plan">${planOptions('',true)}</select>
 <label>${t('method')}</label><select id="ns-method">${['vodafone','instapay','orange','bank','stripe','edfapay'].map(m=>`<option value="${m}">${methodLabel(m)}</option>`).join('')}</select>
 <label>${t('date')}</label><input id="ns-date" type="date" value="${todayIso()}">
 <button class="btn admin-save" onclick="addSale()">${t('addSale')}</button></div>
 <div class="panel admin-panel"><label>${t('search')}</label><input id="salesSearch" oninput="salesFilter.q=this.value;renderSalesList()">
 <label>${t('date')}</label><select id="salesPeriod" onchange="salesFilter.period=this.value;renderSalesList()"><option value="all">${t('periodAll')}</option><option value="month">${t('periodMonth')}</option></select>
 <div id="salesList" style="margin-top:14px"></div></div>`;
}
function renderSalesList(){
 const el=document.getElementById('salesList');if(!el)return;
 const q=String(salesFilter.q||'').trim().toLowerCase(),month=todayIso().slice(0,7);
 const rows=salesRows().filter(x=>(!q||String(x.customer).toLowerCase().includes(q))&&(salesFilter.period!=='month'||String(x.date||'').startsWith(month)));
 el.innerHTML=rows.length?rows.map(x=>`<div class="row"><span><b>${esc(x.customer)}</b><small>${x.plan?esc(plan(x.plan)[L()]):''} · ${methodLabel(x.method)} · ${esc(x.date||'')} · ${x.manual?t('manualSale'):t('fromPayment')}</small></span><span class="admin-actions"><span class="pts">${num(x.amount)} ${t('egp')}</span>${x.manual?`<button class="ghost" onclick="deleteSale('${x.id}')">${t('del')}</button>`:''}</span></div>`).join(''):`<p class="sub">${t('noSales')}</p>`;
}
function addSale(data){
 const d=data||{customer:document.getElementById('ns-customer').value.trim(),amount:Number(document.getElementById('ns-amount').value),plan:document.getElementById('ns-plan').value||null,method:document.getElementById('ns-method').value,date:document.getElementById('ns-date').value||todayIso()};
 const amount=Math.round(Number(d.amount));if(!String(d.customer||'').trim()||!isFinite(amount)||amount<0){msg('m',t('fill'),false);return false;}
 const sale={id:'sale-'+Date.now(),customer:String(d.customer).trim(),amount:amount,plan:d.plan||null,method:d.method||'vodafone',date:d.date||todayIso()};
 S.sales=S.sales||[];S.sales.unshift(sale);save(S);renderAdmin();msg('m',t('saved'),true);return sale.id;
}
function deleteSale(id){if(typeof confirm==='function'&&!confirm(t('confirmDelete')))return false;S.sales=(S.sales||[]).filter(x=>x.id!==id);save(S);renderAdmin();msg('m',t('saved'),true);return true;}
function transactionsHtml(){
 const total=S.payments.length,pend=S.payments.filter(p=>p.status==='pending').length,appr=S.payments.filter(p=>p.status==='approved');
 const revenue=appr.reduce((a,p)=>a+(Number(p.amount)||0),0);
 const card=(label,val)=>`<div class="card admin-stat"><p>${label}</p><div class="stat">${val}</div></div>`;
 return `<h2>${t('transactions')}</h2>${adminHead('transactionsNote')}
 <div class="admin-stats">${card(t('totalLbl'),num(total))}${card(t('pendingCount'),num(pend))}${card(t('approvedCount'),num(appr.length))}${card(t('revenue'),num(revenue)+' '+t('egp'))}</div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('transactions')}</b><button class="ghost" onclick="exportTransCsv()">${t('exportCsv')}</button></div>
 <label>${t('search')}</label><input id="transSearch" oninput="transFilter.q=this.value;renderTransList()">
 <label>${t('filterStatus')}</label><select id="transStatus" onchange="transFilter.status=this.value;renderTransList()"><option value="all">${t('all')}</option><option value="pending">${t('stPending')}</option><option value="approved">${t('stApproved')}</option><option value="rejected">${t('stRejected')}</option></select>
 <label>${t('method')}</label><select id="transMethod" onchange="transFilter.method=this.value;renderTransList()"><option value="all">${t('all')}</option>${['vodafone','instapay','orange','bank','stripe','edfapay'].map(m=>`<option value="${m}">${methodLabel(m)}</option>`).join('')}</select>
 <div id="transList" style="margin-top:14px"></div></div>`;
}
function renderTransList(){
 const el=document.getElementById('transList');if(!el)return;
 const q=String(transFilter.q||'').trim().toLowerCase();
 const rows=S.payments.filter(p=>(transFilter.status==='all'||p.status===transFilter.status)&&(transFilter.method==='all'||(p.method||'')===transFilter.method)&&(!q||String(p.customer||'').toLowerCase().includes(q)||String(p.email||'').toLowerCase().includes(q)));
 el.innerHTML=rows.length?rows.map(p=>paymentRow(p,p.status==='pending')).join(''):`<p class="sub">${t('noTransactions')}</p>`;
}

/* --- gateways (masked demo only, never real secrets) --- */
function gatewayHtml(){
 const g=S.gateways||{};const st=g.stripe||{},ed=g.edfapay||{};
 const field=(id,label,val,type)=>`<label>${label}</label><input id="${id}" dir="ltr" type="${type||'text'}" autocomplete="off" value="${esc(val||'')}" placeholder="••••••••">`;
 const link=(id,label,val)=>`<label>${label}</label><input id="${id}" dir="ltr" placeholder="https://..." value="${esc(val||'')}">`;
 return `<div class="panel admin-panel"><div class="ptop"><b>${t('gatewayTitle')}</b></div><p class="admin-note">${t('gatewayNote')}</p>
 <h3 class="admin-h3">Stripe</h3>
 <label class="admin-switch"><input id="gw-stripe-on" type="checkbox" ${st.enabled?'checked':''}><span>${t('enabledLbl')}</span></label>
 ${field('gw-stripe-pub',t('publishableKey'),st.publishableMasked)}${field('gw-stripe-secret',t('secretKey'),st.secretMasked,'password')}
 ${link('gw-stripe-monthly',t('monthlyLink'),st.monthlyLink)}${link('gw-stripe-yearly',t('yearlyLink'),st.yearlyLink)}
 ${field('gw-stripe-webhook',t('webhookSecret'),st.webhookMasked,'password')}
 <h3 class="admin-h3">EdfaPay</h3>
 <label class="admin-switch"><input id="gw-edfa-on" type="checkbox" ${ed.enabled?'checked':''}><span>${t('enabledLbl')}</span></label>
 ${field('gw-edfa-merchant',t('merchantKey'),ed.merchantMasked)}${field('gw-edfa-pass',t('merchantPassword'),ed.passwordMasked,'password')}
 ${link('gw-edfa-monthly',t('monthlyLink'),ed.monthlyLink)}${link('gw-edfa-yearly',t('yearlyLink'),ed.yearlyLink)}
 ${field('gw-edfa-webhook',t('webhookSecret'),ed.webhookMasked,'password')}
 <button class="btn admin-save" onclick="saveGateways()">${t('save')}</button></div>`;
}
function saveGateways(data){
 const val=id=>{const el=document.getElementById(id);return el?el.value.trim():'';};
 const chk=id=>{const el=document.getElementById(id);return !!(el&&el.checked);};
 const d=data||{stripe:{enabled:chk('gw-stripe-on'),publishable:val('gw-stripe-pub'),secret:val('gw-stripe-secret'),monthlyLink:val('gw-stripe-monthly'),yearlyLink:val('gw-stripe-yearly'),webhook:val('gw-stripe-webhook')},
  edfapay:{enabled:chk('gw-edfa-on'),merchant:val('gw-edfa-merchant'),password:val('gw-edfa-pass'),monthlyLink:val('gw-edfa-monthly'),yearlyLink:val('gw-edfa-yearly'),webhook:val('gw-edfa-webhook')}};
 const links=[d.stripe.monthlyLink,d.stripe.yearlyLink,d.edfapay.monthlyLink,d.edfapay.yearlyLink].filter(Boolean);
 if(links.some(x=>!/^https:\/\//.test(x))){msg('m',t('invalidUrl'),false);return false;}
 S.gateways={stripe:{enabled:!!d.stripe.enabled,publishableMasked:maskSecret(d.stripe.publishable),secretMasked:maskSecret(d.stripe.secret),monthlyLink:String(d.stripe.monthlyLink||''),yearlyLink:String(d.stripe.yearlyLink||''),webhookMasked:maskSecret(d.stripe.webhook)},
  edfapay:{enabled:!!d.edfapay.enabled,merchantMasked:maskSecret(d.edfapay.merchant),passwordMasked:maskSecret(d.edfapay.password),monthlyLink:String(d.edfapay.monthlyLink||''),yearlyLink:String(d.edfapay.yearlyLink||''),webhookMasked:maskSecret(d.edfapay.webhook)}};
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}

/* --- tracking / brand / support --- */
function trackingHtml(){
 const tr=S.tracking||{};const items=[['meta','metaPixel'],['ga','gaId'],['tiktok','tiktokPixel'],['snapchat','snapchatPixel']];
 const done=items.filter(x=>String(tr[x[0]]||'').trim()).length,pct=Math.round(done/items.length*100);
 return `<h2>${t('tracking')}</h2>${adminHead('trackingNote')}
 <div class="panel admin-panel"><div class="ptop"><b>${t('readiness')}</b><span class="badge">${num(pct)}%</span></div>
 <div class="bar"><i style="width:${pct}%"></i></div>
 ${items.map(x=>`<label>${t(x[1])} — <span class="badge">${String(tr[x[0]]||'').trim()?t('connected'):t('notConnected')}</span></label><input id="trk-${x[0]}" dir="ltr" value="${esc(tr[x[0]]||'')}" placeholder="123456">`).join('')}
 <button class="btn admin-save" onclick="saveTracking()">${t('save')}</button></div>`;
}
function saveTracking(data){
 const d=data||{meta:document.getElementById('trk-meta').value.trim(),ga:document.getElementById('trk-ga').value.trim(),tiktok:document.getElementById('trk-tiktok').value.trim(),snapchat:document.getElementById('trk-snapchat').value.trim()};
 S.tracking={meta:String(d.meta||''),ga:String(d.ga||''),tiktok:String(d.tiktok||''),snapchat:String(d.snapchat||'')};
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function brandHtml(){
 const b=S.brand||{};
 return `<h2>${t('brandSettings')}</h2>${adminHead('brandSettingsNote')}
 <div class="panel admin-panel">
 <label>${t('ownerName')}</label><input id="br-owner" value="${esc(b.owner||'')}">
 <label>${t('brandName')}</label><input id="br-name" value="${esc(b.name||'Sellora')}">
 <label>${t('logoUpload')}</label><input id="br-logo" type="file" accept="image/*" onchange="previewBrandLogo(this)">
 <div id="br-logo-preview">${b.logo?`<img class="receipt-img" src="${b.logo}" alt="">`:''}</div>
 <label>${t('phone')}</label><input id="br-phone" dir="ltr" inputmode="tel" value="${esc(b.phone||'')}">
 <label>${t('supportTitle')}</label><input id="br-whatsapp" dir="ltr" inputmode="tel" value="${esc(b.whatsapp||S.supportWhatsapp||'')}">
 <label>${t('primaryColor')}</label><input id="br-color" type="color" value="${esc(/^#[0-9a-f]{6}$/i.test(b.color||'')?b.color:'#0066e6')}">
 <button class="btn admin-save" onclick="saveBrand()">${t('save')}</button></div>`;
}
async function previewBrandLogo(input){
 const f=input.files&&input.files[0];if(!f)return;
 const url=await receiptDataUrl(f);window._brandLogo=url;
 const box=document.getElementById('br-logo-preview');if(box&&url)box.innerHTML=`<img class="receipt-img" src="${url}" alt="">`;
}
function saveBrand(data){
 const d=data||{owner:document.getElementById('br-owner').value.trim(),name:document.getElementById('br-name').value.trim(),phone:document.getElementById('br-phone').value.trim(),whatsapp:document.getElementById('br-whatsapp').value.trim(),color:document.getElementById('br-color').value,logo:window._brandLogo};
 const wa=String(d.whatsapp||'').trim();if(wa&&(waDigits(wa).length<10||waDigits(wa).length>15)){msg('m',t('supportInvalid'),false);return false;}
 S.brand=Object.assign({},S.brand,{owner:String(d.owner||''),name:String(d.name||'').trim()||'Sellora',phone:String(d.phone||''),whatsapp:wa,color:/^#[0-9a-f]{6}$/i.test(d.color||'')?d.color:'#0066E6'});
 if(d.logo)S.brand.logo=d.logo;
 if(wa)S.supportWhatsapp=wa;
 save(S);chrome('');renderAdmin();msg('m',t('saved'),true);return true;
}
function supportHtml(){
 const msgs=S.supportMessages||[];const rated=msgs.filter(x=>Number(x.rating)>0);
 const avg=rated.length?(rated.reduce((a,x)=>a+Number(x.rating),0)/rated.length).toFixed(1):'—';
 return `<h2>${t('support')}</h2>${adminHead('supportAdminNote')}
 <div class="admin-stats"><div class="card admin-stat"><p>${t('avgRating')}</p><div class="stat">${avg} ★</div><p>${num(rated.length)} ${t('rating')}</p></div>
 <div class="card admin-stat"><p>${t('messages')}</p><div class="stat">${num(msgs.length)}</div><p>${t('support')}</p></div></div>
 <div class="panel admin-panel"><label>${t('supportTitle')}</label><input id="sup-whatsapp" dir="ltr" inputmode="tel" value="${esc((S.support||{}).whatsapp||S.supportWhatsapp||'')}">
 <label>${t('supportEmail')}</label><input id="sup-email" dir="ltr" type="email" value="${esc((S.support||{}).email||'')}">
 <button class="btn admin-save" onclick="saveSupportSettings()">${t('save')}</button></div>
 <div class="panel admin-panel"><div class="ptop"><b>${t('messages')}</b><span class="badge">${num(msgs.length)}</span></div>
 ${msgs.length?msgs.map(x=>`<div class="row"><span><b>${esc(custName(x.name||'Demo Customer'))}</b> <span class="pts">${'★'.repeat(Math.max(0,Math.min(5,Number(x.rating)||0)))}</span><small>${esc(x.message||t('rating'))}</small>${x.reply?`<small>${t('reply')}: ${esc(x.reply)}</small>`:''}<small>${esc(x.date||'')}</small></span>
 <span class="admin-actions"><input id="reply-${x.id}" placeholder="${t('reply')}" value="${esc(x.reply||'')}"><button class="btn" onclick="saveSupportReply('${x.id}')">${t('reply')}</button><button class="ghost" onclick="deleteSupportMsg('${x.id}')">${t('del')}</button></span></div>`).join(''):`<p class="sub">${t('noMessages')}</p>`}</div>`;
}
function saveSupportSettings(data){
 const d=data||{whatsapp:document.getElementById('sup-whatsapp').value.trim(),email:document.getElementById('sup-email').value.trim()};
 const wa=String(d.whatsapp||'').trim();if(wa&&(waDigits(wa).length<10||waDigits(wa).length>15)){msg('m',t('supportInvalid'),false);return false;}
 S.support={whatsapp:wa,email:String(d.email||'')};if(wa){S.supportWhatsapp=wa;if(S.brand)S.brand.whatsapp=wa;}
 save(S);chrome('');renderAdmin();msg('m',t('saved'),true);return true;
}
function saveSupportReply(id,reply){
 const x=(S.supportMessages||[]).find(m=>m.id===id);if(!x)return false;
 const el=document.getElementById('reply-'+id);x.reply=String(reply!==undefined?reply:(el?el.value:'')).trim();x.status='replied';
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function deleteSupportMsg(id){if(typeof confirm==='function'&&!confirm(t('confirmDelete')))return false;S.supportMessages=(S.supportMessages||[]).filter(m=>m.id!==id);save(S);renderAdmin();msg('m',t('saved'),true);return true;}
function supportFormHtml(){
 const mine=(S.supportMessages||[]).filter(x=>S.user&&String(x.email||'').toLowerCase()===String(S.user.email).toLowerCase());
 return `<div class="ptop" style="margin-top:22px"><b>${t('supportFormTitle')}</b></div>
 <label>${t('yourRating')}</label><select id="sup-rating">${[5,4,3,2,1].map(n=>`<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select>
 <label>${t('yourMessage')}</label><textarea id="sup-message"></textarea>
 <button class="btn admin-save" onclick="submitSupport()">${t('sendSupport')}</button><div class="msg" id="supportMsg"></div>
 <div id="mySupport">${mine.map(x=>`<div class="row"><span><b>${'★'.repeat(Math.max(0,Math.min(5,Number(x.rating)||0)))}</b><small>${esc(x.message||t('rating'))}</small>${x.reply?`<small>${t('reply')}: ${esc(x.reply)}</small>`:''}</span></div>`).join('')}</div>`;
}
function submitSupport(data){
 if(!S.user){msg('supportMsg',t('loginFirst'),false);return false;}
 const d=data||{rating:Number(document.getElementById('sup-rating').value),message:document.getElementById('sup-message').value.trim()};
 if(!String(d.message||'').trim()){msg('supportMsg',t('fill'),false);return false;}
 const entry={id:'sup-'+Date.now(),name:S.user.name,email:S.user.email,rating:Math.max(1,Math.min(5,Number(d.rating)||5)),message:String(d.message).trim(),reply:'',date:todayIso(),status:'open'};
 S.supportMessages=S.supportMessages||[];S.supportMessages.unshift(entry);save(S);
 const ta=document.getElementById('sup-message');if(ta)ta.value='';
 const box=document.getElementById('mySupport');if(box)box.innerHTML=`<div class="row"><span><b>${'★'.repeat(entry.rating)}</b><small>${esc(entry.message)}</small></span></div>`+box.innerHTML;
 msg('supportMsg',t('supportThanks'),true);return entry.id;
}

/* --- bookings / library / templates --- */
function bookingsHtml(){
 const list=S.bookings||[];
 return `<h2>${t('bookings')}</h2>${adminHead('bookingsNote')}
 <div class="panel admin-panel"><div class="ptop"><b>${t('addBooking')}</b><span class="badge">${num(list.length)}</span></div>
 <label>${t('bookingName')}</label><input id="nb-name">
 <label>${t('service')} (${t('planNameAr')})</label><input id="nb-service-ar">
 <label>${t('service')} (${t('planNameEn')})</label><input id="nb-service-en">
 <label>${t('date')}</label><input id="nb-date" type="date" value="${todayIso()}">
 <label>${t('time')}</label><input id="nb-time" type="time" value="12:00">
 <label>${t('statusLbl')}</label><select id="nb-status">${['pending','confirmed','done','cancelled'].map(s=>`<option value="${s}">${t('bk'+s[0].toUpperCase()+s.slice(1))}</option>`).join('')}</select>
 <button class="btn admin-save" onclick="addBooking()">${t('addBooking')}</button></div>
 <div class="panel admin-panel">${list.length?list.map(x=>`<div class="row"><span><b>${esc(custName(x.name))}</b><small>${esc(L()==='ar'?(x.serviceAr||x.serviceEn||''):(x.serviceEn||x.serviceAr||''))} · ${esc(x.date||'')} · ${esc(x.time||'')}</small></span>
 <span class="admin-actions"><select id="bk-status-${x.id}" onchange="saveBookingStatus('${x.id}',this.value)">${['pending','confirmed','done','cancelled'].map(s=>`<option value="${s}" ${x.status===s?'selected':''}>${t('bk'+s[0].toUpperCase()+s.slice(1))}</option>`).join('')}</select><button class="ghost" onclick="deleteBooking('${x.id}')">${t('del')}</button></span></div>`).join(''):`<p class="sub">${t('noBookings')}</p>`}</div>`;
}
function addBooking(data){
 const d=data||{name:document.getElementById('nb-name').value.trim(),serviceAr:document.getElementById('nb-service-ar').value.trim(),serviceEn:document.getElementById('nb-service-en').value.trim(),date:document.getElementById('nb-date').value,time:document.getElementById('nb-time').value,status:document.getElementById('nb-status').value};
 if(!String(d.name||'').trim()||(!String(d.serviceAr||'').trim()&&!String(d.serviceEn||'').trim())){msg('m',t('fill'),false);return false;}
 const b={id:'bk-'+Date.now(),name:String(d.name).trim(),serviceAr:String(d.serviceAr||d.serviceEn||'').trim(),serviceEn:String(d.serviceEn||d.serviceAr||'').trim(),date:d.date||todayIso(),time:d.time||'',status:d.status||'pending'};
 S.bookings=S.bookings||[];S.bookings.unshift(b);save(S);renderAdmin();msg('m',t('saved'),true);return b.id;
}
function saveBookingStatus(id,status){const x=(S.bookings||[]).find(b=>b.id===id);if(!x)return false;x.status=status;save(S);renderAdmin();msg('m',t('saved'),true);return true;}
function deleteBooking(id){if(typeof confirm==='function'&&!confirm(t('confirmDelete')))return false;S.bookings=(S.bookings||[]).filter(b=>b.id!==id);save(S);renderAdmin();msg('m',t('saved'),true);return true;}
function collectionHtml(kind){
 const isLib=kind==='library';const list=(isLib?S.library:S.templates)||[];
 const p=isLib?'lib':'tpl';
 return `<h2>${t(kind)}</h2>${adminHead(isLib?'libraryNote':'templatesNote')}
 <div class="panel admin-panel"><div class="ptop"><b>${t(isLib?'addLibraryItem':'addTemplate')}</b><span class="badge">${num(list.length)}</span></div>
 <label>${t('titleLbl')} (${t('planNameAr')})</label><input id="${p}-new-title-ar">
 <label>${t('titleLbl')} (${t('planNameEn')})</label><input id="${p}-new-title-en">
 <label>${t('descLbl')} (${t('planNameAr')})</label><input id="${p}-new-desc-ar">
 <label>${t('descLbl')} (${t('planNameEn')})</label><input id="${p}-new-desc-en">
 <label>${t('categoryLbl')}</label><input id="${p}-new-cat">
 <button class="btn admin-save" onclick="addCollectionItem('${kind}')">${t(isLib?'addLibraryItem':'addTemplate')}</button></div>
 <div class="panel admin-panel">${list.length?list.map(x=>`<details class="admin-tool-details"><summary><b>${esc(L()==='ar'?x.titleAr:x.titleEn)}</b>${x.category?' · '+esc(categoryLabel(x.category)):''}</summary>
 <p class="admin-note">${esc(L()==='ar'?x.descAr:x.descEn)}</p>
 <label>${t('titleLbl')} (${t('planNameAr')})</label><input id="${p}-title-ar-${x.id}" value="${esc(x.titleAr||'')}">
 <label>${t('titleLbl')} (${t('planNameEn')})</label><input id="${p}-title-en-${x.id}" value="${esc(x.titleEn||'')}">
 <label>${t('descLbl')} (${t('planNameAr')})</label><input id="${p}-desc-ar-${x.id}" value="${esc(x.descAr||'')}">
 <label>${t('descLbl')} (${t('planNameEn')})</label><input id="${p}-desc-en-${x.id}" value="${esc(x.descEn||'')}">
 <label>${t('categoryLbl')}</label><input id="${p}-cat-${x.id}" value="${esc(x.category||'')}">
 <div class="admin-actions" style="margin-top:14px"><button class="btn" onclick="saveCollectionItem('${kind}','${x.id}')">${t('save')}</button><button class="ghost" onclick="deleteCollectionItem('${kind}','${x.id}')">${t('del')}</button></div></details>`).join(''):`<p class="sub">${t('noItems')}</p>`}</div>`;
}
function libraryHtml(){return collectionHtml('library');}
function templatesHtml(){return collectionHtml('templates');}
function addCollectionItem(kind,data){
 const p=kind==='library'?'lib':'tpl';
 const d=data||{titleAr:document.getElementById(p+'-new-title-ar').value.trim(),titleEn:document.getElementById(p+'-new-title-en').value.trim(),descAr:document.getElementById(p+'-new-desc-ar').value.trim(),descEn:document.getElementById(p+'-new-desc-en').value.trim(),category:document.getElementById(p+'-new-cat').value.trim()};
 if(!String(d.titleAr||'').trim()||!String(d.titleEn||'').trim()){msg('m',t('needNames'),false);return false;}
 const item={id:p+'-'+Date.now(),titleAr:String(d.titleAr).trim(),titleEn:String(d.titleEn).trim(),descAr:String(d.descAr||''),descEn:String(d.descEn||''),category:String(d.category||'')};
 if(kind==='library'){S.library=S.library||[];S.library.unshift(item);}else{S.templates=S.templates||[];S.templates.unshift(item);}
 save(S);renderAdmin();msg('m',t('saved'),true);return item.id;
}
function saveCollectionItem(kind,id,data){
 const list=kind==='library'?S.library:S.templates;const x=(list||[]).find(i=>i.id===id);if(!x)return false;
 const p=kind==='library'?'lib':'tpl';
 const d=data||{titleAr:document.getElementById(p+'-title-ar-'+id).value.trim(),titleEn:document.getElementById(p+'-title-en-'+id).value.trim(),descAr:document.getElementById(p+'-desc-ar-'+id).value.trim(),descEn:document.getElementById(p+'-desc-en-'+id).value.trim(),category:document.getElementById(p+'-cat-'+id).value.trim()};
 if(!String(d.titleAr||'').trim()||!String(d.titleEn||'').trim()){msg('m',t('needNames'),false);return false;}
 Object.assign(x,{titleAr:String(d.titleAr).trim(),titleEn:String(d.titleEn).trim(),descAr:String(d.descAr||''),descEn:String(d.descEn||''),category:String(d.category||'')});
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function deleteCollectionItem(kind,id){if(typeof confirm==='function'&&!confirm(t('confirmDelete')))return false;
 if(kind==='library')S.library=(S.library||[]).filter(i=>i.id!==id);else S.templates=(S.templates||[]).filter(i=>i.id!==id);
 save(S);renderAdmin();msg('m',t('saved'),true);return true;
}
function renderLibraryOnTools(){
 const grid=document.getElementById('toolsGrid');if(!grid||document.getElementById('libraryOnTools'))return;
 const card=x=>`<div class="card"><b>${esc(L()==='ar'?x.titleAr:x.titleEn)}</b><p>${esc(L()==='ar'?x.descAr:x.descEn)}</p>${x.category?`<span class="pts">${esc(categoryLabel(x.category))}</span>`:''}</div>`;
 grid.insertAdjacentHTML('afterend',`<section id="libraryOnTools"><h2>${t('libraryOnTools')}</h2><div class="grid3" style="margin-top:22px">${(S.library||[]).slice(0,3).map(card).join('')}${(S.templates||[]).slice(0,3).map(card).join('')}</div></section>`);
}

/* --- onboarding --- */
function onboardingData(){const a=currentAccount();return (a&&a.onboarding)||S.onboarding||{};}
function journeySteps(){
 const o=onboardingData();const a=currentAccount();
 return [[t('stepAccount'),!!(a&&a.approvalStatus==='approved')],[t('stepLevel'),!!o.level],[t('stepBrand'),!!(o.brandName&&o.country)],[t('stepFirstTool'),(S.history||[]).length>0],[t('stepPlan'),!!S.plan]];
}
function injectOnboarding(){
 if(!S.user||document.getElementById('onboardingBox'))return;
 const anchor=document.getElementById('quickTools');if(!anchor||!anchor.parentElement)return;
 const o=onboardingData();const steps=journeySteps();const done=steps.filter(s=>s[1]).length,pct=Math.round(done/steps.length*100);
 const html=`<section id="onboardingBox"><div class="panel"><div class="ptop"><b>${t('onboardingTitle')}</b><span class="badge">${num(pct)}%</span></div>
 <p class="admin-note">${t('onboardingNote')}</p><div class="bar"><i style="width:${pct}%"></i></div>
 <p class="admin-note"><b>${t('journey')}</b></p>${steps.map(s=>`<div class="row"><span>${s[1]?'✓':'○'} ${esc(s[0])}</span></div>`).join('')}
 <label>${t('level')}</label><select id="ob-level">${[['beginner','beginner'],['intermediate','intermediate'],['advanced','advanced']].map(x=>`<option value="${x[0]}" ${o.level===x[0]?'selected':''}>${t(x[1])}</option>`).join('')}</select>
 <label>${t('brandName')}</label><input id="ob-brand" value="${esc(o.brandName||'')}">
 <label>${t('country')}</label><input id="ob-country" value="${esc(o.country||'')}">
 <button class="btn admin-save" onclick="saveOnboarding()">${t('saveOnboarding')}</button><div class="msg" id="obMsg"></div></div></section>`;
 anchor.parentElement.insertAdjacentHTML('beforebegin',html);
}
function saveOnboarding(data){
 const d=data||{level:document.getElementById('ob-level').value,brandName:document.getElementById('ob-brand').value.trim(),country:document.getElementById('ob-country').value.trim()};
 const o={level:d.level||'beginner',brandName:String(d.brandName||'').trim(),country:String(d.country||'').trim()};
 S.onboarding=o;const a=currentAccount();if(a)a.onboarding=o;
 save(S);msg('obMsg',t('saved'),true);
 const box=document.getElementById('onboardingBox');if(box){box.remove();injectOnboarding();msg('obMsg',t('saved'),true);}
 return true;
}

/* --- tool extra fields + real outputs --- */
function extraVal(id){const el=document.getElementById('extra-'+id);return el?String(el.value||'').trim():'';}
function extraNum(id){return Number(extraVal(id))||0;}
function toolExtraHtml(id){
 const numField=(fid,label)=>`<label>${t(label)}</label><input id="extra-${fid}" type="number" min="0" inputmode="decimal">`;
 const txtField=(fid,label)=>`<label>${t(label)}</label><input id="extra-${fid}">`;
 let inner='';
 if(id==='profit-calculator')inner=numField('cost','unitCost')+numField('shipping','shippingCost')+numField('ad','adCost')+numField('fixed','fixedCost')+numField('price','sellingPrice')+numField('qty','quantity');
 else if(id==='legal-pages')inner=`<label>${t('pageType')}</label><select id="extra-pageType">${[['privacy','privacy'],['terms','terms'],['refund','refund'],['cookies','cookies']].map(x=>`<option value="${x[0]}">${t(x[1])}</option>`).join('')}</select>`+txtField('country','country')+numField('days','returnDays');
 else if(id==='landing-content')inner=txtField('benefit','benefit')+txtField('audience','audience')+txtField('offer','offer');
 else if(id==='social-integration')inner=`<label>${t('platform')}</label><select id="extra-platform"><option value="meta">Meta</option><option value="tiktok">TikTok</option><option value="ga">Google Analytics</option><option value="snapchat">Snapchat</option></select>`+txtField('websiteType','websiteType');
 else if(id==='email-marketing')inner=`<label>${t('platform')}</label><select id="extra-platform"><option value="resend">Resend</option><option value="crm">CRM</option><option value="other">${t('all')}</option></select>`+txtField('offer','offer');
 else if(id==='product-source')inner=txtField('category','categoryLbl')+txtField('budget','budgetLbl');
 else if(id==='website-construction')inner=txtField('domain','domain')+txtField('platformName','platform')+txtField('websiteType','websiteType');
 else if(id==='booking-page-content')inner=txtField('service','service')+txtField('duration','duration')+txtField('offer','offer')+txtField('location','location');
 if(!inner)return '';
 return `<div class="tool-extra"><p class="admin-note">${t('fillDetails')}</p>${inner}</div>`;
}
function injectToolExtra(x){
 const btn=document.querySelector('.form .btn');if(!btn||document.getElementById('toolExtra'))return;
 const html=toolExtraHtml(x.id);
 if(html)btn.insertAdjacentHTML('beforebegin',`<div id="toolExtra">${html}</div>`);
 if(S.user&&!allowedTool(x.id))btn.insertAdjacentHTML('beforebegin',`<div class="msg err" style="display:block">${t('lockedUpgrade')}<br><a class="btn" style="margin-top:10px" href="plans.html">${t('viewPlans')}</a></div>`);
}
function profitCalc(d){
 const cost=Number(d.cost)||0,shipping=Number(d.shipping)||0,ad=Number(d.ad)||0,fixed=Number(d.fixed)||0,price=Number(d.price)||0,qty=Math.max(0,Number(d.qty)||0);
 const unitCost=cost+shipping+ad,profit=price-unitCost,margin=price?profit/price*100:0;
 const breakEven=profit>0&&fixed>0?Math.ceil(fixed/profit):(fixed>0?Infinity:0);
 return {unitCost,profit,margin,totalProfit:profit*qty-fixed,revenue:price*qty,breakEven};
}
function legalTemplate(type,proj,country,days){
 const ar=L()==='ar';const c=country||(ar?'بلدك':'your country');const d=days||14;
 if(ar){
  if(type==='privacy')return ['سياسة الخصوصية — '+proj,'١) احنا بنجمع بس البيانات اللي محتاجينها عشان نكمل طلبك: الاسم ورقم التليفون والعنوان.','٢) مش بنبيع بياناتك لأي حد، ومش بنشاركها غير مع شركة الشحن عشان توصلك طلبك.','٣) تقدر تطلب تعديل أو حذف بياناتك في أي وقت بمراسلتنا.','٤) بنستخدم الكوكيز عشان نفهم زيارات الموقع ونحسن تجربتك.','القانون اللي بيحكم الصفحة دي هو قانون '+c+'.'];
  if(type==='terms')return ['الشروط والأحكام — '+proj,'١) استخدامك للموقع معناه إنك موافق على الشروط دي.','٢) الأسعار والمنتجات ممكن تتغير، والسعر النهائي هو اللي بيظهر وانت بتأكد الطلب.','٣) الطلب بيعتبر مؤكد بعد ما نتواصل معاك ونأكد البيانات.','٤) أي استخدام غلط للموقع ممكن يوقف حسابك.','القانون اللي بيحكم الشروط دي هو قانون '+c+'.'];
  if(type==='refund')return ['سياسة الاسترجاع والاستبدال — '+proj,'١) تقدر تسترجع أو تستبدل خلال '+d+' يوم من الاستلام لو المنتج بحالته الأصلية.','٢) لو المنتج وصلك تالف أو غلط، الاسترجاع والشحن علينا.','٣) الفلوس بترجع بنفس طريقة الدفع خلال أيام العمل المعتادة بعد ما يوصلنا المنتج.','٤) المنتجات الشخصية أو المفتوحة لأسباب صحية مش بتتسترجع.','كلمنا قبل ما تبعت المنتج عشان نرتب معاك الشحن.'];
  return ['سياسة الكوكيز — '+proj,'١) بنستخدم كوكيز أساسية عشان الموقع يشتغل وسلة الشراء تفضل محفوظة.','٢) كوكيز التحليل بتساعدنا نفهم الزيارات من غير ما نعرف شخصيتك.','٣) كوكيز الإعلانات بتظهرلك عروض قريبة من اهتمامك.','٤) تقدر تقفل الكوكيز من إعدادات المتصفح، وبعض أجزاء الموقع ممكن ما تشتغلش كويس.'];
 }
 if(type==='privacy')return ['Privacy policy — '+proj,'1) We collect only the data needed to complete your order: name, phone and address.','2) We never sell your data and share it only with the delivery company.','3) You can ask us to edit or delete your data at any time.','4) Cookies help us understand visits and improve your experience.','This page is governed by the laws of '+c+'.'];
 if(type==='terms')return ['Terms and conditions — '+proj,'1) Using this site means you agree to these terms.','2) Prices and products may change; the final price is the one shown when you confirm your order.','3) An order is confirmed after we contact you and verify the details.','4) Misuse of the site may suspend your account.','These terms are governed by the laws of '+c+'.'];
 if(type==='refund')return ['Refund and exchange policy — '+proj,'1) You may return or exchange within '+d+' days of delivery if the item is in its original condition.','2) If an item arrives damaged or wrong, return shipping is on us.','3) Refunds go back through the original payment method after we receive the item.','4) Personal or opened hygiene items cannot be returned.','Contact us before sending anything back so we can arrange shipping.'];
 return ['Cookie policy — '+proj,'1) Essential cookies keep the site and your cart working.','2) Analytics cookies help us understand visits without identifying you.','3) Advertising cookies show offers closer to your interests.','4) You can disable cookies in your browser; some parts of the site may not work well.'];
}
const TOOL_LINES={
'analysis-identity':{ar:['حدد عميلك المثالي بجملة واحدة، وبعدين اختار اسم سهل النطق والكتابة.','اختار لونين أساسيين وخط واحد، وثبتهم في كل مكان.'],en:['Define your ideal customer in one sentence, then pick a name that is easy to say and spell.','Choose two main colours and one font, and use them everywhere.']},
'social-media':{ar:['ابدأ بخطاف في أول سطر، وبعدين قيمة واحدة واضحة، واختم بدعوة بسيطة.','انشر ٣ مرات في الأسبوع ورد على كل تعليق في نفس اليوم.'],en:['Open with a hook, give one clear value, end with a simple call to action.','Post three times a week and reply to every comment the same day.']},
'marketing-plan':{ar:['الأسبوع الأول: محتوى تعريفي، التاني: إثبات اجتماعي، التالت: عرض، الرابع: إعادة استهداف.','قيس النتيجة كل أسبوع وغيّر حاجة واحدة بس في كل مرة.'],en:['Week 1: introduction, week 2: social proof, week 3: offer, week 4: retargeting.','Measure weekly and change one thing at a time.']},
'ad-creative':{ar:['اعمل ٣ نسخ: مشكلة وحل، قبل وبعد، وشهادة عميل.','أول ٣ ثواني هي اللي بتقرر، خلي الرسالة واضحة من أول لقطة.'],en:['Make three versions: problem-solution, before-after, and a customer quote.','The first three seconds decide, so make the message clear immediately.']},
'ai-assistant':{ar:['اكتب سؤالك محدد: الهدف، والميزانية، والوقت المتاح.','خد الإجابة وجرّبها على نطاق صغير قبل ما تكبر.'],en:['Ask specifically: goal, budget and available time.','Test the answer small before scaling it.']},
'brand-naming':{ar:['جرّب الاسم بصوت عالي، وتأكد إنه سهل يتكتب من أول مرة.','اتأكد إن الدومين وحسابات السوشيال متاحة بنفس الاسم.'],en:['Say the name out loud and check it is easy to spell first time.','Check the domain and social handles are available.']},
'visual-identity':{ar:['لون أساسي للثقة ولون تاني للفت النظر، وخلفية هادية.','ثبت نفس الخط والأسلوب في الصور والمنشورات.'],en:['One colour for trust, one for attention, and a calm background.','Keep the same font and style across photos and posts.']},
'deep-analysis':{ar:['شوف أكبر ٣ منافسين: سعرهم، عرضهم، وأكتر حاجة عملائهم بيشتكوا منها.','الفرصة بتاعتك غالبًا في الشكوى اللي محدش بيحلها.'],en:['Study your top three competitors: price, offer, and their customers top complaint.','Your opportunity is usually the complaint nobody fixes.']},
'build-my-version':{ar:['خد الفكرة الناجحة وغيّر الجمهور أو التغليف أو طريقة التقديم.','متقلدش الاسم والشكل، اعمل نسختك بصوتك.'],en:['Take the proven idea and change the audience, packaging or presentation.','Do not copy the name and look; make your own version.']},
'daily-funnel':{ar:['اقسم هدفك الشهري على ٣٠ عشان تعرف طلبات كل يوم.','لو نسبة الشراء ٢٪، محتاج ٥٠ زيارة لكل طلب.'],en:['Divide your monthly goal by 30 to get daily orders.','At a 2% conversion rate you need 50 visits per order.']},
'monthly-goal-planner':{ar:['هدف واحد كبير للشهر، و٤ مهام أسبوعية توصلك ليه.','راجع أرقامك كل جمعة وعدّل الأسبوع اللي بعده.'],en:['One big monthly goal and four weekly tasks that reach it.','Review your numbers every Friday and adjust next week.']},
'script-writer':{ar:['ابدأ بسؤال أو موقف من حياة عميلك، وبعدين الحل في ٣ خطوات.','اختم بدعوة واحدة واضحة: ابعت رسالة أو اطلب دلوقتي.'],en:['Start with a question from your customer life, then the solution in three steps.','End with one clear call: message us or order now.']},
'caption-generator':{ar:['أول سطر هو العنوان، خليه قصير وواضح.','حط ٣ لـ ٥ هاشتاجات قريبة من مجالك وبلدك.'],en:['The first line is the headline; keep it short and clear.','Add three to five hashtags close to your field and country.']},
'reels-studio':{ar:['صور عمودي، إضاءة طبيعية، وابدأ بالنتيجة قبل الشرح.','ريل واحد يوميًا لمدة أسبوعين وبعدين قيس.'],en:['Film vertically in natural light and show the result before explaining.','One reel a day for two weeks, then measure.']},
'content-rewriter':{ar:['خلي الجمل قصيرة، وكلمة واحدة لكل فكرة.','اقرأ النص بصوت عالي واحذف أي كلمة ملهاش لازمة.'],en:['Keep sentences short, one idea per sentence.','Read it aloud and delete any word you do not need.']},
'qa-generator':{ar:['جاوب على السعر والشحن والاسترجاع قبل ما العميل يسأل.','حط الأسئلة دي في صفحة المنتج والهايلايت.'],en:['Answer price, shipping and returns before the customer asks.','Put these answers on the product page and highlights.']},
'idea-lab':{ar:['جرّب فكرة واحدة أسبوعيًا وقيس رد فعل الناس.','الأفكار اللي بتجيب أسئلة في التعليقات هي اللي تكمل بيها.'],en:['Test one idea a week and measure the reaction.','Ideas that bring questions in comments are the ones to continue.']},
'trends-tracker':{ar:['اربط الترند بمشكلة عميلك، مش بس بالضحك.','انشر بسرعة، الترند عمره أيام.'],en:['Tie the trend to your customer problem, not only to humour.','Post fast; trends live for days.']},
'campaign-launch':{ar:['ابدأ بميزانية اختبار صغيرة ٣ أيام، وبعدين كبر اللي نجح.','حملة واحدة وهدف واحد، متشتتش الميزانية.'],en:['Start with a small three-day test budget, then scale what works.','One campaign, one goal; do not split the budget.']},
'tracking-analytics':{ar:['تأكد إن أحداث المشاهدة والإضافة للسلة والشراء بتتسجل.','قارن تكلفة الطلب بسعر البيع قبل ما تزود الميزانية.'],en:['Make sure view, add-to-cart and purchase events are recorded.','Compare cost per order with selling price before raising budget.']},
'external-tools':{ar:['ابدأ بالأدوات المجانية، وادفع بس لما الأداة توفرلك وقت واضح.','أداة واحدة لكل مهمة عشان متتلخبطش.'],en:['Start free and pay only when a tool clearly saves you time.','One tool per job so you stay organised.']},
'chatbot-setup':{ar:['جهز ردود السعر والشحن ومواعيد العمل الأول.','خلي دايمًا اختيار يوصل العميل لإنسان حقيقي.'],en:['Prepare price, shipping and working-hours replies first.','Always offer a path to a real human.']},
'content-calendar':{ar:['٣ منشورات تعليمية، ٢ إثبات اجتماعي، ٢ عرض كل أسبوع.','صور محتوى الأسبوع كله في يوم واحد.'],en:['Three educational posts, two social proof, two offers each week.','Film the whole week of content in one day.']},
'offer-builder':{ar:['العرض القوي: نتيجة واضحة + ضمان + سبب للشراء دلوقتي.','متزودش خصم بس، زود قيمة العميل يحس بيها.'],en:['A strong offer: clear result, guarantee, and a reason to buy now.','Do not only add discount; add value the customer feels.']},
'review-replies':{ar:['اشكر العميل باسمه واذكر الحاجة اللي عجبته.','في التقييم الصعب: اعتذر، حل، وادعوه يكلمك خاص.'],en:['Thank the customer by name and mention what they liked.','For a tough review: apologise, fix, invite them to message you.']},
'competitor-analysis':{ar:['سجل سعر وعرض وتقييم كل منافس في جدول بسيط.','تميز بحاجة واحدة واضحة العميل يفتكرها.'],en:['Record each competitor price, offer and rating in a simple table.','Stand out with one clear thing customers remember.']}};
function toolOutput(x,proj,desc,tone){
 const ar=L()==='ar';const head=ar?'لمشروع «'+proj+'» — '+x.ar[0]+':':'For "'+proj+'" — '+x.en[0]+':';
 const toneLine=desc?(ar?'على وصفك: '+desc:'Based on your description: '+desc):'';
 let lines=[head];
 if(x.id==='profit-calculator'){
  const r=profitCalc({cost:extraNum('cost'),shipping:extraNum('shipping'),ad:extraNum('ad'),fixed:extraNum('fixed'),price:extraNum('price'),qty:extraNum('qty')});
  lines=ar?[head,'تكلفة القطعة الكاملة: '+r.unitCost.toFixed(2)+' جنيه','ربح القطعة: '+r.profit.toFixed(2)+' جنيه','هامش الربح: '+r.margin.toFixed(1)+'%','إجمالي المبيعات: '+r.revenue.toFixed(2)+' جنيه','صافي الربح بعد التكاليف الثابتة: '+r.totalProfit.toFixed(2)+' جنيه',r.breakEven===Infinity?'بالسعر ده مش هتغطي تكاليفك الثابتة، ارفع السعر أو قلل التكلفة.':'نقطة التعادل: محتاج تبيع '+num(r.breakEven)+' قطعة عشان تغطي تكاليفك الثابتة.']
   :[head,'Full cost per item: '+r.unitCost.toFixed(2)+' EGP','Profit per item: '+r.profit.toFixed(2)+' EGP','Profit margin: '+r.margin.toFixed(1)+'%','Total revenue: '+r.revenue.toFixed(2)+' EGP','Net profit after fixed costs: '+r.totalProfit.toFixed(2)+' EGP',r.breakEven===Infinity?'At this price you will not cover fixed costs. Raise the price or cut costs.':'Break-even: sell '+r.breakEven+' items to cover your fixed costs.'];
 }else if(x.id==='legal-pages'){
  lines=legalTemplate(extraVal('pageType')||'privacy',proj,extraVal('country'),extraNum('days')||14);
 }else if(x.id==='landing-content'){
  const benefit=extraVal('benefit')||(ar?'نتيجة واضحة من غير تعقيد':'a clear result without hassle');
  const audience=extraVal('audience')||(ar?'عملائك':'your customers');const offer=extraVal('offer');
  lines=ar?[head,'العنوان الرئيسي: '+proj+' — '+benefit,'لمن؟ معمول مخصوص لـ '+audience+'.','المميزات: جودة مضمونة، توصيل سريع، ودعم يرد عليك بسرعة.','أسئلة شائعة: الشحن بياخد قد ايه؟ الدفع عند الاستلام متاح؟ الاسترجاع ازاي؟','دعوة للطلب: اطلب دلوقتي'+(offer?' — '+offer:'')+' وسيب الباقي علينا.']
   :[head,'Hero headline: '+proj+' — '+benefit,'Who it is for: made for '+audience+'.','Benefits: guaranteed quality, fast delivery, and support that replies quickly.','FAQ: How long is shipping? Is cash on delivery available? How do returns work?','Call to action: Order now'+(offer?' — '+offer:'')+' and leave the rest to us.'];
 }else if(x.id==='social-integration'){
  const p=extraVal('platform')||'meta';const site=extraVal('websiteType')||(ar?'موقعك':'your website');
  const names={meta:'Meta Pixel',tiktok:'TikTok Pixel',ga:'Google Analytics',snapchat:'Snapchat Pixel'};
  lines=ar?[head,'١) افتح حساب '+names[p]+' وانسخ رقم التتبع.','٢) حط الرقم في إعدادات '+site+' أو في قسم التتبع والتسويق هنا.','٣) جرّب زيارة وطلب تجريبي وتأكد إن الأحداث بتظهر.','٤) اربط حساب الإعلانات بنفس الرقم قبل ما تبدأ أي حملة.']
   :[head,'1) Open your '+names[p]+' account and copy the tracking ID.','2) Add the ID in your '+site+' settings or in Tracking & marketing here.','3) Test a visit and a test order and confirm events appear.','4) Connect the ad account to the same ID before any campaign.'];
 }else if(x.id==='email-marketing'){
  const p=extraVal('platform')||'resend';const offer=extraVal('offer');
  lines=ar?[head,'الإيميل الأول (ترحيب): أهلًا بيك في '+proj+'، دي بدايتك معانا.','الإيميل التاني (قيمة): نصيحة سريعة تنفعك قبل ما تشتري.','الإيميل التالت (عرض): '+(offer||'عرض خاص لأول طلب')+'.','إيميل السلة المتروكة: نسيت حاجة؟ طلبك مستنيك وكمله في دقيقة.','الأداة: '+(p==='resend'?'Resend للإرسال، واربط دومينك عشان الإيميلات متروحش سبام.':p==='crm'?'نظام CRM لمتابعة العملاء وتقسيمهم حسب اهتمامهم.':'أي أداة إيميل، المهم الدومين يكون موثق.') ]
   :[head,'Email 1 (welcome): Welcome to '+proj+', here is your start with us.','Email 2 (value): A quick tip that helps before you buy.','Email 3 (offer): '+(offer||'A special first-order offer')+'.','Abandoned cart: Forgot something? Your order is waiting and takes a minute to finish.','Tool: '+(p==='resend'?'Resend for sending; verify your domain so emails avoid spam.':p==='crm'?'A CRM to follow customers and segment them by interest.':'Any email tool; a verified domain matters most.')];
 }else if(x.id==='product-source'){
  const cat=extraVal('category');const items=(S.library||[]).filter(i=>!cat||String(i.category||'').toLowerCase().includes(cat.toLowerCase())||(L()==='ar'?i.titleAr:i.titleEn).includes(cat));
  const list=(items.length?items:(S.library||[])).slice(0,5);
  lines=[head].concat(list.map((i,n)=>(n+1)+') '+(L()==='ar'?i.titleAr+' — '+i.descAr:i.titleEn+' — '+i.descEn)));
  if(extraVal('budget'))lines.push(ar?'على ميزانيتك ('+extraVal('budget')+') ابدأ بمنتج واحد واختبره قبل ما توسع.':'With your budget ('+extraVal('budget')+') start with one product and test it before expanding.');
 }else if(x.id==='website-construction'){
  const domain=extraVal('domain')||(ar?'دومينك':'your domain');const platform=extraVal('platformName')||(ar?'منصة المتجر':'your store platform');
  lines=ar?[head,'١) احجز الدومين '+domain+' واربطه بـ '+platform+' من إعدادات DNS.','٢) فعّل شهادة الأمان SSL وتأكد إن الموقع بيفتح بـ https.','٣) اعمل صفحات: الرئيسية، المنتجات، من نحن، تواصل، والسياسات القانونية.','٤) اربط حسابات السوشيال وأرقام التتبع.','٥) اعمل إيميل رسمي على الدومين وجرّب طلب كامل من الموبايل.']
   :[head,'1) Register '+domain+' and connect it to '+platform+' through DNS settings.','2) Enable SSL and confirm the site opens with https.','3) Create pages: home, products, about, contact, and legal policies.','4) Connect social accounts and tracking IDs.','5) Create a domain email and test a full order from your phone.'];
 }else if(x.id==='booking-page-content'){
  const service=extraVal('service')||(ar?'خدمتك':'your service');const duration=extraVal('duration');const offer=extraVal('offer');const loc=extraVal('location');
  lines=ar?[head,'العنوان: احجز '+service+' في '+proj,'الوصف: خدمة مريحة ومواعيد واضحة'+(duration?'، المدة '+duration:'')+(loc?'، المكان '+loc:'')+'.','السعر: '+(offer||'هيظهر قبل تأكيد الحجز')+'، ومن غير مفاجآت.','ليه تحجز معانا؟ تأكيد سريع، تذكير قبل الموعد، وإلغاء سهل.','زرار الحجز: احجز موعدك دلوقتي.']
   :[head,'Headline: Book '+service+' at '+proj,'Description: A comfortable service with clear times'+(duration?', duration '+duration:'')+(loc?', location '+loc:'')+'.','Price: '+(offer||'shown before you confirm')+', with no surprises.','Why book with us? Fast confirmation, a reminder before your time, and easy cancellation.','Booking button: Book your time now.'];
 }else{
  const spec=TOOL_LINES[x.id];
  lines=[head,ar?x.ar[1]:x.en[1]].concat(spec?(ar?spec.ar:spec.en):[]);
 }
 if(toneLine)lines.splice(1,0,toneLine);
 return lines;
}
function copyResult(){
 const text=window._lastResult||'';if(!text)return false;
 try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text);}catch(e){}
 msg('m',t('copied'),true);return true;
}
function exportResult(){
 const text=window._lastResult||'';if(!text)return false;
 try{const blob=new Blob([text],{type:'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='sellora-result.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);}catch(e){}
 return text;
}


/* Micro-interactions: suitable subset only, blue identity, motion-safe. */
(function(){
"use strict";
var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=window.matchMedia&&window.matchMedia("(pointer: fine)").matches;
var ar=(document.documentElement.lang||"ar")==="ar";
function q(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
/* Hold-to-confirm replaces the native confirm for that one action. */
var bypassUntil=0,origConfirm=window.confirm;
if(typeof origConfirm==="function"){window.confirm=function(m){if(Date.now()<bypassUntil){bypassUntil=0;return true;}return origConfirm.call(window,m);};}
function isDeleteBtn(b){
 if(!b||b.dataset.mxHold)return false;
 var oc=b.getAttribute("onclick")||"";
 if(/delete/i.test(oc))return true;
 var f=b.closest&&b.closest("form");
 if(f){var a=f.querySelector('input[name="action"]');if(a&&/delete/i.test(a.value))return true;
   if(f.querySelector('input[name="confirm_delete"]'))return true;}
 return false;
}
function armHold(b){
 if(!isDeleteBtn(b))return;b.dataset.mxHold="1";b.classList.add("mx-hold");
 var hint=ar?"اضغط مطولًا للتأكيد":"Press and hold to confirm";
 b.title=hint;b.setAttribute("aria-label",((b.textContent||"").trim()+" — "+hint));
 var timer=null;
 function start(ev){
   if(b.dataset.mxHeld==="1")return;
   if(ev.type==="keydown"&&(ev.repeat||(ev.key!=="Enter"&&ev.key!==" ")))return;
   if(ev.type==="keydown")ev.preventDefault();
   b.classList.add("mx-holding");
   timer=setTimeout(function(){
     b.classList.remove("mx-holding");b.dataset.mxHeld="1";bypassUntil=Date.now()+2500;
     b.click();
     setTimeout(function(){delete b.dataset.mxHeld;},600);
   },900);
 }
 function cancel(){if(timer)clearTimeout(timer);timer=null;b.classList.remove("mx-holding");}
 b.addEventListener("pointerdown",start);
 ["pointerup","pointerleave","pointercancel"].forEach(function(e){b.addEventListener(e,cancel);});
 b.addEventListener("keydown",start);
 b.addEventListener("keyup",cancel);
 b.addEventListener("click",function(ev){
   if(b.dataset.mxHeld!=="1"){ev.preventDefault();ev.stopImmediatePropagation();}
 },true);
}
function progress(btn){
 if(!btn||btn.classList.contains("mx-progress"))return;
 btn.classList.add("mx-progress");btn.setAttribute("aria-busy","true");
 setTimeout(function(){btn.classList.remove("mx-progress");btn.removeAttribute("aria-busy");},6000);
}
function skeleton(el,ms){
 if(!el||reduced)return;el.classList.add("mx-skeleton");el.setAttribute("aria-busy","true");
 setTimeout(function(){el.classList.remove("mx-skeleton");el.removeAttribute("aria-busy");},ms||380);
}
function pillInit(wrap){
 if(!wrap||wrap.dataset.mxPill)return;
 var items=q(".admin-nav,a",wrap).filter(function(x){return x.offsetParent!==null||x===document.activeElement;});
 if(items.length<2)return;
 wrap.dataset.mxPill="1";wrap.classList.add("mx-pill-wrap");
 var pill=document.createElement("span");pill.className="mx-pill";pill.setAttribute("aria-hidden","true");
 wrap.insertBefore(pill,wrap.firstChild);
 function move(item){
   if(!item){pill.style.opacity="0";return;}
   pill.style.opacity="1";
   pill.style.width=item.offsetWidth+"px";pill.style.height=item.offsetHeight+"px";
   pill.style.transform="translate("+item.offsetLeft+"px,"+item.offsetTop+"px)";
   pill.style.left="0";pill.style.top="0";
 }
 function active(){return wrap.querySelector(".admin-nav.on,a.active");}
 requestAnimationFrame(function(){move(active());});
 items.forEach(function(it){
   it.addEventListener("mouseenter",function(){move(it);});
   it.addEventListener("focus",function(){move(it);});
   it.addEventListener("click",function(){
     move(it);
     if(!it.classList.contains("on")&&!it.classList.contains("active"))
       skeleton(document.querySelector(".admin-main,.app-main,main"),420);
   });
 });
 wrap.addEventListener("mouseleave",function(){move(active());});
 window.addEventListener("resize",function(){move(active());});
}
function hearts(sel){
 if(!sel||sel.dataset.mxHearts)return;sel.dataset.mxHearts="1";
 sel.style.display="none";
 var box=document.createElement("div");box.className="mx-hearts";box.setAttribute("role","group");
 box.setAttribute("aria-label",ar?"تقييمك":"Your rating");
 var path="M12 21s-7.5-4.9-10-9.3C.4 8.6 2.4 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.3 0 5.3 3.6 3.7 6.7C19.5 16.1 12 21 12 21z";
 /* simpler heart path */
 path="M12 21C7 16.5 3 13.2 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.3.9 4.3 2.3 1-1.4 2.6-2.3 4.3-2.3 2.5 0 4.7 1.9 4.7 4.8 0 3.9-4 7.2-9 11.7z";
 for(var n=1;n<=5;n++)(function(n){
   var b=document.createElement("button");b.type="button";b.className="mx-heart";
   b.setAttribute("aria-label",(ar?"تقييم ":"Rate ")+n+" / 5");
   b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="mx-heart-bg" d="'+path+'"/><path class="mx-heart-fill" d="'+path+'"/></svg>';
   b.addEventListener("click",function(){sel.value=String(n);sel.dispatchEvent(new Event("change",{bubbles:true}));paint();});
   box.appendChild(b);
 })(n);
 function paint(){
   var v=parseInt(sel.value,10)||0;
   q(".mx-heart",box).forEach(function(b,i){
     b.classList.toggle("on",i<v);
     b.setAttribute("aria-pressed",i<v?"true":"false");
     b.style.transitionDelay=reduced?"0ms":(i*45)+"ms";
   });
 }
 sel.parentNode.insertBefore(box,sel.nextSibling);paint();
}
function init(root){
 root=root||document;
 q("button",root).forEach(armHold);
 q('input[type="checkbox"]',root).forEach(function(c){
   if(c.dataset.mxT)return;c.dataset.mxT="1";c.classList.add("mx-toggle");
   c.addEventListener("change",function(){c.classList.remove("mx-squash");void c.offsetWidth;c.classList.add("mx-squash");});
 });
 q('input[type="search"],input[id*="Search"],input[id="user-q"]',root).forEach(function(i){i.classList.add("mx-search");});
 q(".admin-sidebar,.admin-tabs,.side-nav",root).forEach(pillInit);
 q("#sup-rating,select[name='rating']",root).forEach(hearts);
 if(fine&&!reduced&&window.innerWidth>900){
   q(".cta .btn,.hero .btn",root).slice(0,1).forEach(function(b){
     if(b.dataset.mxMag)return;b.dataset.mxMag="1";b.classList.add("mx-magnetic");
     b.addEventListener("mousemove",function(e){
       var r=b.getBoundingClientRect();
       var x=Math.max(-5,Math.min(5,(e.clientX-r.left-r.width/2)*.16));
       var y=Math.max(-3,Math.min(3,(e.clientY-r.top-r.height/2)*.16));
       b.style.transform="translate("+x+"px,"+y+"px)";
     });
     b.addEventListener("mouseleave",function(){b.style.transform="";});
   });
   /* velocity tilt, sparingly: landing/tool/plan cards only */
   q(".grid3 .card,.cards .card,.pricing .price-card",root).forEach(function(card){
     if(card.dataset.mxTilt)return;card.dataset.mxTilt="1";card.classList.add("mx-tilt");
     var lastX=0,lastT=0;
     card.addEventListener("mousemove",function(e){
       var now=performance.now(),dt=Math.max(16,now-lastT);
       var vel=Math.max(-1,Math.min(1,(e.clientX-lastX)/dt));
       lastX=e.clientX;lastT=now;
       var r=card.getBoundingClientRect();
       var rx=((e.clientY-r.top)/r.height-.5)*-2.4;
       var ry=((e.clientX-r.left)/r.width-.5)*2.4+vel*1.2;
       card.style.transform="perspective(700px) rotateX("+rx.toFixed(2)+"deg) rotateY("+ry.toFixed(2)+"deg) translateY(-3px)";
     });
     card.addEventListener("mouseleave",function(){card.style.transform="";});
   });
 }
}
/* button -> progress on real submits + tool generate */
document.addEventListener("submit",function(e){
 var b=e.submitter||e.target.querySelector('button[type="submit"],button:not([type])');
 if(b&&!isDeleteBtn(b))progress(b);
},true);
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest("button");
 if(b&&/generate\(\)/.test(b.getAttribute("onclick")||"")){
   progress(b);skeleton(document.getElementById("result"),420);
 }
 var s=e.target.closest&&e.target.closest("summary");
 if(s&&s.parentElement&&s.parentElement.tagName==="DETAILS"){
   var d=s.parentElement,r=d.getBoundingClientRect();
   d.classList.add("mx-origin");
   d.style.setProperty("--mx-ox",Math.round(e.clientX-r.left)+"px");
   d.style.setProperty("--mx-oy",Math.round(e.clientY-r.top)+"px");
 }
},true);
function boot(){init(document);
 if(window.MutationObserver){
   var pending=false;
   new MutationObserver(function(){
     if(pending)return;pending=true;
     requestAnimationFrame(function(){pending=false;init(document);});
   }).observe(document.body,{childList:true,subtree:true});
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
