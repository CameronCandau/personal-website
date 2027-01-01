---
aliases: ["/blog/stable/oscp/", "/oscp/", "/blog/oscp/"]
title: OSCP
description: My OSCP preparation, two exam attempts, and passing result.
layout: list
hideChildPages: true
showDate: false
showReadingTime: false
showWordCount: false
date: 2026-07-12
draft: false
showAuthor: false
showComments: false
showTaxonomies: false
series: ["OSCP"]
series_order: 0
tags: ["oscp"]
---

I passed the OSCP on my second attempt and received my passing result on 2026-09-14. This page covers my preparation and timeline.

[Verify my OSCP credential](https://credentials.offsec.com/0638cfdc-cf8f-4295-b9e1-cbb4447aa9b7).

## Preparation by Attempt

- [First attempt: Proving Grounds writeups](/projects/oscp/first-attempt/). The earlier collection of labs I worked through before my first exam on 2025-11-29.
- [Second attempt: Proving Grounds tracker and writeups](/projects/oscp/second-attempt/). The LainKusanagi and TJNull tables I used when preparing for my second exam on 2026-09-03.
- [OSCP Reference](/garden/oscp-reference/). The runbooks and templates I used during preparation.
- [Study journal](/blog/oscp-study-journal/). Updates from the final stretch of preparation for my second attempt, including my passing announcement.

# Timeline

- 2025-08-06: Bought exam + lab access
- 2025-08-29: Completed at least 30 boxes from the TJnull/Lain lists
- 2025-08-30: Started PWK course and lab access
- 2025-10-17 to 2025-11-11: Completed PWK Challenge Labs
- Additional Proving Grounds boxes
  - [DVR4](/projects/oscp/first-attempt/windows/dvr4/)
  - [Image](/projects/oscp/first-attempt/linux/image/)
  - [Lavita](/projects/oscp/first-attempt/linux/lavita/)
  - [Shenzi](/projects/oscp/first-attempt/windows/shenzi/)
  - [PC](/projects/oscp/first-attempt/linux/pc/)
  - [Fired](/projects/oscp/first-attempt/linux/fired/)
  - [Press](/projects/oscp/first-attempt/linux/press/)
  - [Scrutiny](/projects/oscp/first-attempt/linux/scrutiny/)
  - [RubyDome](/projects/oscp/first-attempt/linux/rubydome/)
  - [Zipper](/projects/oscp/first-attempt/linux/zipper/)
  - [Flu](/projects/oscp/first-attempt/linux/flu/)
  - [Ochima](/projects/oscp/first-attempt/linux/ochima/)
  - [PyLoader](/projects/oscp/first-attempt/linux/pyloader/)
  - [Plum](/projects/oscp/first-attempt/linux/plum/)
  - [SPX](/projects/oscp/first-attempt/linux/spx/)
  - [Vault](/projects/oscp/first-attempt/windows/vault/)
  - [Nagoya](/projects/oscp/first-attempt/windows/nagoya/)
- 2025-11-29: Failed first OSCP attempt
- 2025-11-29 to 2026-04-22: Homelab detour, new job, moving, general life delays
- 2026-04-22: Started my [second-attempt Proving Grounds tracker](/projects/oscp/second-attempt/) to redo labs with new notes and methodology. The earlier writeups are collected under [first-attempt preparation](/projects/oscp/first-attempt/).
- 2026-06-14: Migrate dotfiles and Kali VM bootstrap from Ansible to Nix: https://github.com/CameronCandau/kali-bootstrap
- 2026-06-22:
  - More life delays without much lab progress
  - Consolidated this content from my separate site on https://veilcat.dev onto this site
- 2026-07-24:
	- Bought 2nd exam attempt and challenge lab extension
	- Scheduled exam tentatively for 8/29/26 (later rescheduled to 2026-09-03)
- 2026-09-03:
	- Took 2nd exam attempt, submitted report on 2026-09-05
- 2026-09-14:
	- Received passing result via email

# Summary of Preparation

HTB Academy CBBH 100% -> CPTS 50% -> Proving Grounds Machines -> PEN-200

I completed the CBBH learning path and about half of CPTS on HackTheBox Academy, as I heard these courses cover OSCP's material, and in some cases go into more depth. I didn't take either of the exams, since OSCP was my goal. Especially with the student discount, **HTB Academy was an effective and affordable way for me to get started**.

I worked through OffSec's [Proving Grounds Practice](https://www.offsec.com/labs/individual/) labs, following [TJnull](https://docs.google.com/spreadsheets/u/1/d/1dwSMIAPIam0PuRBkCiDI88pU3yzrqqHkDtBngUHNCw8/htmlview) and [Lain](https://docs.google.com/spreadsheets/d/18weuz_Eeynr6sXFQ87Cd5F0slOj9Z6rt/edit?usp=sharing&ouid=114195388015267391379&rtpof=true&sd=true)'s lists, which I'd seen commonly recommended as a starting point.

OffSec's [YouTube playlist](https://youtube.com/playlist?list=PLJrSyRNlZ2EeqkJa12Tu-Ezun9kXvHufN&si=IHKK3LUcgVSUNAyK) with walkthroughs was great for reinforcing methodology before going into the PWK course material and labs. [S1REN](https://sirensecurity.io/blog/)'s community-led walkthroughs in this playlist and her website were especially valuable.

My Proving Grounds notes are split into [first-attempt writeups](/projects/oscp/first-attempt/) and the [second-attempt tracker and writeups](/projects/oscp/second-attempt/).

I watched many YouTube videos from others in the community to learn about their experiences passing and failing the exam.

Finally, I worked through OffSec's PEN-200 course. The labs in each lesson helped solidify my understanding, and the challenge labs gave me additional insight into the exam's format and relative difficulty.

## Notetaking

My methodology and notes template: [OSCP-Methodology](https://github.com/CameronCandau/OSCP-Methodology)

## Workflow Optimization

I vibecoded [OpIndex](https://github.com/CameronCandau/OpIndex) to parse my methodology to have all commands available to fuzzy find, then copy/paste. This was a huge improvement and allowed me to stay in flow state much better. I needed to minimize cognitive overhead from context switching (switching between exploitation to notes, to search for a command, then move my mouse to copy it, then switch back to the other window, paste, and finally modify before pressing enter). We are keyboard-first in this household.

_I'm really excited about this project because it's totally independent of the subject, as it just parses markdown files. It makes it so easy to turn regular notes into an efficient searchable cheat sheet. It really is a general purpose productivity tool, but feels so well suited for IT and security due to the huge number of tools we interact with on a regular basis. I'm excited to improve the tool in the future and publish more cheatsheets for the things I learn._

I also made a few scripts to bootstrap extremely common actions, like starting to enumerate a new target: [OSCP-Automation](https://github.com/CameronCandau/OSCP-Automation).

# References

Really helpful references and cheatsheets:

- hexdump's Youtube videos and cheatsheet: https://github.com/LeonardoE95/OSCP/blob/main/cheatsheet.org#windows-1
- https://www.emmanuelsolis.com/oscp.html
- https://book.hacktricks.wiki/en/index.html
- [Red Team Manual: Services Cheat Sheet](https://docs.google.com/document/d/17W30A0wpB7lVTDb7SCjWs0lb9bMAjVR4B7Dp_c2rU2g/edit?tab=t.0#heading=h.aoia5laf4167)
- [Windows Commands Cheat Sheet](https://docs.google.com/document/d/1CGgADAOZQuMXAyzXVeXRNhQ_PPBYliMXCy-4RNE0UMw/edit?tab=t.0)
- [Linux Commands Cheat Sheet](https://docs.google.com/document/d/1vJxoHrjW607NJDLC1Zln1llrEIqrS6Ea3j9ihJTdblg/edit?tab=t.0#heading=h.daugsj3oqt1)
- [OSCP Secret Sauce - eins.li](https://eins.li/posts/oscp-secret-sauce/) - _UDP scanning, NetExec usage, pspy monitoring_
- [Netexec](https://pentesting.site/cheat-sheets/netexec/)
- [GTFOBins](https://gtfobins.github.io/)
- [PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings)
