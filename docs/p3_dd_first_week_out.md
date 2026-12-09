---
title: "First Week Out"
subtitle: "Project03 design documentation: designing for the first days after prison"
author: Carter Smith
date: 12/08/2026
due: "12/08/2026"
assignment: "Project03"
autopdf: true
bibliography: references.bib
csl: apa.csl
link-citations: true
colorlinks: true
linkcolor: accent
urlcolor: accent
citecolor: ink
nocite: '@*'
header: |
  \usepackage[margin=1in]{geometry}
  \usepackage{longtable}
  \usepackage{array}
  \usepackage{booktabs}  % \toprule \midrule \bottomrule
  \usepackage{colortbl}  % \arrayrulecolor
  \newcolumntype{L}[1]{>{\raggedright\arraybackslash}p{#1}}
  \newcolumntype{C}[1]{>{\centering\arraybackslash}p{#1}}
  \renewcommand{\arraystretch}{1.35}
  \makeatletter\@beginparpenalty=10000\makeatother
  % --- typography ---
  \usepackage{fvextra}
  \DefineVerbatimEnvironment{Highlighting}{Verbatim}{breaklines,commandchars=\\\{\}}
  \usepackage{fontspec}
  \setmainfont{TeX Gyre Pagella}
  \usepackage{microtype}
  \usepackage{setspace}
  \setstretch{1.35}
  \usepackage{parskip}
  % --- readability: ragged right, no stretched word gaps or hyphens ---
  \AtBeginDocument{\raggedright}
  % --- colors: the First Week Out website palette ---
  \usepackage{xcolor}
  \definecolor{ink}{HTML}{2B2D2A}      % text
  \definecolor{paper}{HTML}{FBFAF6}    % page background
  \definecolor{muted}{HTML}{6E7369}    % secondary text
  \definecolor{green}{HTML}{4A6B4F}    % accent: headings, rules, quotes
  \definecolor{sage}{HTML}{DDE6D5}     % light tint: quote boxes
  \colorlet{line}{ink!13}              % thin rules
  \colorlet{accent}{green}
  \colorlet{accentlight}{sage}
  \pagecolor{paper}
  \AtBeginDocument{\color{ink}}
  % --- headings ---
  \usepackage{titlesec}
  % # sections: green with a thin green rule underneath
  \titleformat{\section}{\Large\bfseries\color{accent}}{}{0pt}{}[{\color{accent}\vspace{2pt}\titlerule[0.6pt]}]
  \titlespacing*{\section}{0pt}{2em}{0.9em}
  % ## subsections: smaller, in ink
  \titleformat{\subsection}{\large\bfseries\color{ink}}{}{0pt}{}
  \titlespacing*{\subsection}{0pt}{1.3em}{0.4em}
  % --- lists: green bullets ---
  \renewcommand{\labelitemi}{\textcolor{accent}{\textbullet}}
  % --- emphasis: pull quote and block quotes ---
  \usepackage[most]{tcolorbox}
  \newenvironment{pullquote}
    {\par\vspace{0.8em}\begin{center}\begin{minipage}{0.88\linewidth}\centering\Large\itshape\color{accent}}
    {\end{minipage}\end{center}\vspace{0.6em}\par}
  % --- block quotes (> in markdown): green bar on the left, light tint ---
  \renewenvironment{quote}
    {\begin{tcolorbox}[enhanced, colback=accentlight!45, colframe=accent, boxrule=0pt,
      leftrule=3pt, arc=0pt, left=14pt, right=14pt, top=8pt, bottom=8pt,
      before skip=1em, after skip=1em, fontupper=\setstretch{1.25}]}
    {\end{tcolorbox}}
  % --- screenshots: sage backer, thin border, no captions ---
  % \shot{file} for one, \shotpair{left}{right} for two side by side
  \usepackage{graphicx}
  \newcommand{\framedshot}[2]{{\setlength{\fboxsep}{0pt}\setlength{\fboxrule}{0.4pt}\fcolorbox{line}{white}{\includegraphics[width=#1]{#2}}}}
  \newtcolorbox{shotbacker}{enhanced, colback=accentlight!45, frame hidden, arc=2pt,
    left=10pt, right=10pt, top=10pt, bottom=10pt, before skip=0.8em, after skip=1.2em, halign=center}
  \newcommand{\shot}[2][0.8\linewidth]{\begin{shotbacker}\framedshot{#1}{#2}\end{shotbacker}}
  \newcommand{\shotpair}[2]{\begin{shotbacker}\framedshot{\dimexpr0.5\linewidth-6pt\relax}{#1}\hfill\framedshot{\dimexpr0.5\linewidth-6pt\relax}{#2}\end{shotbacker}}
  % --- margin comments: \todo{...} in the margin, \todo[inline]{...} in the text ---
  % Add `disable` inside the [ ] to hide every comment for the final copy.
  \usepackage[colorinlistoftodos, color=sage, bordercolor=green, linecolor=green,
    textsize=scriptsize]{todonotes}
  \setlength{\marginparwidth}{0.8in}
  \setlength{\marginparsep}{0.08in}
  % --- links ---
  \AtBeginDocument{\urlstyle{same}}  % link colors are set by colorlinks/linkcolor/urlcolor/citecolor above
---
 
# Overview

I designed *First Week Out*, a website for people leaving prison to use as a guide as they rejoin society. It takes the things a person should handle after release and turns them into a simple guide with a short checklist beside it. Every resource is free and easy to reach.

This document has two parts, an essay followed by design documentation:

- [**The problem**](#why-this-problem-matters): what the problem is, why it matters, and why it should be solved.
- [**Design documentation**](#how-the-site-addresses-it): what the site does, how it works, and how the design decisions address the problems.

**Live site:** [https://project03-lilac.vercel.app/](https://project03-lilac.vercel.app/)\
**Demo video:** [https://youtu.be/wYxTc5DO9F8](https://youtu.be/wYxTc5DO9F8)

# Why this problem matters

## The problem

For this project I was asked to design an interface for something I believe is important. For me, that is the criminal justice system, and in particular what happens to people after they leave prison.

To call the criminal justice system effective, you would need to show that removing people from society leads to a better outcome, both for them and for everyone else. **I don't believe it does.**

The system and greater society make little distinction between those who have committed serious violent crimes and petty *ne'er-do-wells*. Instead, they are all seen as *pariahs* in the eyes of the public.

These two groups often have very different motivations, but the public treats them as one *criminal archetype*. That generalization creates poor optics for everyone who has been incarcerated and hides the nuance of why each person offended and what might help them. I think it is a major reason public perception of them is so negative, and why our approach has become little more than *"out of sight, out of mind."*

**People leaving prison are ostracized, and yet they are expected to rejoin a society that has stopped caring about them.** Making rehabilitation the goal of a sentence is beyond the scope of this project, but it is the larger problem that encompasses it.

## The person leaving prison

I empathize with the isolation people leaving prison must feel after making a mistake and not knowing what comes next. The first day out likely brings a mountain of emotions: joy at finally being free, alongside the crushing weight of having almost nothing and watching opportunities disappear. Some lose the people they love while they are inside, through abandonment or death.

While everyone else went on living, they were *frozen in time*. Many have little experience with technology, and some have never used a smartphone. They come from many backgrounds, with different levels of education, and many simply don't know where to find the help they need.

Stepping back into a world that moved on without them must be terrifying, and it leaves them with little direction. There are few things more dangerous than a young man without direction, especially in a society that hates him and that he may have learned to resent in return.

\begin{pullquote}
``There are few things more dangerous than\\a young man without direction.''
\end{pullquote}

## Why reoffending happens

People in prison likely spend a lot of time imagining what they will do when they get out. I suspect the last thing on their minds is the **basic housekeeping** tasks, (administrative things). I believe this **overlooked lack of planning** is, at least in part, why reoffending rates are so high.

> The Bureau of Justice Statistics followed about 68,000 people released from state prisons in 30 states in 2005. An estimated **68%** were arrested again within 3 years, **79%** within 6 years, and **83%** within 9 years [@bjs2018]. A newer study of people released in 2012 found the same pattern: **62%** within 3 years and **71%** within 5 years [@bjs2021].

Prison also rarely addresses why someone offended in the first place. Locking someone up does not solve the money problems behind a theft. A disillusioned young man who stole for the thrill of it spends years surrounded by people well versed in crime, and that can leave him more capable of it when he gets out. Time inside may keep someone away from drugs, but it often does little to deal with what led to the addiction. More than half of state prisoners meet the criteria for drug dependence or abuse, yet only about a quarter of them take part in drug treatment while inside [@bronson2017]. The hardest part of recovery begins after release: in one study of people leaving Washington State prisons, the risk of dying from a drug overdose in the first two weeks was 129 times that of other state residents [@binswanger2007].

## Conclusion
 
A website can't fix the criminal justice system... unfortunately. Sentencing, rehabilitation inside prison, and the way the public sees people with a record are all bigger than any single website can solve.
 
What a website can do is help with the part of the problem that comes down to information: knowing what to do first, where to go, and who to call. This is something that my project can absolutely address.
 
*First Week Out* puts those first steps in one place, in plain language, with free help one click away. It can't address all the problems laid out in this essay. But it can make the first week less overwhelming, and the first weeks are when the risk is highest.


# How the site addresses it

## Who it's for

I would first like to identify who exactly this website is for and what matters to them.

The people using *First Week Out* have just left prison. Some have been away for years and have little experience with smartphones or the internet. They come from every background and every level of schooling, and some may not have a phone at all. Most are under stress, short on money, and trying to handle a long list of urgent tasks at once.

## What they need

The guide is split into eleven sections, one for each of those needs. Each section explains what to do and where to get help, and each has one matching question in the checklist.

```{=latex}
% 4 columns: 6% / 24% / 38% / 32% of the text width, each minus its own
% padding, so the table runs exactly margin to margin.
\newcommand{\num}[1]{\leavevmode{\color{accent}\small\bfseries #1}}
\newcommand{\colhead}[1]{\leavevmode{\color{ink}\small\bfseries\addfontfeatures{LetterSpace=8}\MakeUppercase{#1}}}
\begingroup\setstretch{1.15}\renewcommand{\arraystretch}{1.35}
\begin{longtable}{L{\dimexpr0.06\linewidth-2\tabcolsep\relax}L{\dimexpr0.24\linewidth-2\tabcolsep\relax}L{\dimexpr0.38\linewidth-2\tabcolsep\relax}L{\dimexpr0.32\linewidth-2\tabcolsep\relax}}
\arrayrulecolor{ink}\specialrule{1.2pt}{0pt}{2pt}
 & \colhead{Section} & \colhead{What it covers} & \colhead{Checklist question} \\
\specialrule{0.5pt}{2pt}{0pt}
\endhead
\num{01} & \textbf{First Days out} & Shelter, check-in, prescriptions, papers, phone, food & Have a plan for the first days? \\
\rowcolor{sage!35}
\num{02} & \textbf{Check-ins: parole \& probation} & Officer details, first check-in, your conditions & Know when to check in? \\
\num{03} & \textbf{A place to stay} & Shelters, transitional housing, proof of address & Have a safe place to stay? \\
\rowcolor{sage!35}
\num{04} & \textbf{Overdose risk} & Lower tolerance, fentanyl, naloxone & Have naloxone on hand? \\
\num{05} & \textbf{ID and documents} & Birth certificate, Social Security card, state ID & Have your ID and documents? \\
\rowcolor{sage!35}
\num{06} & \textbf{Food and money} & Food banks, SNAP, benefits, cash help & Have food and money to get by? \\
\num{07} & \textbf{Health care} & Medicaid, prescriptions, low-cost clinics & Have health care set up? \\
\rowcolor{sage!35}
\num{08} & \textbf{Mental health} & Crisis lines, providers, peer support & Have someone to talk to? \\
\num{09} & \textbf{Work} & Job centers, hiring laws, hiring incentives & Found a job? \\
\rowcolor{sage!35}
\num{10} & \textbf{Family} & Reconnecting, foster care, no-contact orders & Reconnected with family? \\
\num{11} & \textbf{Your record and rights} & Voting, expungement, housing, licenses & Know your rights? \\
\end{longtable}
\endgroup
```

## What that means for the design

The design must be timeless, intuitive, and simple, so that a person without a primary education can find all the relevant information they need just as easily as the most educated person. Not only this, but they should be able to move through the website easily and see which tasks they have completed and which are still left. 

# Features

The site has one main page with the guide and checklist, plus three supporting pages: Find help, Hotlines, and the printable list. Everything is free and needs no account.

## The primary guided checklist

The guide is one long page split into the eleven sections from the table above, in order of urgency. Each section explains what to do in plain language and ends with a "Where to get help" box listing the organizations or numbers to contact. A table of contents on the left stays on screen while you scroll and highlights the section you are reading, so you never lose your place.

```{=latex}
\shot{./mainpage/Main-CL-0.png}
```

## The checklist

The checklist sits on the right side of the page, under the hotlines. It has one yes or no question for each section, like "Have a safe place to stay?" A line connects the question to the heading of the section you are reading, so it's always clear which part of the guide answers it. Checking a question off saves on your device, so your progress is still there when you come back.

```{=latex}
\shotpair{./mainpage/Main-CL-1.png}{./mainpage/Main-CL-2-eol-printlist-startover.png}
```

## Find help near you

The Find help page asks for a ZIP code and a need. You can type what you're looking for, or tap one of the category buttons to fill in the search for you. Results open on findhelp.org, which lists free and low-cost services across the country.

```{=latex}
\shotpair{./findhelp/Find-Help-empty.png}{./findhelp/Find-help-url-p2.png}
```

The site doesn't need to store any listings of its own. findhelp.org puts the whole search in its web address, so the site only has to build that address and open it. There are two patterns:

```text
https://www.findhelp.org/care/all?postal=45011
https://www.findhelp.org/search/text?term=Foobar&postal=45011
```

The first is for browsing a category. The category name goes in the path (`care`, `food`, `housing`, and so on), and the ZIP code goes after `postal=`. The second is for a typed search: whatever the person types goes after `term=`, and the ZIP code after `postal=`. The category buttons use the first pattern and the search box uses the second. The results are always findhelp's own up-to-date listings for that area.

```{=latex}
\shotpair{./findhelp/Find-Help-url-p1.png}{./findhelp/Find-Help-click-search.png}
```

## Hotlines

The Hotlines page is a plain list of national numbers, including crisis, overdose, mental health, and Social Security. Each line shows only what the number is for and the number itself, so it can be read quickly or copied down by hand. The idea behind the whole site is that there is no page where a hotline isn't visible.

```{=latex}
\shot{./hotlines.png}
```

## The printable list

Not everyone leaving prison has a phone. The "Printable list" button at the bottom of the guide opens a clean page that splits the checklist into what's left to do and what's done. Each open question shows where to get it handled, and the emergency numbers are at the bottom. A case worker or family member can print it before release, and the person leaves with the most important information on paper.

```{=latex}
\shotpair{./print_cl_regular.png}{./print_cl_dialog-print.png}
```

# Design decisions

Every decision came back to the same goal: someone who has never used a website should be able to use this one as easily as anyone else. When a feature added complexity without helping that person, I cut it.

Early on there were print buttons everywhere, along with a lot of extra buttons and navigation that cluttered the page. The main page was also going to be a series of separate guides, with the site working as a sort of blog of resources. I cut that because I wanted everything important on one page, built around the core idea: a checklist someone can work through while they read the guide.

## One place to track progress

The checklist used to be its own page. You couldn't see the guide while using it, so you had to click back and forth between the two. Moving the checklist onto the main page fixed that but created a new problem: it wasn't clear which section each question belonged to, or how far along you were.

That gave me the idea for the line that traces from the current section's heading to its question in the checklist. It shows where you are in the guide without getting in the way. The guide is for learning how to do something, and the checklist is for marking that it's done. Keeping them side by side, with the line between them, makes both easier to use.

## Why "Talk to a real person" is always visible

A website can only explain so much. Some problems need a real person, and someone in crisis shouldn't have to search for a number. The hotline box stays on screen next to every section of the guide, so help is never more than a glance away. "See all hotlines" leads to the full list for anything the box doesn't cover.

## Consistent look

The site uses one typeface, one set of colors, and the same layout for every section: a heading, plain text, and a "Where to get help" box. The hotline box and the checklist share the same row style, so once you know how one works you know the other. This document uses the same colors as the site so the two read as one project.

The content is kept consistent the same way. Each section of the guide is its own markdown file in one folder, and every file follows the same structure:

```text
First_Week_Out/
+-- src/
    +-- content/
        +-- 01-first-days-out.md
        +-- 02-check-ins.md
        +-- ...
        +-- 11-your-record-and-rights.md
```

\pagebreak

This is the **First Days out** section as it sits on the site followed by the markdown:

```{=latex}
\shot[0.7\linewidth]{./First_Days_Out-md.png}
```

```markdown
---
title: First Days out
check: Have a plan for the first days?
options: Call 211 | Find help near you
---

The first days out are hard. You may have little money, no phone, and a lot to do. Start with what matters most.

1. Find a safe place to sleep tonight. Call 211 if you have nowhere to go.
2. If you are on parole or probation, check in with your officer first. Missing it can send you back inside.
3. Fill any prescriptions you got when you were released. Do not let them run out.
4. Keep your release papers somewhere safe. You will need them to get ID and benefits.
5. Get a phone. The Lifeline program can lower or cover the monthly bill.
6. Get food. Food banks are free and do not ask for ID. Call 211 to find one near you.
```

---

When the site builds, it reads every file in `content/` and puts the sections in the order of their file numbers. The three lines at the top of each file feed three different parts of the site:

- **title** becomes the section heading, its entry in the table of contents, and the target the checklist line points to.
- **check** becomes that section's question in the checklist.
- **options** is split on the `|` and printed under the question on the printable list when it hasn't been checked off yet.

Everything below the top block is plain markdown, which the site turns into the page: paragraphs, numbered and bulleted lists, bold text, and links. A list under the heading `### Where to get help` is turned into the white help box automatically, and links to other websites open in a new tab.

Because of this, adding or changing a section never means touching the code. Someone who has never programmed can edit the text, change a question, or add a new file like `12-xyz.md`, and the heading, table of contents, checklist, and printable list all update on their own, in the same style as every other section.

# Design Process

I started by collecting the information I thought was relevant to the project and that a person leaving prison would need. Using that research, I sketched an early design in *GIMP* (GNU Image Manipulation Program). I took a website whose structure I liked, used it as a template, and drew my own design in layers over top of it.

```{=latex}
\shotpair{./Starting-Site.png}{./Ending-Site.png}
```

This gave me a good idea of the layout I wanted: a table of contents on the left, the guide in the middle, and the hotlines and checklist on the right.

Many design elements from the [Hazelden Betty Ford article on helping someone with alcohol use disorder](https://www.hazeldenbettyford.org/articles/how-to-help-an-alcoholic) made it into my design, tailored to fit the needs of *First Week Out* [@hazelden]. That includes the sticky elements, like the table of contents with section highlighting, which ended up being my favorite part of the site.

The reference site's top bar only appears when you scroll up. I chose instead to keep the most important information, **the hotlines**, visible at all times. The people using my site are the ones seeking help, so help should always be one click away. Links to help also repeat throughout the sections to reinforce this.

The reference site is also why I first planned a blog or guide style with separate pages. I don't hate that idea. It's probably the better design overall, and if I were an organization with more time, it's what I would have built. But I wanted my site to serve one purpose, and with the time I had, one focused page was the right choice.

\pagebreak

Using Claude, I turned the sketch into an SVG mockup, a cleaner version of the same design that I could build the site from.

```{=latex}
\shot[.7\linewidth]{./claudeSVG.pdf}
```

\pagebreak

# Sources

\begingroup\raggedright

::: {#refs}
:::

\endgroup
