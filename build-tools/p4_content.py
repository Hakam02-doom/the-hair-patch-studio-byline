# -*- coding: utf-8 -*-
"""The Hair Patch Studio content for the Byline layout (Project 4).
Facts from thehairpatchstudio.com: non-surgical hair replacement, 67 Plashet Road London E13 0QA,
+44 7404 902708, info@thehairpatchstudio.com, @hairpatchlondon, 4.9 on Google from 29 reviews."""
import os, re, json, fnmatch, atexit

PHONE = '+44 7404 902708'
WA = 'https://wa.me/447404902708'
IG = 'https://www.instagram.com/hairpatchlondon/'
EMAIL = 'info@thehairpatchstudio.com'
MAPS = 'https://www.google.com/maps/search/?api=1&query=67+Plashet+Road+London+E13+0QA'
REVIEWS = 'https://www.google.com/maps/search/?api=1&query=The+Hair+Patch+Studio+London'
ADDRESS = '67 Plashet Road, London E13 0QA'
BRAND = 'The Hair Patch Studio'

# real Google reviews (verbatim) from the studio's public profile
REV = {
    'Binay': 'Change my life better look proper first Diwali I happy really really good rehan brother thanks 👍',
    'Prashant': 'Good service & good nature all employes,,,,, so all customers very happy 😊',
    'Dhaval': 'I m back my look really really',
    'Jaimin': 'Excellent work superior lol 👍',
}

ROUTES = {'/library': '/journal', '/podcast': '/services', '/membership': '/pricing'}

CATEGORY = {  # new journal slug -> category
    'how-a-hair-system-is-made': 'Systems', 'glue-tape-or-clip-on': 'Systems', 'natural-hairline-design': 'Systems',
    'aftercare-first-two-weeks': 'Aftercare', 'living-with-a-hair-system': 'Aftercare', 'why-maintenance-matters': 'Aftercare',
    'transplant-or-hair-patch': 'Options', 'donor-hair-explained': 'Options',
    'free-consultation': 'First visit', 'blending-a-hair-system': 'First visit',
}

HREF = {
    'https://www.youtube.com/': IG, 'https://open.spotify.com/': WA, 'https://podcasts.apple.com/': MAPS,
    'https://www.linkedin.com/': IG, 'https://x.com/': IG, 'https://www.threads.net/': IG,
    'mailto:hello@atomiclearnings.com': f'mailto:{EMAIL}',
    'https://buy.stripe.com/': WA, 'https://www.framer.com/marketplace/': MAPS, 'https://example.com/feed': REVIEWS,
    'https://marginnotes.example.com': '/journal/how-a-hair-system-is-made',
    'https://secondorder.example.com': '/journal/glue-tape-or-clip-on',
    'https://uniteconomics.example.com': '/journal/blending-a-hair-system',
    'https://theoperator.example.com': '/journal/natural-hairline-design',
    'https://thefieldguide.example.com': '/journal/living-with-a-hair-system',
    'https://cashflowweekly.example.com': '/journal/why-maintenance-matters',
}

