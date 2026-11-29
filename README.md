# Community Partnership & Networking Workshop PWA

A bilingual (Arabic/English), responsive, offline-capable assessment
application built with HTML, CSS and vanilla JavaScript.

## Features

-   Arabic RTL and English LTR interface with Alexandria typography.
-   Five pre-workshop and five post-workshop multiple-choice questions.
-   One-question-at-a-time quiz, progress indicator and answer
    validation.
-   Automatic scoring (20 points per correct answer).
-   Personal results report and motivational messages.
-   1080 × 1350 PNG result image generation.
-   WhatsApp sharing with a prefilled result message; native image
    sharing is used when supported.
-   Installable PWA with an offline application shell.
-   No account, backend, or external data collection.

## Run locally

Because service workers require HTTPS or localhost, use a local web
server rather than opening `index.html` directly.

### Option 1: VS Code Live Server

1.  Open this folder in Visual Studio Code.
2.  Install the **Live Server** extension.
3.  Right-click `index.html` and choose **Open with Live Server**.

### Option 2: Python

From this project folder run:

``` bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## GitHub Pages deployment (free)

### 1. Create a GitHub account

1.  Visit https://github.com/.
2.  Sign up for a free account or sign in.
3.  Verify your email address if requested.

### 2. Create a repository

1.  Select **New repository**.
2.  Enter `community-partnership-pwa` as the repository name.
3.  Choose **Public**.
4.  Select **Create repository**.

### 3. Upload the project

**Method A --- GitHub website** 1. Open the new repository. 2. Select
**Add file → Upload files**. 3. Upload the contents of this project
folder (not an extra enclosing folder). 4. Confirm that `index.html` is
visible at the repository root. 5. Enter a commit message such as
`Add workshop PWA`. 6. Select **Commit changes**.

**Method B --- GitHub Desktop** 1. Install GitHub Desktop from
https://desktop.github.com/. 2. Sign in and choose **File → Clone
repository**. 3. Clone `community-partnership-pwa` to your computer. 4.
Copy all project contents into the cloned repository folder. 5. In
GitHub Desktop, enter a summary and select **Commit to main**. 6. Select
**Push origin**.

### 4. Enable GitHub Pages

1.  Open the repository's **Settings**.
2.  Select **Pages** in the left navigation.
3.  Under **Build and deployment**, choose **Deploy from a branch**.
4.  Select branch **main** and folder **/(root)**.
5.  Select **Save**.
6.  Wait for the deployment workflow to finish. The first deployment can
    take several minutes.

### 5. Open the published application

Your URL will be:

`https://USERNAME.github.io/community-partnership-pwa/`

Replace `USERNAME` with your GitHub username. You can find the published
URL in **Settings → Pages**.

### 6. Test the PWA

-   Open the URL in Chrome or another supported browser.
-   Switch between Arabic and English.
-   Try the pre-test and post-test.
-   Check the score, correct/incorrect counts and motivational text.
-   Download the result image.
-   Test WhatsApp sharing. On supported mobile browsers, native sharing
    may offer the image file. Otherwise the app downloads the PNG and
    opens WhatsApp with the result text; attach the downloaded image
    manually.
-   Install using the browser's **Install app** option when available.
-   After the first successful online load, switch the device to
    airplane mode and reload to test the cached app shell.

### 7. Update the application

Edit the relevant files, then upload/commit and push the changes to the
`main` branch. GitHub Pages automatically redeploys. If an older version
remains visible, hard-refresh the browser and clear the site's cached
data if necessary.

## Troubleshooting

  -----------------------------------------------------------------------
  Problem                             What to check
  ----------------------------------- -----------------------------------
  404 page                            Confirm Pages is enabled, branch is
                                      `main`, folder is `/(root)`, and
                                      deployment completed.

  Blank page                          Ensure `index.html` is in the
                                      repository root and inspect the
                                      browser console.

  CSS or JavaScript missing           Keep the relative paths
                                      (`./css/...`, `./js/...`) and
                                      preserve folder names and letter
                                      case.

  App works locally but not on GitHub GitHub Pages project sites are
                                      served from a subdirectory. Do not
                                      use root-absolute paths such as
                                      `/css/style.css`.

  Old version appears                 The service worker may still have
                                      the previous cache. Update
                                      `CACHE_NAME` in `service-worker.js`
                                      when making a release, then reload
                                      online.

  PWA install option missing          Use HTTPS, load the app once,
                                      verify `manifest.json` and icons,
                                      and check browser installability
                                      diagnostics.

  Offline mode fails                  Load the deployed app online once,
                                      ensure the service worker is
                                      active, and verify all app-shell
                                      paths return successfully.

  Alexandria font unavailable offline The app falls back to system fonts.
                                      The Google font requires an initial
                                      online load unless a locally hosted
                                      font is added.
  -----------------------------------------------------------------------

