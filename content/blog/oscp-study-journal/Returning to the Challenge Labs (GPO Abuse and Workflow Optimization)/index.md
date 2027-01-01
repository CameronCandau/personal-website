---
aliases: ["/blog/nightly/posting-until-i-pass-the-oscp/returning-to-the-challenge-labs-gpo-abuse-and-workflow-optimization/", "/oscp/study-journal/returning-to-the-challenge-labs-gpo-abuse-and-workflow-optimization/", "/blog/oscp/study-journal/returning-to-the-challenge-labs-gpo-abuse-and-workflow-optimization/"]
title: Returning to the Challenge Labs (GPO Abuse)
date: 2026-07-26
series_order: 5
series: ["OSCP"]
tags: ["oscp", "active-directory"]
---

I revisited Secura, Challenge Lab 0, as part of my OSCP preparation. My broader study update and workflow changes are in [Getting Back to OSCP and Improving My Workflow](/blog/oscp-study-journal/getting-back-to-oscp-and-improving-my-workflow/).

I won't be posting writeups for the Challenge Labs, due to OffSec's copyright and academic integrity policies around PEN-200 content.

# GPO Abuse
The Secura lab has an opportunity to abuse GPO. I'm trying to avoid depending on Bloodhound as much, so I'm learning to be more hands-on with enumeration and researching exploitation methods.
- https://specterops.io/blog/2018/02/26/a-red-teamers-guide-to-gpos-and-ous/?gi=abdf7a3d827e#5620
- [BloodyAD](https://github.com/CravateRouge/bloodyAD)
	- Finding writable objects (the GPO)
- [SharpGPOAbuse](https://github.com/ReversecLabs/SharpGPOAbuse)
	- For abusing from Windows
	- The devs don't release binaries, but [SharpCollection](https://github.com/Flangvik/SharpCollection)  has it! (Only recommended for lab environments, of course)
- [pyGPOAbuse](https://github.com/Hackndo/pyGPOAbuse)
	- For abusing from Linux
	- Today I learned that pipx can install Python modules by repo URL, they don't necessarily need to be in PyPI. You can literally just do:
	- `pipx install git+https://github.com/Hackndo/pyGPOAbuse`
	- `pipx install ssh+https://github.com/Hackndo/pyGPOAbuse`
		- Could be particularly convenient for private repos. [Inspiration](https://documentation.breadnet.co.uk/kb/pipx/pipx-install-from-private-git-repo/)

<span id="workflowproductivity"></span>

The workflow and productivity notes from this date have moved to [their own study update](/blog/oscp-study-journal/getting-back-to-oscp-and-improving-my-workflow/).