T = {
    # ---------- global: nav, forms, footer
    'Atomic Learnings': BRAND,
    'Library': 'Journal', 'Podcast': 'Services', 'Membership': 'Pricing', 'Subscribe': 'Book now',
    'New episode': 'Free consultation',
    'Get next Thursday’s issue, free.': 'Book your free consultation today.',
    'Email address': 'Email address', 'you@company.com': 'you@email.com',
    'Subscribe free': 'Book free visit',
    "You're in. Check your inbox.": "Thank you. We'll be in touch.",
    "Confirm your email and next Thursday's issue is on its way.": "We'll email you within a day to arrange your free consultation.",
    'Join 4,200 readers': 'Rated 4.9 on Google',
    'One company, one idea, every Thursday.': 'Natural, non-surgical hair replacement in London.',
    'Read': 'Explore', 'Must reads': 'Consultation', 'Newsletter': 'Contact', 'Elsewhere': 'Follow',
    'YouTube': 'Instagram', 'Spotify': 'WhatsApp', 'RSS': 'Google', 'Apple Podcasts': 'Google Maps',
    '© 2026 Atomic Learnings': f'© 2026 {BRAND}',
    'Built with the Byline template': ADDRESS,
    'hello@atomiclearnings.com': EMAIL, 'Copy': 'Copy',
    'Terms': 'Terms', 'Privacy': 'Privacy',
    'Get next Thursday\'s issue': 'Book your free consultation',
    'Ten minutes, one company, one idea you can use. Free.': 'One-to-one, no obligation, honest advice. Free.',

    # ---------- home
    'A newsletter and podcast on how companies grow': 'Natural hair, without surgery or guesswork',
    'One business case study every Thursday, and a conversation with the people behind it every other Tuesday.':
        'Custom hair systems fitted by specialists in London, with a free consultation and expert aftercare.',
    'Recommended by the writers of': 'Every system matched to your',
    'Margin Notes': 'Hair colour', '48K readers': 'Matched shade',
    'Second Order': 'Density', '120K readers': 'Light to full',
    'Unit Economics': 'Texture', '31K readers': 'Straight to curly',
    'The Field Guide': 'Base', '22K readers': 'Lace or skin',
    'The Operator': 'Hairline', '67K readers': 'Hand-finished',
    'Cash Flow Weekly': 'Style', '15K readers': 'Cut to suit',
    'Latest issues': 'From the journal', 'A new company every Thursday.': 'Honest guides to hair loss and hair systems.',
    'Strategy': 'Systems', 'Teams': 'Aftercare', 'Decisions': 'Options', 'Focus': 'First visit',
    'Open the library': 'Open the journal',
    'Hear it from the people who built it': 'Hair systems, fitted by specialists',
    'Every other Tuesday, one founder or operator walks through the decision behind a case study. Video and audio.':
        'Seven non-surgical services, from your first fitting to regular upkeep. Pick the one that suits your life.',
    'All episodes': 'All services', 'Episode': 'Service',
    'Why readers stay': 'Why clients stay',
    'Short, researched and steady. Here is what you get every week, and what you won’t.':
        'Natural, comfortable and looked after. Here is what you get from every visit, and what you won’t.',
    'Every Thursday since March 2023': 'Rated 4.9 stars on Google',
    'Not one Thursday missed': 'From 29 client reviews',
    'issues in a row': 'reviews on Google',
    '140 issues in a row': '29 reviews on Google',
    'Copy hello@atomiclearnings.com': f'Copy {EMAIL}',
    'Main navigation': 'Main navigation', 'Open menu': 'Open menu', 'Home': 'Home', 'About': 'About',
    'DoorDash, AirAsia, GM Uzbekistan, Costco, Duolingo, Substack, + 54 more': 'Glue bond, Tape bond, Clip-on, Toppers, Lace base, Skin base, + refits',
    'Minto pyramid, Six thinking hats, Ten pages a day': 'Consult, Design, Fit',
    'Short on purpose': 'Non-surgical on purpose',
    'The 80-page report, in ten minutes': 'No surgery, no recovery, no donor hair',
    'Annual report': 'Hair transplant', '3 hours': '12 months',
    'Podcast interview': 'Medication', '90 min': '6 months',
    '10 min': 'Same day',
    'One company per issue': 'Every system custom-made',
    '60+ companies taken apart so far': 'Matched to your colour, density and style',
    'DoorDash': 'Glue bond', 'AirAsia': 'Tape bond', 'GM Uzbekistan': 'Clip-on', 'Costco': 'Toppers',
    'Duolingo': 'Lace base', 'Substack': 'Skin base', '+ 54 more': '+ refits',
    'Frameworks worth stealing': 'How a fitting works',
    'The thinking tools from past issues, drawn on one page': 'Consultation, design and fitting, on one page',
    'Minto pyramid': 'Consult', 'Six thinking hats': 'Design', 'Ten pages a day': 'Fit',
    'founders, operators and students read it every Thursday': 'clients have reviewed us on Google',
    'The only newsletter I read the same day.': REV['Dhaval'], 'Dilnoza R. · Product manager': 'Dhaval · Google review',
    'Sent the DoorDash issue to my whole team.': REV['Jaimin'], 'Marcus B. · Ops lead': 'Jaimin · Google review',
    'Ten minutes, one big idea, every week.': REV['Prashant'], 'Priya S. · Founder': 'Prashant · Google review',
    'Better than most business school cases.': REV['Binay'], 'Tom H. · MBA student': 'Binay · Google review',
    'I keep a folder of these for offsites.': 'Rated 4.9 out of 5 across 29 Google reviews.', 'Aisha K. · Consultant': 'Google Reviews',
    'Clear, short and actually useful.': 'See more client results on Instagram.', 'Ben O. · Engineer': '@hairpatchlondon',
    'Hi, I’m Leo.': 'Hello from the studio.',
    'I started Atomic Learnings because the best business lessons were buried in 80-page reports and long podcasts. So I read them, and write down the one idea worth keeping.':
        'We started The Hair Patch Studio because hair loss deserves a better answer than hats, sprays or surgery you are not ready for. So we fit hair that looks like your own.',
    'Each issue takes about a week: annual reports, interviews, old press, and a few calls with people who were there. Then I cut it to ten minutes.':
        'Every system starts with a free one-to-one consultation: your colour, density, texture and style. Then we fit, cut and blend it until no one can tell.',
    '2023': '4.9', 'Every Thursday since': 'Google rating', 'Case studies': 'Specialist services',
    'More about me': 'More about us',
    'Free to read, $5 to go deeper': 'Free to visit, simple to maintain',
    'Every Thursday issue is free. Members fund the research and get the full library.':
        'Your first consultation is free. Systems and upkeep are quoted once we have met.',
    'Free': 'Consultation', '$0': 'Free', 'forever': 'no obligation',
    'The Thursday case study in your inbox.': 'Meet us, ask anything, see the options.',
    'Every Thursday issue': 'One-to-one hair assessment', 'The frameworks library': 'Colour, density and texture match',
    'Member': 'Hair system', 'Most popular': 'Most popular', '$5': 'Quote', 'a month': 'after consult',
    'Or $50 a year, two months free.': 'Custom-made to your colour, density and style.',
    'Everything in Free': 'Everything in Consultation', 'The full library since 2023': 'Custom-made hair system',
    'A monthly deep dive': 'Precision fitting and cut-in', 'Members chat and Q&A': 'Glue, tape or clip-on bond',
    'Become a member': 'Get a quote',
    'Founding member': 'Maintenance', '$120': 'Quote', 'a year': 'per visit',
    'For readers who want to back the work.': 'For clients who want their system to last.',
    'Everything in Member': 'Everything in Hair system', 'A 30-minute call each year': 'Cleaning and rebonding',
    'Your name on the About page': 'Refitting and restyling', 'Become a founder': 'Plan upkeep',
    'Newsletters I recommend': 'What we match for you',
    'Writers I read every week. Tick any you like when you subscribe.':
        'Six details we tailor on every system. Tell us which matter most at your visit.',
    'The economics behind everyday products.': 'Shades blended to your roots and greys.',
    'What happens after the obvious first move.': 'From light coverage to full volume.',
    "One company's numbers, explained in a chart.": 'Straight, wavy or curly, to match your own.',
    'Field notes from people who run teams.': 'Hand-finished for a soft, natural front.',
    'Short guides to doing hard work well.': 'Lace or skin bases for comfort and realism.',
    'Personal finance for people who run companies.': 'Cut and styled to suit your face and life.',
    'Questions': 'Questions',
    'Anything else? Send a note and I’ll reply within a day.': 'Anything else? Send a note and we’ll reply within a day.',
    'How often will I get it?': 'Is it really non-surgical?',
    'One issue every Thursday morning, and a podcast episode every other Tuesday.':
        'Yes. Your system is bonded or clipped on. No needles, no grafts, no recovery.',
    'Is it really free?': 'Is the consultation free?',
    'Yes. Every Thursday issue is free, forever.': 'Yes. It is free, one-to-one and has no obligation.',
    'What does paid add?': 'Will anyone notice?',
    'The full library, a monthly deep dive and the members chat.': 'Not when it is matched and blended well. That is our job.',
    'Can I expense it?': 'Can I swim and go to the gym?',
    'Most readers do. Every payment comes with a receipt.': 'Yes, with a secure bond. We explain the aftercare.',
    'Can I switch plans later?': 'How often does it need care?',
    'Yes. Upgrade, downgrade or cancel from any email. The change starts on your next billing date.':
        'Most clients visit every few weeks for cleaning, rebonding and a refit. We suggest a schedule.',
    'How do I unsubscribe?': 'Where are you based?',
    'One click at the bottom of any email.': f'{ADDRESS}, United Kingdom.',

    # ---------- about
    'One company, taken apart every Thursday': 'Non-surgical hair, fitted by specialists',
    'A short, researched case study on how a real company grew, what it got wrong, and the idea you can use at work. Plus a conversation with the people who were there, every other Tuesday.':
        'A specialist London studio for hair patches and custom hair systems. We match your colour, density and style, fit it precisely and look after it with regular maintenance.',
    '140': '4.9', 'issues, never a week missed': 'average rating on Google',
    '60+': '7', 'companies taken apart': 'non-surgical services',
    '4,200': '29', 'readers every Thursday': 'Google reviews from clients',
    'to read each one': 'fitting, no recovery time',
    'How one issue gets made': 'How a fitting comes together',
    'A week of reading for ten minutes of yours.': 'A few careful steps from first visit to a perfect fit.',
    'Friday to Monday': 'Step one', 'Pick one company': 'Free consultation',
    "A reader reply or a number that didn't add up. Then the annual reports, old interviews and forum threads.":
        'We look at your hair loss, colour, density and texture, and talk through the system that suits your life.',
    'Tuesday': 'Step two', 'Talk to people who were there': 'Design your system',
    'Two or three calls with former staff, customers or rivals.': 'Base, hair, colour and hairline chosen to match you.',
    'Wednesday': 'Step three', 'Cut it to ten minutes': 'Fit, cut and blend',
    'One idea, one chart, three things you can borrow.': 'Bonded securely, then cut into your own hair.',
    'Thursday, 7 am': 'Every few weeks', 'In your inbox': 'Maintenance visits',
    'Free for everyone. Members get the deep dive at the end of the month.':
        'Cleaning, rebonding and refitting keep your system fresh and secure.',
    'I spent eight years building products at two fintech startups and one very large bank. Somewhere along the way I started reading annual reports for fun, and keeping notes on what each company actually did when it mattered.':
        'The Hair Patch Studio is a specialist London studio for non-surgical hair replacement. We fit hair patches and custom hair systems for people who want their hair back without surgery, and we keep them looking right.',
    'Atomic Learnings started in 2023 as those notes, sent to a few friends. The rule was simple: one company, one decision, one idea you can use at work on Monday. 140 Thursdays later, it’s 4,200 of you.':
        'Every system is tailored to your hair texture, density, colour and personal style. Our technicians focus on precision fitting and seamless blending, so it looks like your own hair from hairline to crown.',
    'Each issue takes about a week: the filings, the old interviews, the forum threads, then a few calls with people who were there. On the podcast you hear those calls in full.':
        'We offer glue bond, tape bond and clip-on systems, hair toppers for crown volume, and professional cleaning, rebonding and refitting. Your first consultation is always free.',
    'I answer every reply. If there’s a company you want taken apart, send it my way.':
        f'We answer every message. Call or WhatsApp {PHONE}, or visit us at 67 Plashet Road.',
    'Founding members': 'What we do',
    '47 readers back the work at $120 a year. Their names live here, and they get a call with me each year.':
        'Seven non-surgical services under one roof, from your first fitting to regular maintenance.',
    'Dilnoza Rakhimova': 'Hair patch fixing', 'Marcus Bell': 'Glue bond', 'Priya Shah': 'Tape bond',
    'Tom Hughes': 'Clip-on systems', 'Aisha Karimova': 'Custom design', 'Ben Okafor': 'Hair toppers',
    'Jun Park': 'Cleaning', 'Sofia Marin': 'Rebonding', 'Daniel Reyes': 'Refitting', 'Hana Sato': 'Restyling',
    'Omar Haddad': 'Colour matching', '+ 35 more': '+ free consultation',

    # ---------- library / journal
    'The library': 'The journal',
    'Every case study since 2023, newest first. Pick a topic or just start at the top.':
        'Every guide we have written, newest first. Pick a topic or just start at the top.',
    'All issues': 'All guides',
    'Get next Thursday’s case study': 'Book your free consultation',
    'One company, one decision, one idea you can use at work. Ten minutes, every Thursday, free.':
        'One-to-one advice on hair systems, with no obligation. Call, WhatsApp or book online, free.',
    'Keep reading': 'Keep reading',

    # ---------- membership / pricing
    'Read everything, support the work': 'Simple pricing, honest advice',
    'Every Thursday issue stays free. Members fund the research and get the full library.':
        'Your consultation is always free. Systems and maintenance are quoted after we meet.',
    'More ways to join': 'More ways to start',
    'Give it as a gift': 'Book by WhatsApp',
    'A year for a friend or your old boss. Pick the date and they get a card by email.':
        f'Send a message to {PHONE} and we will find a time that suits you.',
    'Get it for your team': 'Visit the studio',
    'From five seats, one invoice, and the price drops as the team grows.': f'{ADDRESS}. Come in for your free consultation.',
    'Expense it': 'Ask a question',
    'Most readers do. Copy the note and send it with your receipt.': 'Not sure yet? Email us and we will reply within a day.',
    'Billing questions': 'Pricing questions',
    'Who handles payments?': 'Why are there no prices online?',
    'Stripe handles every payment. This site never sees your card.': 'Every system is custom, so we quote after seeing your hair.',
    'Can I cancel anytime?': 'Is there any obligation?',
    'Yes, from the link in any receipt. You keep access until the period ends.': 'None. The consultation is free and you decide in your own time.',
    'Do you have a student price?': 'How long does a system last?',
    'Yes. Email me from your school address for 50% off.': 'It depends on the base and your care routine. We will advise you.',
    "What if I can't afford it?": 'Do you offer maintenance plans?',
    'Reply to any issue. Nobody gets turned away.': 'Yes. Ask us about regular cleaning and refits.',

    # ---------- podcast / services
    'Conversations with the people who built it': 'Non-surgical services, fitted to you',
    'Every other Tuesday, one founder or operator walks through the decision behind a case study. Video and audio, about 40 minutes.':
        'Seven ways we restore a natural look, from your first hair patch to regular upkeep. Each one starts with a free consultation.',
    'The podcast': 'Our services', 'New episode · Episode': 'Most popular · Service',
    'Watch the episode': 'See the service',
    'Each episode has its own page with the video, show notes and transcript.':
        'Each service has its own page with the details, the steps and common questions.',
    '/ Episode': '/ Service',
    'Prefer audio? Listen wherever you get podcasts.': 'Prefer to talk? Call, WhatsApp or visit the studio.',
    'Transcript': 'Common questions', 'Show the full transcript': 'Show all questions',
    'The guest': 'The service', 'LinkedIn': 'Instagram', 'Website': 'WhatsApp',
    'Get the next episode': 'Book your free consultation',
    'A new conversation every other Tuesday, sent with the case study behind it. Free.':
        'One-to-one, no obligation. We will match the right service to you. Free.',
    'More episodes': 'More services',

    # ---------- success
    'You’re on the list': 'Thanks, we will be in touch',
    'Check your inbox and confirm your email. Next Thursday at 7 am, the case study lands in your inbox. Until then, here are three issues most readers start with.':
        'We will email you within a day to arrange your free consultation. Until then, here are three guides most clients start with.',
    'Browse the library': 'Browse the journal', 'Listen to the podcast': 'See our services', 'Start with these': 'Start with these',

    # ---------- privacy
    'Privacy policy': 'Privacy policy', 'Terms of use': 'Terms of use', 'On this page': 'On this page', 'In short': 'In short',
    'Last updated October 1, 2026. This covers what this website collects. Your subscription data lives with the newsletter service and Stripe under their own policies.':
        'Last updated November 27, 2026. This covers what this website collects and how we use the details you send us.',
    'This site keeps almost nothing about you.': 'This site keeps almost nothing about you.',
    'Your email goes straight to the newsletter service when you subscribe.': 'Booking details are only used to arrange your appointment.',
    'Ask me to delete anything, anytime, and it’s gone.': 'Ask us to delete anything, anytime, and it’s gone.',
    'What this site collects': 'What this site collects',
    'Only basic visit data: the page you opened, your browser and a rough location from your IP address. No accounts, no forms that store your details here.':
        'Only basic visit data: the page you opened, your browser and a rough location from your IP address. No accounts, and no forms that store your details here.',
    'Subscribing': 'Booking',
    'The subscribe form sends your email to the service that delivers each issue. Paid plans are handled by Stripe. Neither shares your details with anyone else.':
        'The booking form opens an email or WhatsApp message to the studio. We use your details only to arrange your visit and never share them.',
    'Analytics': 'Analytics',
    "Visits are counted with privacy-friendly analytics that don't follow you to other sites or build a profile of you.":
        "Visits are counted with privacy-friendly analytics that don't follow you to other sites or build a profile of you.",
    'Cookies': 'Cookies',
    'The site only uses cookies it needs to work. Embedded players from Spotify or YouTube may set their own when you press play.':
        'The site only uses cookies it needs to work. Links to WhatsApp, Instagram or Google Maps are covered by their own policies.',
    'Your rights': 'Your rights',
    'You can ask what I hold about you, ask me to fix it or delete it. To leave the newsletter, use the unsubscribe link in any email.':
        'You can ask what we hold about you, and ask us to correct it or delete it. Email us and we will act on it promptly.',
    'Questions about your data?': 'Questions about your data?',
    "Write to me and I'll reply within a few days.": "Write to us and we'll reply within a few days.",

    # ---------- terms
    'Last updated October 1, 2026. These terms cover this website. Payments run through Stripe under its own terms.':
        'Last updated November 27, 2026. These terms cover this website. Appointments are agreed with the studio directly.',
    'Read and share freely, but link back and don’t copy whole issues.': 'Read and share freely, but link back and don’t copy whole guides.',
    'Payments and billing run through Stripe, never this site.': 'Prices are quoted in person, never taken on this site.',
    'Questions? Email me and you’ll get a real answer.': 'Questions? Email us and you’ll get a real answer.',
    'Using this site': 'Using this site',
    "This site holds every public issue and episode of Atomic Learnings. You can read it, link to it and share it. Please don't scrape it, copy it in bulk or use it to train software without asking first.":
        "This site holds The Hair Patch Studio's guides and service pages. You can read them, link to them and share them. Please don't scrape them, copy them in bulk or use them to train software without asking first.",
    'Subscriptions': 'Appointments',
    'When you subscribe, your email goes to the newsletter service that sends each issue. Paid plans are billed through Stripe, which handles payments, refunds and cancellations. This site never sees your card details.':
        'Booking requests sent from this site reach the studio by email or WhatsApp. Prices, appointments and any changes are agreed with you directly. This site never takes payment details.',
    'Content and sharing': 'Content and sharing',
    'The writing, charts and illustrations belong to Atomic Learnings unless noted. Quote a few lines with a link back anytime. To republish a whole issue, email me first.':
        'The writing, photos and illustrations belong to The Hair Patch Studio unless noted. Quote a few lines with a link back anytime. To republish a whole guide, email us first.',
    'Links to other sites': 'Links to other sites',
    "Issues link to reports, articles and other newsletters. Those sites have their own terms, and I'm not responsible for what they publish.":
        "Pages link to WhatsApp, Instagram and Google Maps. Those sites have their own terms, and we're not responsible for what they publish.",
    'Changes': 'Changes',
    'If these terms change, the date at the top changes too. Big changes get a note in the next issue.':
        'If these terms change, the date at the top changes too. Big changes get a note on this page.',
    'Questions about these terms?': 'Questions about these terms?',

    # ---------- meta
    'Atomic Learnings: a weekly newsletter and podcast on how companies grow': f'{BRAND}: non-surgical hair replacement in London',
    'One business case study every Thursday and a conversation with the people behind it every other Tuesday. Free to read, 10 minutes each.':
        'Custom hair patches and hair systems, fitted by specialists in London. Free consultation. Rated 4.9 on Google.',
    'One company, taken apart every Thursday. How each issue gets made and who writes it.':
        'A specialist London studio for non-surgical hair replacement. How a fitting comes together.',
    'Every Atomic Learnings case study, newest first.': 'Every Hair Patch Studio guide, newest first.',
    'Conversations with the people behind the companies, every other Tuesday.': 'Seven non-surgical hair services, each with a free consultation.',
    'What this website collects and how to ask for it to be deleted.': 'What this website collects and how to ask for it to be deleted.',
    'The terms for using this website.': 'The terms for using this website.',
    "Check your inbox to confirm. Next Thursday's case study is on its way.": 'Thanks for getting in touch. We will reply within a day.',
}