## Technical notes

-   GitHub Pages serves static files over HTTPS and is sufficient for
    this application's core functionality.
-   Service workers and PWA installation require HTTPS or `localhost`.
-   Relative asset paths and `scope: "./"` are used for compatibility
    with GitHub Pages project subdirectories.
-   The first online visit is needed to cache the application shell.
-   The application stores no assessment data on a server. The
    participant's name and result remain in browser memory/local storage
    only when applicable.
-   WhatsApp click-to-chat URLs can prefill text but cannot attach a
    locally generated image. Native Web Share with files is attempted
    where the browser supports it; otherwise the image is downloaded for
    manual attachment.
-   Google Fonts is loaded online. Offline operation uses the configured
    font fallback if the font was not previously cached by the browser.

## Privacy

Only the participant's name and assessment answers are used to calculate
the result. No account is required and no assessment information is sent
to a server. Participants should avoid using shared devices if they do
not want others with access to the same browser profile to see their
session.

------------------------------------------------------------------------

# الدليل العربي

## عن التطبيق

تطبيق تقييم تفاعلي ثنائي اللغة (العربية والإنجليزية) لورشة الشراكة
والتشبيك المجتمعي. يعمل على الهاتف والتابلت والكمبيوتر، ويمكن تثبيته
كتطبيق PWA واستخدام واجهته الأساسية دون اتصال بعد تحميله أول مرة.

### المميزات

-   واجهة عربية RTL وإنجليزية LTR.
-   اختبار قبلي من خمسة أسئلة واختبار بعدي من خمسة أسئلة.
-   سؤال واحد في كل شاشة مع مؤشر للتقدم.
-   حساب النتيجة تلقائياً: 20 درجة لكل إجابة صحيحة.
-   تقرير نتيجة باسم المتدرب وعدد الإجابات الصحيحة والخاطئة.
-   إنشاء صورة نتيجة PNG بمقاس 1080 × 1350.
-   مشاركة النتيجة عبر واتساب بالنص، مع محاولة مشاركة الصورة مباشرة على
    الأجهزة الداعمة.
-   لا يحتاج إلى تسجيل دخول أو قاعدة بيانات أو خادم خلفي.

## تشغيل التطبيق على الكمبيوتر

لا تفتح `index.html` بالنقر المزدوج إذا أردت اختبار خصائص PWA؛ استخدم
خادماً محلياً.

**باستخدام VS Code:** 1. افتح مجلد المشروع في Visual Studio Code. 2. ثبّت
إضافة Live Server. 3. اضغط بزر الفأرة الأيمن على `index.html`. 4. اختر
**Open with Live Server**.

**باستخدام Python:** 1. افتح موجه الأوامر داخل مجلد المشروع. 2. نفّذ
الأمر:

``` bash
python -m http.server 8000
```

3.  افتح `http://localhost:8000` في المتصفح.

## رفع المشروع مجاناً على GitHub Pages

### الخطوة 1: إنشاء حساب GitHub

1.  افتح https://github.com/.
2.  أنشئ حساباً مجانياً أو سجّل الدخول.
3.  أكّد البريد الإلكتروني إذا طُلب منك ذلك.

### الخطوة 2: إنشاء مستودع جديد

1.  اضغط **New repository**.
2.  اكتب الاسم التالي: `community-partnership-pwa`.
3.  اختر **Public**.
4.  اضغط **Create repository**.

### الخطوة 3: رفع الملفات

**الطريقة الأولى: من موقع GitHub** 1. افتح المستودع الذي أنشأته. 2. اختر
**Add file** ثم **Upload files**. 3. ارفع محتويات مجلد المشروع كاملة،
وليس المجلد الخارجي وحده. 4. تأكد من ظهور ملف `index.html` مباشرة في
الصفحة الرئيسية للمستودع. 5. اكتب رسالة مثل `Add workshop PWA`. 6. اضغط
**Commit changes**.

**الطريقة الثانية: باستخدام GitHub Desktop** 1. نزّل البرنامج من
https://desktop.github.com/. 2. سجّل الدخول بحساب GitHub. 3. اختر **File
→ Clone repository** وحدد المستودع. 4. انسخ محتويات المشروع إلى المجلد
المحلي للمستودع. 5. اكتب ملخص التعديل واضغط **Commit to main**. 6. اضغط
**Push origin** لرفع الملفات.

### الخطوة 4: تفعيل GitHub Pages

1.  افتح **Settings** داخل المستودع.
2.  اختر **Pages** من القائمة الجانبية.
3.  في قسم **Build and deployment** اختر **Deploy from a branch**.
4.  اختر الفرع `main`.
5.  اختر المجلد `/(root)`.
6.  اضغط **Save**.
7.  انتظر اكتمال النشر؛ قد يستغرق النشر الأول عدة دقائق.

