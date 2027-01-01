---
title: Getting Back to OSCP and Improving My Workflow
date: 2026-07-26
series: ["OSCP"]
series_order: 4
tags: [oscp, workflow]
summary: Returning to the challenge labs, reducing friction in my tooling and runbooks, and refocusing on manual practice.
---

I'm getting back into OSCP preparation and have been working through Secura, Challenge Lab 0, again over the past few days. It's the easiest of the labs, but I've also been refining my environment and runbooks to address gaps in my workflow.

## Workflow and Productivity

- I've been using these all for at least a few weeks now, but [zoxide](https://github.com/ajeetdsouza/zoxide), [tmux](https://github.com/tmux/tmux), and [direnv](https://github.com/direnv/direnv) have reduced a lot of friction and fatigue when switching between targets in AD labs
- [Pentest-Reference](https://github.com/CameronCandau/Pentest-Reference)
	- Removed a lot of slop that I never used and could easily look up online
	- Now copying content to a page on website at https://cameroncandau.com/garden/oscp-reference/
	- Established personal conventions for HTTP server and reverse shell ports, to be consistent going forward
	- Documented primary and fallback methods for downloading and uploading files
		- Previously I either had many methods documented, or would just randomly pick a different one from memory each time. Just another way to reduce decision fatigue
- Added upload functionality to [Payload-Server](https://github.com/CameronCandau/Payload-Server/commit/2d64626d485c04146ef360a927f17028e8e3b25d), for quickly transferring files back from a target to my host
- Uploaded most of the artifacts I'll need to my ORAS backend to use with [Artifact-Locker](https://github.com/CameronCandau/Artifact-Locker)
	- Having all my scripts and binaries in one place that I can immediately pull down from a fresh Kali VM is awesome. With Payload-Server, it really reduces friction for payload transfers and ensures I'm not scrambling to remember paths or find GitHub repos during the lab.
- Overall, I'm finally feeling pretty satisfied with my tooling, runbooks, and note templates. I'll have to detail some more of these projects in future posts.
- Ending ChatGPT Codex subscription today
	- Feeling a bit uneasy because I think it's really helped me to implement a lot of workflow tooling and optimization, but I also think I consult it more than I should.
	- Trying to wean myself off and focus on my manual work and building foundations, rather than just building more optimizations (maybe I'll expand in a future post).

My technical notes from the same lab are in [Returning to the Challenge Labs (GPO Abuse)](/blog/oscp-study-journal/returning-to-the-challenge-labs-gpo-abuse-and-workflow-optimization/).