# a phrase that means different things in two places: by occurrence order on that page (last value repeats)
SEQ = {
    'index': {'Podcast episodes': ['Google reviews', 'Honest advice on every option'], '140': ['29'], '18': ['29']},
}
DEFAULT_SEQ = {'Podcast episodes': 'Honest advice on every option'}

SUBS = [('Atomic Learnings', BRAND)]


class Content:
    def __init__(self, cmsdir):
        self.cms = cmsdir
        self.counts = {}
        self.unmapped = {}
        self.cmsmap = {}
        for f in ('YMaMAoKes', 'PfPiKJ3Ij'):
            old = json.load(open(os.path.join(cmsdir, f + '.json'), encoding='utf-8'))
            new = json.load(open(os.path.join(cmsdir, 'cms_new', f + '.json'), encoding='utf-8'))
            for a, b in zip(old, new):
                for k, v in a.items():
                    w = b.get(k)
                    if not v or not w: continue
                    if v['type'] == 'string' and v['value'] != w['value']: self.cmsmap.setdefault(v['value'], w['value'])
                    if v['type'] == 'richtext':
                        for x, y in zip(self._texts(json.loads(v['value'])), self._texts(json.loads(w['value']))):
                            if x != y: self.cmsmap.setdefault(x.strip(), y.strip())
        atexit.register(self._report)

    def _texts(self, n):
        out = []
        def walk(x):
            if isinstance(x, list):
                if x and x[0] == 5: out.append(x[1])
                else:
                    for c in x: walk(c)
        walk(n); return out

    def _report(self):
        p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'p4', 'unmapped.txt')
        with open(p, 'w', encoding='utf-8') as f:
            for k, v in sorted(self.unmapped.items(), key=lambda kv: -len(kv[1])):
                f.write(f'{len(v)}\t{",".join(sorted(set(v)))[:60]}\t{k}\n')

    def text(self, s, rel, attr=False):
        core = s.strip()
        if not core or not re.search(r'[A-Za-z]', core) and core not in T: return s
        page = rel.split('/')[0] if '/' in rel else rel
        new = None
        if core in SEQ.get(page, {}):
            n = self.counts.setdefault((page, core), 0); self.counts[(page, core)] += 1
            seq = SEQ[page][core]; new = seq[min(n, len(seq) - 1)]
        elif core in DEFAULT_SEQ: new = DEFAULT_SEQ[core]
        elif core in T: new = T[core]
        elif core in self.cmsmap: new = self.cmsmap[core]
        else:
            for a, b in SUBS:
                if a in core: new = core.replace(a, b)
            if new is None:
                self.unmapped.setdefault(core, []).append(rel); return s
        lead = s[:len(s) - len(s.lstrip())]; trail = s[len(s.rstrip()):]
        return lead + new + trail

    def route(self, r):
        path, _, h = r.partition('#')
        for a, b in ROUTES.items():
            if path == a or path.startswith(a + '/'): path = b + path[len(a):]
        return path + (('#' + h) if h else '')

    def collection_prefix(self, key):
        return {'journal': 'journal', 'services': 'services'}[key]

    def href(self, v):
        if isinstance(v, str): return HREF.get(v, v)
        return v

    def category(self, enum_id, item):
        return CATEGORY.get(item['ocqzePxVh']['value'], 'Systems')

    def record(self, key, r):
        if key == 'journal':
            r['author'] = BRAND
        if key == 'services':
            r['spotify'] = WA; r['apple'] = MAPS; r['youtube'] = IG; r['linkedin'] = IG
            r['video'] = None
        return r

    def image_name(self, name):
        return IMAGES.get(name, name)

IMAGES = {}  # filled by p4_images.py (hash name -> descriptive name)
_imgmap = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'p4', 'image_names.json')
if os.path.exists(_imgmap): IMAGES.update(json.load(open(_imgmap)))