### الخطوة 5: فتح التطبيق

سيكون رابط التطبيق بالشكل التالي:

`https://USERNAME.github.io/community-partnership-pwa/`

استبدل `USERNAME` باسم المستخدم الخاص بك. ويمكنك العثور على الرابط
الفعلي من **Settings → Pages**.

### الخطوة 6: اختبار التطبيق

-   افتح الرابط في Chrome.
-   جرّب التبديل بين العربية والإنجليزية.
-   أكمل الاختبار القبلي والاختبار البعدي.
-   راجع النتيجة وعدد الإجابات الصحيحة والخاطئة.
-   جرّب تحميل صورة النتيجة.
-   جرّب المشاركة عبر واتساب. إذا لم يدعم الجهاز مشاركة الصورة مباشرة،
    سيتم تحميل الصورة وفتح واتساب بالنص، وعليك إرفاق الصورة يدوياً.
-   ثبّت التطبيق من خيار **Install app** إذا ظهر في المتصفح.
-   بعد فتح التطبيق مرة واحدة والاتصال بالإنترنت، جرّب إيقاف الإنترنت
    وإعادة تحميل التطبيق لاختبار التخزين المؤقت.

### الخطوة 7: تحديث التطبيق

عند تعديل أي ملف: 1. ارفع الملفات المعدلة إلى المستودع. 2. نفّذ Commit ثم
Push إذا كنت تستخدم GitHub Desktop. 3. سيعيد GitHub Pages نشر النسخة
تلقائياً. 4. إذا لم تظهر التحديثات، أعد تحميل الصفحة بالكامل أو امسح
بيانات الموقع المؤقتة.

## حل المشكلات الشائعة

-   **ظهور 404:** تأكد من تفعيل Pages واختيار `main` و`/(root)` وانتظار
    انتهاء النشر.
-   **صفحة فارغة:** تأكد أن `index.html` في جذر المستودع وافحص Console
    في المتصفح.
-   **عدم ظهور CSS أو JavaScript:** لا تغيّر أسماء المجلدات، وانتبه إلى
    الأحرف الكبيرة والصغيرة.
-   **التطبيق يعمل محلياً ولا يعمل على GitHub:** استخدم المسارات النسبية
    مثل `./css/style.css` ولا تستخدم مسارات تبدأ بشرطة `/`.
-   **ظهور نسخة قديمة:** غيّر قيمة `CACHE_NAME` في ملف
    `service-worker.js` عند إصدار تحديث جديد، ثم افتح التطبيق أثناء
    الاتصال بالإنترنت.
-   **عدم ظهور خيار التثبيت:** يجب استخدام HTTPS، وفتح التطبيق مرة
    واحدة، والتأكد من صحة ملف manifest والأيقونات.
-   **عدم عمل وضع عدم الاتصال:** افتح التطبيق أولاً أثناء الاتصال، وتأكد
    من تسجيل Service Worker بنجاح.
-   **عدم ظهور خط الإسكندرية دون إنترنت:** يستخدم التطبيق خطاً بديلاً عند
    تعذر تحميل الخط من Google Fonts.

## الخصوصية

يستخدم التطبيق اسم المتدرب وإجاباته لحساب النتيجة فقط. لا يتطلب حساباً
ولا يرسل بيانات التقييم إلى خادم خارجي. يُفضّل عدم استخدام جهاز مشترك إذا
كان المتدرب لا يرغب في أن يطّلع مستخدم آخر لنفس المتصفح على بيانات جلسته.

------------------------------------------------------------------------

## Redesign notes (v2)

-   New navy / royal blue / orange design system (`css/style.css`), mobile-first, RTL/LTR via logical properties.
-   New app icons in `assets/icons/` (`any` + `maskable` versions, plus `apple-touch-icon.png`) and a new hero illustration `assets/community-network.svg`.
-   Result image (1080 × 1350) redesigned in `js/image-generator.js`.
-   Service worker cache bumped to `connect-workshop-v2` and the new assets added to the app shell. Questions, scoring, WhatsApp sharing and translations logic are unchanged.

## ملاحظات التحديث (v2)

-   هوية بصرية جديدة (كحلي + أزرق ملكي + برتقالي) وتصميم متجاوب يبدأ من الهاتف.
-   أيقونات جديدة للتطبيق داخل `assets/icons/` مع نسخة `maskable`.
-   تصميم جديد لصورة النتيجة بنفس المقاس 1080 × 1350.
-   تم رفع إصدار الكاش إلى `connect-workshop-v2`؛ لم يتغير منطق الأسئلة أو حساب النتيجة أو مشاركة واتساب.
